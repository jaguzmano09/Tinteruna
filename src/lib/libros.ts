'use server'

import type { GoogleBookResult, Libro, MomentoLectura } from './types'
import {
  bookDetailsChanges,
  googleBook,
  integer,
  manualBook,
  personalData,
  uuid,
  ValidationError
} from './validation'
import { requireUser } from './session'
import { revalidatePath } from 'next/cache'

export async function guardarLibro(
  libroGoogle: GoogleBookResult,
  datosPersonales: unknown
) {
  return guardarRegistro(libroGoogle, datosPersonales, false)
}

export async function buscarEdicionGuardada(metadata: unknown) {
  const { supabase, user } = await requireUser()
  const libro = googleBook(metadata)
  const { data, error } = await supabase.from('libros')
    .select('id').eq('user_id', user.id)
    .eq('google_books_id', libro.google_books_id).maybeSingle()
  if (error) throw new Error('No se pudo comprobar esta edición.')
  return data?.id as string | undefined ?? null
}

export async function guardarLibroManual(
  metadata: unknown,
  datosPersonales: unknown
) {
  return guardarRegistro(metadata, datosPersonales, true)
}

async function guardarRegistro(
  metadata: unknown,
  datosPersonales: unknown,
  manual: boolean
) {
  const { supabase, user } = await requireUser()
  let payload
  try {
    payload = {
      ...(manual ? manualBook(metadata) : googleBook(metadata)),
      ...personalData(datosPersonales),
      user_id: user.id
    }
  } catch (error) {
    if (error instanceof ValidationError)
      return { ok: false as const, error: error.message }
    throw error
  }
  const { data, error } = await supabase
    .from('libros')
    .insert(payload)
    .select()
    .single()
  if (error) {
    return {
      ok: false as const,
      error:
        error.code === '23505'
          ? 'Ya tienes esta edición en tu biblioteca. Tus anotaciones siguen aquí para que puedas copiarlas antes de volver.'
          : 'No se pudo guardar el libro. Tus datos siguen aquí para que puedas reintentarlo.'
    }
  }
  revalidatePath('/biblioteca')
  return { ok: true as const, libro: data as Libro }
}

export async function actualizarLibro(id: string, cambios: unknown) {
  const { supabase, user } = await requireUser()
  const parsed = bookDetailsChanges(cambios)
  const { data, error } = await supabase
    .from('libros')
    .update(parsed)
    .eq('id', uuid(id))
    .eq('user_id', user.id)
    .select()
    .single()
  if (error) throw new Error('No se pudo actualizar el libro.')
  revalidatePath('/biblioteca')
  revalidatePath(`/biblioteca/${id}`)
  return data as Libro
}

export async function guardarAvanceLibro(id: string, avance: unknown, total?: unknown) {
  const { supabase, user } = await requireUser()
  const libroId = uuid(id)
  const paginasLeidas = avance === null ? null : integer(avance, 0, 1000000)
  const totalPaginas = total == null ? null : integer(total, 1, 1000000)
  const { data: libro, error: lecturaError } = await supabase.from('libros')
    .select('estado,paginas').eq('id', libroId).eq('user_id', user.id).maybeSingle()
  if (lecturaError || !libro || !['Leyendo', 'Abandonado'].includes(libro.estado))
    throw new Error('No se puede actualizar el avance de este libro.')
  const limite = total === undefined ? (libro.paginas > 0 ? libro.paginas : null) : totalPaginas
  if (paginasLeidas !== null && limite !== null && paginasLeidas > limite)
    throw new Error('El avance supera las páginas del libro.')
  const cambios = total !== undefined || libro.paginas === 0
    ? { paginas_leidas: paginasLeidas, paginas: totalPaginas }
    : { paginas_leidas: paginasLeidas }
  const { data, error } = await supabase.from('libros')
    .update(cambios)
    .eq('id', libroId).eq('user_id', user.id).eq('estado', libro.estado)
    .select('paginas_leidas').maybeSingle()
  if (error || !data) throw new Error('No se pudo guardar el avance.')
  revalidatePath('/biblioteca')
  revalidatePath(`/biblioteca/${libroId}`)
  return paginasLeidas
}

export async function guardarTotalPaginasLibro(id: string, total: unknown) {
  const { supabase, user } = await requireUser()
  const libroId = uuid(id)
  const paginas = total === null ? null : integer(total, 1, 1000000)
  const { data: libro, error: lecturaError } = await supabase.from('libros')
    .select('paginas_leidas').eq('id', libroId).eq('user_id', user.id).maybeSingle()
  if (lecturaError || !libro) throw new Error('No se encontró el libro.')
  if (paginas !== null && libro.paginas_leidas !== null && libro.paginas_leidas > paginas)
    throw new Error('El total es menor que la última página marcada.')
  const { data, error } = await supabase.from('libros')
    .update({ paginas }).eq('id', libroId).eq('user_id', user.id)
    .select('paginas').maybeSingle()
  if (error || !data) throw new Error('No se pudo guardar el total de páginas.')
  revalidatePath('/biblioteca')
  revalidatePath(`/biblioteca/${libroId}`)
  return paginas
}


export async function guardarRecuerdosLibro(
  id: string,
  cambios: unknown,
  anteriores: unknown
) {
  const { supabase, user } = await requireUser()
  const libroId = uuid(id)
  const parse = (value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value))
      throw new Error('Revisa los recuerdos e inténtalo de nuevo.')
    const record = value as Record<string, unknown>
    const fields = {
      resumen_analisis: 20000,
      escena_memorable: 4000,
      personaje_favorito: 500,
      citas_destacadas: 20000
    } as const
    const parsed: Record<keyof typeof fields, string | null> = {
      resumen_analisis: null,
      escena_memorable: null,
      personaje_favorito: null,
      citas_destacadas: null
    }
    for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
      const field = record[key]
      if (field !== null && (typeof field !== 'string' || field.length > fields[key]))
        throw new Error('Revisa los recuerdos e inténtalo de nuevo.')
      parsed[key] = typeof field === 'string' ? field.trim() || null : null
    }
    return parsed
  }
  const next = parse(cambios)
  const previous = parse(anteriores)
  let query = supabase.from('libros').update(next).eq('id', libroId).eq('user_id', user.id)
  for (const key of Object.keys(previous) as (keyof typeof previous)[])
    query = previous[key] === null ? query.is(key, null) : query.eq(key, previous[key])
  const { data, error } = await query.select('id').maybeSingle()
  if (error || !data) throw new Error('No se pudieron guardar los recuerdos. Si los cambiaste en otra ventana, copia tu texto antes de recargar.')
  revalidatePath('/biblioteca')
  revalidatePath(`/biblioteca/${libroId}`)
}

export async function eliminarLibro(id: string) {
  const { supabase, user } = await requireUser()
  const { data, error } = await supabase
    .from('libros')
    .delete()
    .eq('id', uuid(id))
    .eq('user_id', user.id)
    .select('id')
    .maybeSingle()
  if (error || !data) throw new Error('No se pudo eliminar el libro.')
  revalidatePath('/biblioteca')
}

export async function obtenerLibros() {
  const { supabase, user } = await requireUser()
  // Supabase caps responses. Read bounded batches so the dashboard never silently omits books.
  const libros: Libro[] = []
  const batch = 500
  for (let offset = 0; ; offset += batch) {
    const { data, error } = await supabase
      .from('libros')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .order('id')
      .range(offset, offset + batch - 1)
    if (error) throw new Error('No se pudo cargar la biblioteca.')
    libros.push(...(data as Libro[]))
    if (data.length < batch) return libros
  }
}

export async function obtenerLibroPorId(id: string) {
  const { supabase, user } = await requireUser()
  // Missing and inaccessible IDs deliberately have the same result.
  const { data, error } = await supabase
    .from('libros')
    .select('*')
    .eq('id', uuid(id))
    .eq('user_id', user.id)
    .maybeSingle()
  if (error) throw new Error('No se pudo cargar el libro.')
  return data as Libro | null
}

export async function obtenerMomentosLibro(id: string): Promise<MomentoLectura[]> {
  const { supabase, user } = await requireUser()
  const { data, error } = await supabase.from('momentos_lectura').select('*')
    .eq('libro_id', uuid(id)).eq('user_id', user.id)
    .order('ocurrido_el', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar los momentos.')
  return data as MomentoLectura[]
}

export async function obtenerTodosLosMomentos(): Promise<MomentoLectura[]> {
  const { supabase, user } = await requireUser()
  const momentos: MomentoLectura[] = []
  const batch = 500
  for (let offset = 0; ; offset += batch) {
    const { data, error } = await supabase.from('momentos_lectura').select('*')
      .eq('user_id', user.id).order('created_at').order('id')
      .range(offset, offset + batch - 1)
    if (error) throw new Error('No se pudieron exportar los momentos.')
    momentos.push(...(data as MomentoLectura[]))
    if (data.length < batch) return momentos
  }
}

export async function guardarMomentoLibro(id: string, input: unknown) {
  const { supabase, user } = await requireUser()
  const libroId = uuid(id)
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw new Error('Revisa el momento e inténtalo de nuevo.')
  const value = input as Record<string, unknown>
  const texto = typeof value.texto === 'string' ? value.texto.trim() : ''
  const etapa = value.etapa
  const fecha = value.ocurrido_el
  const fechaValida = typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha) &&
    !Number.isNaN(Date.parse(`${fecha}T00:00:00Z`)) &&
    new Date(`${fecha}T00:00:00Z`).toISOString().slice(0, 10) === fecha &&
    fecha >= '1000-01-01' && fecha <= new Date().toISOString().slice(0, 10)
  if (!texto || texto.length > 4000 || !['durante', 'despues'].includes(String(etapa)) || !fechaValida)
    throw new Error('Revisa el momento e inténtalo de nuevo.')
  const { data: libro, error: libroError } = await supabase.from('libros').select('id')
    .eq('id', libroId).eq('user_id', user.id).maybeSingle()
  if (libroError || !libro) throw new Error('No se encontró este libro.')
  const { data, error } = await supabase.from('momentos_lectura')
    .insert({ user_id: user.id, libro_id: libroId, etapa, ocurrido_el: fecha, texto })
    .select('*').single()
  if (error) throw new Error('No se pudo guardar el momento.')
  revalidatePath(`/biblioteca/${libroId}`)
  return data as MomentoLectura
}

export async function eliminarMomentoLibro(id: string, momentoId: string) {
  const { supabase, user } = await requireUser()
  const libroId = uuid(id)
  const { data, error } = await supabase.from('momentos_lectura').delete()
    .eq('id', uuid(momentoId)).eq('libro_id', libroId).eq('user_id', user.id)
    .select('id').maybeSingle()
  if (error || !data) throw new Error('No se pudo eliminar el momento.')
  revalidatePath(`/biblioteca/${libroId}`)
}

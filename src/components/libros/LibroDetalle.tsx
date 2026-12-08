'use client'

import { safeCover } from '@/lib/covers'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Bookmark, Save, FlaskConical } from 'lucide-react'
import { actualizarLibro, eliminarLibro } from '@/lib/libros'
import MomentosLectura from './MomentosLectura'
import RecuerdosLibro from './RecuerdosLibro'
import type {
  Libro,
  MomentoLectura,
  EstadoLectura,
  FormatoLectura,
  ProcedenciaLibro
} from '@/lib/types'

const ESTADOS: EstadoLectura[] = ['Pendiente', 'Leyendo', 'Leído', 'Abandonado']
const FORMATOS: FormatoLectura[] = ['Física', 'Digital']
const PROCEDENCIAS: ProcedenciaLibro[] = [
  'Casa de mis papás',
  'Regalado',
  'Comprado'
]
const READING_CONTEXT = {
  Leído: {
    label: 'Leído'
  },
  Leyendo: {
    label: 'En lectura'
  },
  Pendiente: {
    label: 'Pendiente'
  },
  Abandonado: {
    label: 'Abandonado'
  }
} satisfies Record<
  EstadoLectura,
  { label: string }
>

export default function LibroDetalle({ libro, momentos }: { libro: Libro; momentos: MomentoLectura[] }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [editando, setEditando] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [eliminando, setEliminando] = useState(false)
  const [portadaFallida, setPortadaFallida] = useState<string | null>(null)
  const editToggle = useRef<HTMLButtonElement>(null)

  const [estado, setEstado] = useState(libro.estado)
  const [paginasLeidas, setPaginasLeidas] = useState(libro.paginas_leidas?.toString() ?? '')
  const [puntuacion, setPuntuacion] = useState(
    libro.puntuacion?.toString() ?? ''
  )
  const [estanteriaPersonal, setEstanteriaPersonal] = useState(
    libro.estanteria_personal ?? ''
  )
  const [anioLectura, setAnioLectura] = useState(
    libro.anio_lectura?.toString() ?? ''
  )
  const [mesLectura, setMesLectura] = useState(
    libro.mes_lectura?.toString() ?? ''
  )
  const [formato, setFormato] = useState<FormatoLectura | ''>(
    libro.formato ?? ''
  )
  const [procedencia, setProcedencia] = useState<ProcedenciaLibro | ''>(
    libro.procedencia ?? ''
  )
  const [portadaUrl, setPortadaUrl] = useState(libro.portada_url ?? '')

  async function handleGuardar() {
    if (guardando || eliminando) return
    setError(null)
    setGuardando(true)
    try {
      await actualizarLibro(libro.id, {
        estado,
        paginas_leidas: paginasLeidas === '' ? null : Number(paginasLeidas),
        puntuacion: puntuacion ? Number(puntuacion) : null,
        estanteria_personal: estanteriaPersonal || null,
        anio_lectura: anioLectura ? Number(anioLectura) : null,
        mes_lectura: anioLectura && mesLectura ? Number(mesLectura) : null,
        formato: formato || null,
        procedencia: procedencia || null,
        portada_url: portadaUrl || null
      })
      setEditando(false)
      router.refresh()
    } catch {
      setError(
        'No se pudieron guardar los cambios. Revisa los campos e inténtalo de nuevo.'
      )
    } finally {
      setGuardando(false)
    }
  }

  async function handleEliminar() {
    if (!confirm(`¿Eliminar "${libro.titulo}" de tu biblioteca?`)) return
    setError(null)
    setEliminando(true)
    try {
      await eliminarLibro(libro.id)
      router.push('/biblioteca')
    } catch {
      setError('No se pudo eliminar el libro. Inténtalo de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  function abrirEdicion(destino: 'estado' | 'ficha') {
    setEstado(destino === 'estado' ? 'Leyendo' : libro.estado)
    setPaginasLeidas(libro.paginas_leidas?.toString() ?? '')
    setPuntuacion(libro.puntuacion?.toString() ?? '')
    setEstanteriaPersonal(libro.estanteria_personal ?? '')
    setAnioLectura(libro.anio_lectura?.toString() ?? '')
    setMesLectura(libro.mes_lectura?.toString() ?? '')
    setFormato(libro.formato ?? '')
    setProcedencia(libro.procedencia ?? '')
    setPortadaUrl(libro.portada_url ?? '')
    setError(null)
    setEditando(true)
  }

  function cancelarEdicion() {
    setEditando(false)
    setError(null)
    requestAnimationFrame(() => {
      editToggle.current?.focus()
      editToggle.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  function volver() {
    if (document.referrer) {
      const previous = new URL(document.referrer)
      if (previous.origin === window.location.origin && previous.pathname.startsWith('/biblioteca') && previous.pathname !== window.location.pathname) {
        router.back()
        return
      }
    }
    router.push('/biblioteca')
  }

  const contexto = READING_CONTEXT[libro.estado]
  const portada = safeCover(libro.portada_url)
  const sceneIndex = Array.from(libro.id).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4
  const fechaLectura = libro.anio_lectura
    ? libro.mes_lectura
      ? `${new Date(2000, libro.mes_lectura - 1).toLocaleDateString('es-CO', { month: 'long' })} de ${libro.anio_lectura}`
      : String(libro.anio_lectura)
    : null

  return (
    <main className={`book-detail book-scene-${sceneIndex} mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12`}>
      <button type="button" onClick={volver} className="editorial-link mb-6 inline-flex min-h-11 items-center gap-2 text-sm">
        <ArrowLeft aria-hidden="true" className="size-4" /> Volver a la biblioteca
      </button>

      <div
        className={
          editando
            ? ''
            : 'grid gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] md:gap-x-10'
        }
      >
        <header
          className={
            editando
              ? 'grid gap-6 border-b border-rule pb-8 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8'
              : 'grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-rule pb-6 md:block md:border-b-0 md:border-r md:pr-7'
          }
        >
          <div className="relative aspect-[2/3] w-full max-w-52 overflow-hidden rounded-l-sm rounded-r-md bg-cloth shadow-md ring-1 ring-ink/15">
            {(libro.estado === 'Abandonado' || libro.estado === 'Leyendo') && (
              <span
                aria-hidden="true"
                className={`absolute top-0 left-3 z-10 h-10 w-4 [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] ${libro.estado === 'Abandonado' ? 'bg-stamp-dark' : 'bg-cloth'}`}
              />
            )}
            {portada && portada !== portadaFallida ? (
              <img
                src={portada}
                referrerPolicy="no-referrer"
                alt=""
                onError={() => setPortadaFallida(portada)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Bookmark aria-hidden="true" className="size-8 text-gilt" />
              </div>
            )}
          </div>
          <div className={editando ? 'min-w-0' : 'min-w-0 md:mt-5'}>
            <p className="scene-kicker"><FlaskConical aria-hidden="true" /> {contexto.label}</p>
            <h1 className="mt-2 wrap-break-word font-display text-3xl leading-tight text-cloth">
              {libro.titulo}
            </h1>
            {libro.autores?.length ? (
              <p className="mt-2 wrap-break-word font-display text-xl text-ink/85">
                {libro.autores.join(', ')}
              </p>
            ) : null}
            <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/75">
              {libro.editorial && (
                <div>
                  <dt className="sr-only">Editorial</dt>
                  <dd>{libro.editorial}</dd>
                </div>
              )}
              {libro.fecha_publicacion && (
                <div>
                  <dt className="inline">Publicación: </dt>
                  <dd className="inline">{libro.fecha_publicacion}</dd>
                </div>
              )}
              {libro.paginas != null && (
                <div>
                  <dt className="sr-only">Extensión</dt>
                  <dd>{libro.paginas} páginas</dd>
                </div>
              )}
            </dl>
            {!editando && (
              <dl className="mt-4 space-y-1 border-t border-rule pt-3 text-sm text-ink/80">
                {fechaLectura && (
                  <div>
                    <dt className="inline">
                      {libro.estado === 'Leído'
                        ? 'Leído en: '
                        : 'Fecha de lectura anotada: '}
                    </dt>
                    <dd className="inline">{fechaLectura}</dd>
                  </div>
                )}
                {libro.puntuacion != null && (
                  <div>
                    <dt className="inline">Puntuación: </dt>
                    <dd className="inline">
                      {libro.puntuacion.toLocaleString('es-CO')} / 10
                    </dd>
                  </div>
                )}
                {libro.paginas_leidas != null && (
                  <div>
                    <dt className="inline">Avance anotado: </dt>
                    <dd className="inline">{libro.paginas_leidas}{libro.paginas != null ? ` de ${libro.paginas}` : ''} páginas</dd>
                  </div>
                )}
                {libro.formato && (
                  <div>
                    <dt className="inline">Formato: </dt>
                    <dd className="inline">{libro.formato}</dd>
                  </div>
                )}
                {libro.procedencia && (
                  <div>
                    <dt className="inline">Procedencia: </dt>
                    <dd className="inline">{libro.procedencia}</dd>
                  </div>
                )}
              </dl>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {!editando &&
                (libro.estado === 'Pendiente' ||
                  libro.estado === 'Abandonado') && (
                  <button
                    type="button"
                    className="editorial-button"
                    disabled={eliminando}
                    onClick={() => abrirEdicion('estado')}
                  >
                    {libro.estado === 'Pendiente'
                      ? 'Empezar a leer'
                      : 'Retomar lectura'}
                  </button>
                )}
              <button
                type="button"
                ref={editToggle}
                disabled={guardando || eliminando}
                className="editorial-link min-h-11 text-sm"
                onClick={() => {
                  if (editando) cancelarEdicion()
                  else abrirEdicion('ficha')
                }}
              >
                {editando ? 'Cancelar edición' : 'Editar ficha'}
              </button>
            </div>
          </div>
        </header>

        {error && (
          <p role="alert" className="editorial-alert mt-4 md:col-span-full">
            {error}
          </p>
        )}

        {editando ? (
          <section className="mt-8" aria-labelledby="edit-reading-title">
            <h2
              id="edit-reading-title"
              className="mb-5 font-display text-2xl text-cloth"
            >
              Editar ficha
            </h2>
            <p className="reading-edit-intro">Actualiza el estado, avance y datos de este libro. Tus impresiones y escenas se escriben desde la sección de recuerdos.</p>
            <form
              className="space-y-4"
              aria-busy={guardando}
              onSubmit={e => {
                e.preventDefault()
                void handleGuardar()
              }}
            >
              <fieldset className="flex flex-col gap-4 border-b border-rule pb-6">
                <legend className="mb-2 font-display text-xl text-cloth">Tu lectura</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="librodetallemodal-2"
                    className="block text-sm font-medium mb-1"
                  >
                    Estado
                  </label>
                  <select
                    id="librodetallemodal-2"
                    autoFocus
                    value={estado}
                    onChange={e => {
                      const siguiente = e.target.value as EstadoLectura
                      setEstado(siguiente)
                      if (siguiente === 'Leído' && !anioLectura)
                        setAnioLectura(String(new Date().getFullYear()))
                    }}
                    className="editorial-input"
                  >
                    {ESTADOS.map(s => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="librodetallemodal-3"
                    className="block text-sm font-medium mb-1"
                  >
                    Puntuación
                  </label>
                  <input
                    id="librodetallemodal-3"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={puntuacion}
                    onChange={e => setPuntuacion(e.target.value)}
                    className="editorial-input"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="librodetallemodal-6"
                    className="block text-sm font-medium mb-1"
                  >
                    Año de lectura
                  </label>
                  <input
                    id="librodetallemodal-6"
                    type="number"
                    value={anioLectura}
                    onChange={e => setAnioLectura(e.target.value)}
                    className="editorial-input"
                  />
                  {estado === 'Leído' && (
                    <p className="mt-2 text-sm text-ink/75">
                      {anioLectura
                        ? `Esta lectura contará en tu progreso de ${anioLectura}. Revísalo si la terminaste en otro año.`
                        : 'Sin año, esta lectura se guardará, pero no contará en ninguna meta anual.'}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="librodetallemodal-7"
                    className="block text-sm font-medium mb-1"
                  >
                    Mes de lectura
                  </label>
                  <input
                    id="librodetallemodal-7"
                    type="number"
                    min="1"
                    max="12"
                    value={mesLectura}
                    onChange={e => setMesLectura(e.target.value)}
                    className="editorial-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="paginas-leidas" className="block text-sm font-medium mb-1">Páginas leídas (opcional)</label>
                <input id="paginas-leidas" type="number" inputMode="numeric" min="0" max={libro.paginas ?? 1000000} step="1"
                  value={paginasLeidas} onChange={e => setPaginasLeidas(e.target.value)} className="editorial-input" />
                <p className="reading-field-hint">Una marca para volver a tu lectura. Puedes dejarla vacía y cambiarla cuando quieras.</p>
              </div>
              </fieldset>

              <fieldset className="flex flex-col gap-4 border-b border-rule pb-6">
                <legend className="mb-2 font-display text-xl text-cloth">Datos del libro</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="librodetallemodal-4" className="block text-sm font-medium mb-1">Formato</label>
                    <select id="librodetallemodal-4" value={formato} onChange={e => setFormato(e.target.value as FormatoLectura)} className="editorial-input">
                      <option value="">Sin especificar</option>{FORMATOS.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="librodetallemodal-5" className="block text-sm font-medium mb-1">Procedencia</label>
                    <select id="librodetallemodal-5" value={procedencia} onChange={e => setProcedencia(e.target.value as ProcedenciaLibro)} className="editorial-input">
                      <option value="">Sin especificar</option>{PROCEDENCIAS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="estanteria-personal" className="block text-sm font-medium mb-1">Tu estantería (opcional)</label>
                  <input id="estanteria-personal" type="text" maxLength={80} value={estanteriaPersonal} onChange={e => setEstanteriaPersonal(e.target.value)} className="editorial-input" />
                </div>
                <div>
                  <label htmlFor="librodetallemodal-1" className="block text-sm font-medium mb-1">URL de portada (opcional)</label>
                  <input id="librodetallemodal-1" type="url" value={portadaUrl} onChange={e => setPortadaUrl(e.target.value)} className="editorial-input" />
                </div>
              </fieldset>

              <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="submit"
                disabled={guardando || eliminando}
                className="editorial-button"
              >
                <Save aria-hidden="true" className="size-4" />{' '}
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </button>
              <button type="button" className="editorial-link min-h-12 text-sm" disabled={guardando} onClick={cancelarEdicion}>Cancelar y descartar cambios</button>
              </div>
            </form>
          </section>
        ) : (
          <>
            <div className="reading-detail-content min-w-0 md:col-start-2">
              <MomentosLectura libroId={libro.id} estado={libro.estado} momentos={momentos} />
              <RecuerdosLibro libro={libro} />
              <details className="reading-edit-more mt-8">
                <summary>Más detalles de esta historia</summary>
                <dl className="mt-4 grid gap-3 text-sm text-ink/85 sm:grid-cols-2">
                  {libro.editorial && <div><dt className="font-medium">Editorial</dt><dd>{libro.editorial}</dd></div>}
                  {libro.fecha_publicacion && <div><dt className="font-medium">Publicación</dt><dd>{libro.fecha_publicacion}</dd></div>}
                  {libro.formato && <div><dt className="font-medium">Formato</dt><dd>{libro.formato}</dd></div>}
                  {libro.procedencia && <div><dt className="font-medium">Procedencia</dt><dd>{libro.procedencia}</dd></div>}
                  {libro.estanteria_personal && <div><dt className="font-medium">Tu estantería</dt><dd>{libro.estanteria_personal}</dd></div>}
                  {libro.isbn && <div><dt className="font-medium">ISBN</dt><dd>{libro.isbn}</dd></div>}
                </dl>
              </details>
            </div>

            <footer className="border-t border-rule pt-4 md:col-span-full">
              <button
                type="button"
                onClick={handleEliminar}
                disabled={eliminando || guardando}
                className="min-h-11 rounded-sm text-sm text-stamp-dark underline underline-offset-4 disabled:opacity-60"
              >
                {eliminando ? 'Eliminando…' : 'Eliminar de mi biblioteca'}
              </button>
            </footer>
          </>
        )}
      </div>
    </main>
  )
}

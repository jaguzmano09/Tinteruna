'use client'

import { useMemo, useState } from 'react'
import LibroCard from './LibroCard'
import FiltrosOrdenamiento, { Ordenamiento } from './FiltrosOrdenamiento'
import type { Libro, EstadoLectura, ProcedenciaLibro } from '@/lib/types'
import Link from 'next/link'
import Image from 'next/image'
import { perteneceARecorrido, type RecorridoBiblioteca } from '@/lib/discovery'

const RECORRIDOS: { id: RecorridoBiblioteca; titulo: string; descripcion: string }[] = [
  { id: 'recuerdos', titulo: 'Volver a lo que quedó', descripcion: 'Libros terminados con recuerdos escritos.' },
  { id: 'por_empezar', titulo: 'Abrir una estantería', descripcion: 'Pendientes que elegiste guardar juntos.' },
  { id: 'segunda_oportunidad', titulo: 'Retomar algún día', descripcion: 'Historias que dejaste en pausa.' }
]

export default function LibrosGrid({ libros }: { libros: Libro[] }) {
  const [pagina, setPagina] = useState(1)
  const [busqueda, setBusqueda] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState<EstadoLectura | 'Todos'>(
    'Todos'
  )
  const [anioFiltro, setAnioFiltro] = useState('Todos')
  const [estanteriaFiltro, setEstanteriaFiltro] = useState('')
  const [procedenciaFiltro, setProcedenciaFiltro] = useState<
    ProcedenciaLibro | 'Todos'
  >('Todos')
  const [orden, setOrden] = useState<Ordenamiento>('actualizado')
  const [recorrido, setRecorrido] = useState<RecorridoBiblioteca | null>(null)
  const recorridosDisponibles = useMemo(
    () => RECORRIDOS.filter(opcion => libros.some(libro => perteneceARecorrido(libro, opcion.id))),
    [libros]
  )

  const aniosDisponibles = useMemo(() => {
    const anios = new Set<number>()
    libros.forEach(l => {
      if (l.anio_lectura) anios.add(l.anio_lectura)
    })
    return Array.from(anios).sort((a, b) => b - a)
  }, [libros])
  const estanteriasDisponibles = useMemo(
    () => Array.from(new Set(libros.map(libro => libro.estanteria_personal?.trim()).filter((nombre): nombre is string => !!nombre))).sort((a, b) => a.localeCompare(b, 'es')),
    [libros]
  )

  const librosFiltrados = useMemo(() => {
    let resultado = libros

    if (recorrido) resultado = resultado.filter(libro => perteneceARecorrido(libro, recorrido))

    if (estadoFiltro !== 'Todos') {
      resultado = resultado.filter(l => l.estado === estadoFiltro)
    }

    if (anioFiltro !== 'Todos') {
      resultado = resultado.filter(l => l.anio_lectura === Number(anioFiltro))
    }
    if (estanteriaFiltro) {
      resultado = resultado.filter(l => l.estanteria_personal?.trim() === estanteriaFiltro)
    }

    if (procedenciaFiltro !== 'Todos') {
      resultado = resultado.filter(l => l.procedencia === procedenciaFiltro)
    }

    if (busqueda.trim()) {
      const q = busqueda.trim().toLocaleLowerCase('es')
      resultado = resultado.filter(
        l =>
          l.titulo.toLowerCase().includes(q) ||
          l.autores?.some(a => a.toLowerCase().includes(q))
      )
    }

    resultado = [...resultado].sort((a, b) => {
      if (orden === 'puntuacion')
        return (b.puntuacion ?? 0) - (a.puntuacion ?? 0)
      if (orden === 'titulo') return a.titulo.localeCompare(b.titulo)
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    })

    return resultado
  }, [libros, busqueda, recorrido, estadoFiltro, anioFiltro, estanteriaFiltro, procedenciaFiltro, orden])

  const visibles = librosFiltrados.slice(0, pagina * 50)
  const filtrosActivos =
    !!busqueda ||
    estadoFiltro !== 'Todos' ||
    anioFiltro !== 'Todos' ||
    !!estanteriaFiltro ||
    procedenciaFiltro !== 'Todos' ||
    orden !== 'actualizado'
    || recorrido !== null

  function limpiarFiltros() {
    setBusqueda('')
    setEstadoFiltro('Todos')
    setAnioFiltro('Todos')
    setEstanteriaFiltro('')
    setProcedenciaFiltro('Todos')
    setOrden('actualizado')
    setRecorrido(null)
    setPagina(1)
  }

  function elegirRecorrido(id: RecorridoBiblioteca) {
    const siguiente = recorrido === id ? null : id
    limpiarFiltros()
    setRecorrido(siguiente)
  }

  return (
    <div>
      {recorridosDisponibles.length > 0 && (
        <section aria-label="Recorridos por tu biblioteca" className="library-paths">
          <h2 className="font-display text-xl text-cloth">Recorre tu biblioteca</h2>
          <div className="library-paths-list">
            {recorridosDisponibles.map(opcion => (
              <button key={opcion.id} type="button" aria-pressed={recorrido === opcion.id}
                onClick={() => elegirRecorrido(opcion.id)} className="library-path">
                <span className="font-medium text-cloth">{opcion.titulo}</span>
                <span className="text-sm text-ink/75">{opcion.descripcion}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      <FiltrosOrdenamiento
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        estadoFiltro={estadoFiltro}
        onEstadoChange={setEstadoFiltro}
        anioFiltro={anioFiltro}
        onAnioChange={setAnioFiltro}
        aniosDisponibles={aniosDisponibles}
        estanteriaFiltro={estanteriaFiltro}
        onEstanteriaChange={setEstanteriaFiltro}
        estanteriasDisponibles={estanteriasDisponibles}
        procedenciaFiltro={procedenciaFiltro}
        onProcedenciaChange={setProcedenciaFiltro}
        orden={orden}
        onOrdenChange={setOrden}
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm text-ink/75">
          {librosFiltrados.length}{' '}
          {librosFiltrados.length === 1 ? 'libro' : 'libros'}
          {recorrido ? ` en «${RECORRIDOS.find(opcion => opcion.id === recorrido)?.titulo}»` : ''}
          {anioFiltro !== 'Todos' ? ` en ${anioFiltro}` : ''}
        </p>
        {filtrosActivos && (
          <button
            type="button"
            onClick={limpiarFiltros}
            className="editorial-link min-h-11 text-sm"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {librosFiltrados.length === 0 ? (
        libros.length === 0 ? (
          <div className="empty-library">
            <Image
              src="/brand/scene-wonder.webp"
              width={384}
              height={256}
              alt=""
              sizes="(max-width: 400px) 90vw, 384px"
            />
            <h2 className="font-display text-3xl leading-tight text-cloth">
              Tu primera historia está por llegar.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-loose text-ink/75">
              Empieza por un libro que estés leyendo, uno que quieras abrir o
              ese que todavía recuerdas.
            </p>
            <blockquote className="literary-epigraph">
              «El mundo era tan reciente que muchas cosas carecían de nombre».
              <cite>
                <em>Cien años de soledad</em>, Gabriel García Márquez
              </cite>
            </blockquote>
            <Link href="/biblioteca/agregar" className="editorial-button mt-5">
              Guardar mi primer libro
            </Link>
          </div>
        ) : (
          <div className="border-y border-rule py-10">
            <h2 className="font-display text-2xl text-cloth">
              Ningún libro coincide todavía.
            </h2>
            <p className="mt-3 text-sm text-ink/75">
              Prueba con otro título o ajusta los filtros para volver a tus
              historias.
            </p>
          </div>
        )
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 md:grid-cols-4 xl:grid-cols-5">
          {visibles.map(libro => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </div>
      )}
      {visibles.length < librosFiltrados.length && (
        <button
          type="button"
          className="editorial-link mt-6 min-h-11 px-2"
          onClick={() => setPagina(p => p + 1)}
        >
          Mostrar más libros
        </button>
      )}
    </div>
  )
}

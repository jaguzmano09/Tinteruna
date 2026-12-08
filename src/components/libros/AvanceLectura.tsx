'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bookmark } from 'lucide-react'
import { guardarAvanceLibro, guardarTotalPaginasLibro } from '@/lib/libros'
import type { Libro } from '@/lib/types'

export default function AvanceLectura({ libro }: { libro: Libro }) {
  const router = useRouter()
  const [paginas, setPaginas] = useState(libro.paginas_leidas?.toString() ?? '')
  const [total, setTotal] = useState(libro.paginas && libro.paginas > 0 ? String(libro.paginas) : '')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [guardado, setGuardado] = useState(false)

  const marcarPagina = libro.estado === 'Leyendo' || libro.estado === 'Abandonado'

  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (guardando) return
    setGuardando(true)
    setError(null)
    setGuardado(false)
    try {
      if (marcarPagina) {
        await guardarAvanceLibro(libro.id, paginas === '' ? null : Number(paginas), total === '' ? null : Number(total))
      } else {
        await guardarTotalPaginasLibro(libro.id, total === '' ? null : Number(total))
      }
      setGuardado(true)
      router.refresh()
    } catch {
      setError('No se pudo guardar. Revisa que el total no sea menor que la página marcada e inténtalo de nuevo.')
    } finally { setGuardando(false) }
  }

  return (
    <section className="reading-page-marker" aria-labelledby="page-marker-title">
      <div>
        <h2 id="page-marker-title" className="font-display text-xl text-cloth">{marcarPagina ? 'Tu marca de página' : 'Páginas de esta edición'}</h2>
        <p className="reading-field-hint">{libro.estado === 'Abandonado' ? 'Anota dónde quedaste por si vuelves.' : marcarPagina ? 'Guarda por dónde vas, sin cambiar la ficha.' : 'Corrige el total cuando tu edición tenga otra extensión.'}</p>
      </div>
      <form onSubmit={guardar} className="reading-page-marker-form" aria-busy={guardando}>
        {marcarPagina && <div>
          <label htmlFor="pagina-actual" className="block text-sm font-medium mb-1">Página actual</label>
          <input id="pagina-actual" type="number" inputMode="numeric" min="0" max={total ? Number(total) : 1000000} step="1"
            className="editorial-input" placeholder="Sin marcar" value={paginas}
            onChange={event => { setPaginas(event.target.value); setGuardado(false) }} />
        </div>}
        <div>
          <label htmlFor="paginas-total" className="block text-sm font-medium mb-1">Total de páginas <span className="font-normal">(opcional)</span></label>
          <input id="paginas-total" type="number" inputMode="numeric" min="1" max="1000000" step="1"
            className="editorial-input" placeholder="Aún no lo sé" value={total}
            onChange={event => { setTotal(event.target.value); setGuardado(false) }} />
        </div>
        <button type="submit" disabled={guardando || ((marcarPagina ? paginas === (libro.paginas_leidas?.toString() ?? '') : true) && total === (libro.paginas && libro.paginas > 0 ? String(libro.paginas) : ''))}
          className="editorial-button"><Bookmark aria-hidden="true" className="size-4" />{guardando ? 'Guardando…' : marcarPagina ? 'Guardar avance' : 'Guardar total'}</button>
      </form>
      {error && <p role="alert" className="editorial-alert mt-3">{error}</p>}
      {guardado && <p role="status" className="ink-imprint mt-3">{marcarPagina ? 'Avance guardado.' : 'Total guardado.'}</p>}
    </section>
  )
}

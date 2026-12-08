'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bookmark } from 'lucide-react'
import { guardarAvanceLibro } from '@/lib/libros'
import type { Libro } from '@/lib/types'

export default function AvanceLectura({ libro }: { libro: Libro }) {
  const router = useRouter()
  const [paginas, setPaginas] = useState(libro.paginas_leidas?.toString() ?? '')
  const [total, setTotal] = useState(libro.paginas && libro.paginas > 0 ? String(libro.paginas) : '')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [guardado, setGuardado] = useState(false)

  if (libro.estado !== 'Leyendo' && libro.estado !== 'Abandonado') return null

  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (guardando) return
    setGuardando(true)
    setError(null)
    setGuardado(false)
    try {
      await guardarAvanceLibro(libro.id, paginas === '' ? null : Number(paginas), total === '' ? null : Number(total))
      setGuardado(true)
      router.refresh()
    } catch {
      setError('No se pudo guardar el avance. Revisa que la página actual no supere el total e inténtalo de nuevo.')
    } finally { setGuardando(false) }
  }

  return (
    <section className="reading-page-marker" aria-labelledby="page-marker-title">
      <div>
        <h2 id="page-marker-title" className="font-display text-xl text-cloth">Tu marca de página</h2>
        <p className="reading-field-hint">{libro.estado === 'Abandonado' ? 'Anota dónde quedaste por si vuelves.' : 'Guarda por dónde vas, sin cambiar la ficha.'}</p>
      </div>
      <form onSubmit={guardar} className="reading-page-marker-form" aria-busy={guardando}>
        <div>
          <label htmlFor="pagina-actual" className="block text-sm font-medium mb-1">Página actual</label>
          <input id="pagina-actual" type="number" inputMode="numeric" min="0" max={total ? Number(total) : 1000000} step="1"
            className="editorial-input" placeholder="Sin marcar" value={paginas}
            onChange={event => { setPaginas(event.target.value); setGuardado(false) }} />
        </div>
        <div>
          <label htmlFor="paginas-total" className="block text-sm font-medium mb-1">Total de páginas <span className="font-normal">(opcional)</span></label>
          <input id="paginas-total" type="number" inputMode="numeric" min="1" max="1000000" step="1"
            className="editorial-input" placeholder="Aún no lo sé" value={total}
            onChange={event => { setTotal(event.target.value); setGuardado(false) }} />
        </div>
        <button type="submit" disabled={guardando || (paginas === (libro.paginas_leidas?.toString() ?? '') && total === (libro.paginas && libro.paginas > 0 ? String(libro.paginas) : ''))}
          className="editorial-button"><Bookmark aria-hidden="true" className="size-4" />{guardando ? 'Guardando…' : 'Guardar avance'}</button>
      </form>
      {error && <p role="alert" className="editorial-alert mt-3">{error}</p>}
      {guardado && <p role="status" className="ink-imprint mt-3">Página guardada.</p>}
    </section>
  )
}

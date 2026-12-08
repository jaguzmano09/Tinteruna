'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bookmark } from 'lucide-react'
import { guardarAvanceLibro } from '@/lib/libros'
import type { Libro } from '@/lib/types'

export default function AvanceLectura({ libro }: { libro: Libro }) {
  const router = useRouter()
  const [paginas, setPaginas] = useState(libro.paginas_leidas?.toString() ?? '')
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
      await guardarAvanceLibro(libro.id, paginas === '' ? null : Number(paginas))
      setGuardado(true)
      router.refresh()
    } catch {
      setError('No se pudo guardar la página. Revisa el número e inténtalo de nuevo.')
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
          <input id="pagina-actual" type="number" inputMode="numeric" min="0" max={libro.paginas ?? 1000000} step="1"
            className="editorial-input" placeholder="Sin marcar" value={paginas}
            onChange={event => { setPaginas(event.target.value); setGuardado(false) }} />
        </div>
        {libro.paginas !== null && <span className="reading-page-marker-total">de {libro.paginas}</span>}
        <button type="submit" disabled={guardando || paginas === (libro.paginas_leidas?.toString() ?? '')}
          className="editorial-button"><Bookmark aria-hidden="true" className="size-4" />{guardando ? 'Guardando…' : 'Guardar página'}</button>
      </form>
      {error && <p role="alert" className="editorial-alert mt-3">{error}</p>}
      {guardado && <p role="status" className="ink-imprint mt-3">Página guardada.</p>}
    </section>
  )
}

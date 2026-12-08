'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bookmark, FlaskConical } from 'lucide-react'
import { eliminarMomentoLibro, guardarMomentoLibro } from '@/lib/libros'
import type { EstadoLectura, MomentoLectura } from '@/lib/types'

export default function MomentosLectura({ libroId, estado, momentos }: {
  libroId: string; estado: EstadoLectura; momentos: MomentoLectura[]
}) {
  const router = useRouter()
  const [texto, setTexto] = useState('')
  const [etapa, setEtapa] = useState<'durante' | 'despues'>(estado === 'Leído' ? 'despues' : 'durante')
  const [fecha, setFecha] = useState(() => new Date().toLocaleDateString('en-CA'))
  const [guardando, setGuardando] = useState(false)
  const [eliminando, setEliminando] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [confirmacion, setConfirmacion] = useState(false)

  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (guardando) return
    setGuardando(true)
    setError(null)
    try {
      await guardarMomentoLibro(libroId, { texto, etapa, ocurrido_el: fecha })
      setTexto('')
      setConfirmacion(true)
      router.refresh()
    } catch {
      setError('No se pudo guardar el momento. Tu texto sigue aquí para reintentar.')
    } finally { setGuardando(false) }
  }

  async function eliminar(id: string) {
    if (!window.confirm('¿Eliminar este momento de tu registro?')) return
    setEliminando(id)
    setError(null)
    try {
      await eliminarMomentoLibro(libroId, id)
      router.refresh()
    } catch { setError('No se pudo eliminar el momento. Inténtalo de nuevo.') }
    finally { setEliminando(null) }
  }

  return (
    <section className="journal-sheet mt-8 max-w-[66ch]" aria-labelledby="momentos-title">
      <div className="flex items-center gap-3 border-b border-rule pb-3">
        <FlaskConical aria-hidden="true" className="size-5 text-stamp-dark" />
        <h2 id="momentos-title" className="font-display text-2xl text-cloth">Instantes entre páginas</h2>
      </div>
      <p className="reading-field-hint mt-3">Una impresión de hoy o un recuerdo de cuando terminaste. Cada instante conserva su fecha, aunque cambies el estado del libro.</p>
      <form onSubmit={guardar} className="mt-5 flex flex-col gap-4" aria-busy={guardando}>
        <div>
          <label htmlFor="momento-etapa" className="block text-sm font-medium mb-1">Cuándo surgió</label>
          <select id="momento-etapa" className="editorial-input" value={etapa} onChange={e => setEtapa(e.target.value as 'durante' | 'despues')}>
            <option value="durante">Durante la lectura</option><option value="despues">Después de leer</option>
          </select>
        </div>
        <div>
          <label htmlFor="momento-fecha" className="block text-sm font-medium mb-1">Fecha de este recuerdo</label>
          <input id="momento-fecha" className="editorial-input" type="date" required min="1000-01-01" max={new Date().toLocaleDateString('en-CA')}
            value={fecha} onChange={e => setFecha(e.target.value)} />
        </div>
        <div>
          <label htmlFor="momento-texto" className="block text-sm font-medium mb-1">¿Qué quieres recordar?</label>
          <textarea id="momento-texto" className="editorial-input" rows={4} maxLength={4000} required value={texto}
            onChange={e => { setTexto(e.target.value); setConfirmacion(false) }} placeholder="La imagen, la pregunta o la emoción que quedó contigo…" />
        </div>
        {error && <p className="editorial-alert" role="alert">{error}</p>}
        {confirmacion && <p className="ink-imprint" role="status">Instante guardado en tu registro privado.</p>}
        <button type="submit" className="editorial-button self-start" disabled={guardando || !texto.trim()}>
          <Bookmark aria-hidden="true" className="size-4" /> {guardando ? 'Guardando…' : 'Guardar instante'}
        </button>
      </form>
      {momentos.length > 0 && (
        <ol className="mt-7 flex flex-col gap-4 border-t border-rule pt-5" aria-label="Momentos guardados">
          {momentos.map(momento => (
            <li key={momento.id} className="rounded-xl border border-rule bg-paper/70 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2 text-sm text-ink/75">
                <span>{momento.etapa === 'durante' ? 'Durante la lectura' : 'Después de leer'} · <time dateTime={momento.ocurrido_el}>{new Date(`${momento.ocurrido_el}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}</time></span>
                <button type="button" className="editorial-link min-h-11 text-sm" disabled={eliminando !== null}
                  onClick={() => void eliminar(momento.id)} aria-label={`Eliminar momento del ${momento.ocurrido_el}`}>
                  {eliminando === momento.id ? 'Eliminando…' : 'Eliminar'}
                </button>
              </div>
              <p className="mt-2 whitespace-pre-wrap wrap-break-word font-display text-lg text-ink">{momento.texto}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

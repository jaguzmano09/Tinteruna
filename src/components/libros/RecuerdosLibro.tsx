'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Leaf, Pencil, Save } from 'lucide-react'
import { guardarRecuerdosLibro } from '@/lib/libros'
import type { Libro } from '@/lib/types'

const preguntas = [
  '¿Qué momento te hizo detenerte?',
  '¿Dónde estabas cuando lo leíste?',
  '¿Qué le dirías a tu yo de entonces?'
]

type Campo = 'resumen_analisis' | 'escena_memorable' | 'personaje_favorito' | 'citas_destacadas'
const campos: Campo[] = ['resumen_analisis', 'escena_memorable', 'personaje_favorito', 'citas_destacadas']

export default function RecuerdosLibro({ libro }: { libro: Libro }) {
  const router = useRouter()
  const botonEditar = useRef<HTMLButtonElement>(null)
  const [editando, setEditando] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [guardado, setGuardado] = useState(false)
  const [borrador, setBorrador] = useState<Record<Campo, string>>({
    resumen_analisis: libro.resumen_analisis ?? '',
    escena_memorable: libro.escena_memorable ?? '',
    personaje_favorito: libro.personaje_favorito ?? '',
    citas_destacadas: libro.citas_destacadas ?? ''
  })
  const tieneRecuerdos = campos.some(campo => Boolean(libro[campo]))
  const titulo = libro.estado === 'Leído' ? 'Lo que dejó esta lectura' :
    libro.estado === 'Leyendo' ? 'Entre páginas' :
    libro.estado === 'Pendiente' ? 'Una historia por abrir' : 'Un libro al que puedes volver'

  function abrir(pregunta?: string) {
    const opinion = libro.resumen_analisis ?? ''
    setBorrador({
      resumen_analisis: pregunta && !opinion.includes(pregunta)
        ? `${opinion.trimEnd()}${opinion.trim() ? '\n\n' : ''}${pregunta}\n`.slice(0, 20000)
        : opinion,
      escena_memorable: libro.escena_memorable ?? '',
      personaje_favorito: libro.personaje_favorito ?? '',
      citas_destacadas: libro.citas_destacadas ?? ''
    })
    setError(null)
    setGuardado(false)
    setEditando(true)
  }

  function cancelar() {
    setEditando(false)
    setError(null)
    requestAnimationFrame(() => botonEditar.current?.focus())
  }

  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (guardando) return
    setGuardando(true)
    setError(null)
    try {
      await guardarRecuerdosLibro(libro.id, borrador, {
        resumen_analisis: libro.resumen_analisis,
        escena_memorable: libro.escena_memorable,
        personaje_favorito: libro.personaje_favorito,
        citas_destacadas: libro.citas_destacadas
      })
      setEditando(false)
      setGuardado(true)
      router.refresh()
    } catch {
      setError('No se pudieron guardar tus recuerdos. Tu texto sigue aquí; si editaste en otra ventana, cópialo antes de recargar.')
    } finally { setGuardando(false) }
  }

  return (
    <section className="reading-recollections" aria-labelledby="reading-memory-title">
      <div className="reading-recollections-heading">
        <div>
          <h2 id="reading-memory-title" className="font-display text-3xl leading-tight text-cloth sm:text-4xl">{titulo}</h2>
          <p className="reading-memory-intro">{libro.estado === 'Pendiente'
            ? 'Guarda lo que te acercó a esta historia. Cuando vuelvas, recordarás por qué querías abrirla.'
            : 'Tus palabras pueden devolverte a ese instante. Una sola frase también vale.'}</p>
        </div>
        <Leaf aria-hidden="true" className="size-5 shrink-0 text-stamp-dark" />
      </div>

      {editando ? (
        <form onSubmit={guardar} aria-busy={guardando} className="journal-sheet mt-5 flex max-w-[66ch] flex-col gap-5">
          <div>
            <label htmlFor="recuerdo-opinion" className="block text-sm font-medium mb-1">Tu impresión principal</label>
            <p className="reading-field-hint">¿Qué sentiste o qué cambió al leerlo?</p>
            <textarea id="recuerdo-opinion" autoFocus rows={5} maxLength={20000} className="editorial-input" value={borrador.resumen_analisis}
              onChange={e => setBorrador(actual => ({ ...actual, resumen_analisis: e.target.value }))} />
          </div>
          <div>
            <label htmlFor="recuerdo-escena" className="block text-sm font-medium mb-1">La escena que te marcó (opcional)</label>
            <textarea id="recuerdo-escena" rows={3} maxLength={4000} className="editorial-input" value={borrador.escena_memorable}
              onChange={e => setBorrador(actual => ({ ...actual, escena_memorable: e.target.value }))} />
          </div>
          <div>
            <label htmlFor="recuerdo-frases" className="block text-sm font-medium mb-1">Frases que quieres guardar (opcional)</label>
            <textarea id="recuerdo-frases" rows={3} maxLength={20000} className="editorial-input" value={borrador.citas_destacadas}
              onChange={e => setBorrador(actual => ({ ...actual, citas_destacadas: e.target.value }))} />
            <p className="reading-field-hint">Una frase por línea. Se quedarán en tu biblioteca privada.</p>
          </div>
          <div>
            <label htmlFor="recuerdo-personaje" className="block text-sm font-medium mb-1">Un personaje que recuerdas (opcional)</label>
            <input id="recuerdo-personaje" type="text" maxLength={500} className="editorial-input" value={borrador.personaje_favorito}
              onChange={e => setBorrador(actual => ({ ...actual, personaje_favorito: e.target.value }))} />
          </div>
          {error && <p role="alert" className="editorial-alert">{error}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={guardando} className="editorial-button"><Save aria-hidden="true" className="size-4" />{guardando ? 'Guardando…' : 'Guardar recuerdos'}</button>
            <button type="button" disabled={guardando} onClick={cancelar} className="editorial-link min-h-11 text-sm">Cancelar</button>
          </div>
        </form>
      ) : (
        <div className="mt-5 max-w-[66ch]">
          {guardado && <p role="status" className="ink-imprint mb-4">Recuerdos guardados.</p>}
          {tieneRecuerdos ? (
            <div className="flex flex-col gap-5">
              {libro.resumen_analisis && <div className="journal-sheet"><h3 className="font-display text-xl text-cloth">Tu impresión</h3><p className="mt-3 whitespace-pre-wrap wrap-break-word font-display text-lg leading-relaxed text-ink">{libro.resumen_analisis}</p></div>}
              {libro.escena_memorable && <div className="reading-memory-panel"><h3 className="font-display text-xl text-cloth">La escena que te marcó</h3><p className="mt-3 whitespace-pre-wrap wrap-break-word leading-relaxed">{libro.escena_memorable}</p></div>}
              {libro.citas_destacadas && <div className="border-y border-rule py-5"><h3 className="font-display text-xl text-cloth">Frases que guardaste</h3><ul className="reading-quote-list mt-3">{libro.citas_destacadas.split(/\r?\n/).map(frase => frase.trim()).filter(Boolean).map((frase, index) => <li key={index}><blockquote>{frase}</blockquote></li>)}</ul></div>}
              {libro.personaje_favorito && <p className="text-sm text-ink/85"><strong>Personaje que recuerdas:</strong> {libro.personaje_favorito}</p>}
            </div>
          ) : <p className="reading-memory-panel font-display text-xl text-cloth">Todavía no has escrito sobre esta historia. Puedes empezar con una sola impresión.</p>}
          <button ref={botonEditar} type="button" onClick={() => abrir()} className="editorial-link mt-4 inline-flex min-h-11 items-center gap-2 text-sm"><Pencil aria-hidden="true" className="size-4" />{tieneRecuerdos ? 'Editar mis recuerdos' : 'Escribir mis recuerdos'}</button>
        </div>
      )}
      {!editando && <details className="reading-edit-more mt-6">
        <summary>Más detalles de esta historia</summary>
        <p className="reading-field-hint mt-3">Si quieres volver a un instante concreto, elige una pregunta para empezar a escribir. Son opcionales.</p>
        <div className="memory-prompts" aria-label="Preguntas opcionales sobre esta lectura">
          <div>{preguntas.map(pregunta => <button key={pregunta} type="button" onClick={() => abrir(pregunta)}>{pregunta}</button>)}</div>
        </div>
      </details>}
    </section>
  )
}

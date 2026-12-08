'use client'

export default function CalificacionInteractiva({ value, onChange, disabled = false }: {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  const valor = value === '' ? null : Number(value)
  return (
    <fieldset className="reading-rating min-w-0" disabled={disabled}>
      <legend className="font-display text-xl text-cloth">Tu calificación</legend>
      <p className="reading-field-hint">Si ya tienes una impresión, elige una nota. Puedes dejarla para después.</p>
      <div className="reading-rating-control">
        <input type="range" min="0" max="10" step="0.5" value={valor ?? 0}
          onChange={event => onChange(event.target.value)} aria-label="Elegir una calificación de 0 a 10" />
        <output aria-live="polite">{valor === null ? 'Sin calificar' : `${valor.toLocaleString('es-CO')} / 10`}</output>
      </div>
      <div className="reading-rating-precision">
        <label htmlFor="rating-exact">Ajustar décimas</label>
        <input id="rating-exact" type="number" inputMode="decimal" min="0" max="10" step="0.1"
          value={value} onChange={event => onChange(event.target.value)} className="editorial-input" placeholder="0 a 10" />
        {valor !== null && <button type="button" className="editorial-link min-h-11 text-sm" onClick={() => onChange('')}>Quitar nota</button>}
      </div>
    </fieldset>
  )
}

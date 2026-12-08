import Link from 'next/link'
import { ArrowUpRight, Magnet } from 'lucide-react'
import type { Libro } from '@/lib/types'

export default function RecuerdoParaVolver({ libros }: { libros: Libro[] }) {
  const recuerdo = [...libros]
    .filter(libro => libro.estado === 'Leído' && (
      libro.resumen_analisis || libro.escena_memorable || libro.citas_destacadas
    ))
    .sort((a, b) => a.updated_at.localeCompare(b.updated_at))[0]

  if (!recuerdo) return null

  const detalle = recuerdo.resumen_analisis || recuerdo.escena_memorable || recuerdo.citas_destacadas || ''
  const fragmento = detalle.length > 220 ? `${detalle.slice(0, 217).trimEnd()}…` : detalle

  return (
    <section className="memory-return" aria-labelledby="memory-return-title">
      <div>
        <p className="scene-kicker"><Magnet aria-hidden="true" /> Un recuerdo para volver</p>
        <h2 id="memory-return-title">Hay historias que siguen contigo.</h2>
        <p className="memory-return-book">{recuerdo.titulo}</p>
        <p className="memory-return-quote">{fragmento}</p>
      </div>
      <Link href={`/biblioteca/${recuerdo.id}`} className="editorial-link memory-return-link">
        Volver a esta lectura <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  )
}

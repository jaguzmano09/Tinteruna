'use client'

import Link from 'next/link'
import { Magnet } from 'lucide-react'
import { sugerirPendientes } from '@/lib/discovery'
import type { Libro } from '@/lib/types'

export default function DescubrirEnBiblioteca({ libros }: { libros: Libro[] }) {
  const sugerencias = sugerirPendientes(libros)
  if (!sugerencias.length) return null

  return (
    <section className="library-discovery" aria-labelledby="library-discovery-title">
      <div className="library-discovery-heading">
        <Magnet aria-hidden="true" className="size-5" />
        <div>
          <h2 id="library-discovery-title" className="font-display text-2xl text-cloth">Historias que esperan por ti</h2>
          <p>Una mirada a tus pendientes, según lo que ya guardaste y disfrutaste. Solo tú ves estas pistas.</p>
        </div>
      </div>
      <ul className="library-discovery-list">
        {sugerencias.map(({ libro, motivo }) => (
          <li key={libro.id}>
            <Link href={`/biblioteca/${libro.id}`} className="library-discovery-link">
              <span className="font-display text-lg text-cloth">{libro.titulo}</span>
              <span className="text-sm text-ink/75">{motivo}</span>
              <span className="editorial-link text-sm">Volver a este libro</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

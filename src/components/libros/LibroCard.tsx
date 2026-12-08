'use client'

import { useState } from 'react'
import { safeCover } from '@/lib/covers'
import Link from 'next/link'
import { Magnet, Search, Snowflake, Sparkles } from 'lucide-react'
import type { Libro } from '@/lib/types'

const ESTADO_LABEL: Record<Libro['estado'], string> = {
  Leído: 'Leído',
  Leyendo: 'En curso',
  Pendiente: 'Pendiente',
  Abandonado: 'Abandonado'
}

export default function LibroCard({ libro }: { libro: Libro }) {
  const portada = safeCover(libro.portada_url)
  const [portadaFallida, setPortadaFallida] = useState<string | null>(null)

  return (
    <Link
      href={`/biblioteca/${libro.id}`}
      data-state={libro.estado}
      className="book-tile group flex h-full min-w-0 flex-col"
    >
      <div className="book-tile-topline" aria-hidden="true"><span>Del cuaderno</span><span>✦</span></div>
      <div className="book-tile-cover relative aspect-[2/3] overflow-hidden rounded-l-sm rounded-r-md bg-cloth shadow-sm ring-1 ring-ink/15 motion-safe:transition-[transform,box-shadow] motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 group-hover:shadow-lg">
        {portada && portada !== portadaFallida ? (
          <img
            src={portada}
            referrerPolicy="no-referrer"
            loading="lazy"
            alt=""
            onError={() => setPortadaFallida(portada)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-paper">
            <span className="h-px w-8 bg-gilt" aria-hidden="true" />
            <span className="line-clamp-4 font-display text-base leading-snug sm:text-xl">
              {libro.titulo}
            </span>
            <span className="h-px w-8 bg-gilt" aria-hidden="true" />
          </div>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-px h-px bg-white/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-px h-px bg-gilt/55"
        />
      </div>

      <div className="book-tile-caption mt-3 flex flex-1 flex-col pb-3">
        <p className="line-clamp-2 min-h-[2.75em] font-display text-lg leading-snug group-hover:text-cloth group-hover:underline">
          {libro.titulo}
        </p>
        <p className="mt-1 min-h-4 truncate text-xs text-ink/75">
          {libro.autores?.join(', ')}
        </p>
        {libro.estanteria_personal && <p className="book-shelf-label mt-2 truncate">{libro.estanteria_personal}</p>}
        <div className="book-tile-footer mt-auto flex flex-wrap items-center justify-between gap-x-2 pt-3 text-xs text-ink/75">
          <span className="book-status font-medium text-cloth">
            {libro.estado === 'Pendiente' && <Search aria-hidden="true" />}
            {libro.estado === 'Leído' && <Snowflake aria-hidden="true" />}
            {libro.estado === 'Abandonado' && <Magnet aria-hidden="true" />}
            {ESTADO_LABEL[libro.estado]}
          </span>
          {libro.puntuacion != null && (
            <span className={libro.puntuacion >= 8 ? 'book-rating book-rating-high' : 'book-rating'} aria-label={`Puntuación: ${libro.puntuacion} de 10`}>
              {libro.puntuacion >= 8 && <Sparkles aria-hidden="true" />}
              {libro.puntuacion.toLocaleString('es-CO', {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1
              })}{' '}
              / 10
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

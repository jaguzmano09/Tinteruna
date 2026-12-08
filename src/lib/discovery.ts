import type { Libro } from './types'

export interface ReadingSuggestion {
  libro: Libro
  motivo: string
}

export type RecorridoBiblioteca = 'recuerdos' | 'por_empezar' | 'segunda_oportunidad'

export function perteneceARecorrido(libro: Libro, recorrido: RecorridoBiblioteca): boolean {
  if (recorrido === 'por_empezar') return libro.estado === 'Pendiente' && !!libro.estanteria_personal?.trim()
  if (recorrido === 'segunda_oportunidad') return libro.estado === 'Abandonado'
  return libro.estado === 'Leído' && !!(
    libro.resumen_analisis?.trim() || libro.escena_memorable?.trim() || libro.citas_destacadas?.trim()
  )
}

export function sugerirPendientes(libros: Libro[], limite = 3): ReadingSuggestion[] {
  const favoritos = libros.filter(libro => libro.estado === 'Leído' && (libro.puntuacion ?? -1) >= 7)
  const autores = new Set(favoritos.flatMap(libro => libro.autores ?? []).map(autor => autor.trim().toLocaleLowerCase('es')).filter(Boolean))
  const estanterias = new Set(favoritos.map(libro => libro.estanteria_personal?.trim().toLocaleLowerCase('es')).filter(Boolean))
  return libros
    .filter(libro => libro.estado === 'Pendiente')
    .map(libro => {
      const autor = libro.autores?.find(nombre => autores.has(nombre.trim().toLocaleLowerCase('es')))
      const estanteria = libro.estanteria_personal?.trim()
      const mismaEstanteria = estanteria && estanterias.has(estanteria.toLocaleLowerCase('es'))
      return {
        libro,
        peso: autor ? 2 : mismaEstanteria ? 1 : 0,
        motivo: autor ? `Ya disfrutaste otro libro de ${autor}.` : mismaEstanteria ? `Está en «${estanteria}», una estantería de tus lecturas favoritas.` : 'Lo guardaste para leer después.'
      }
    })
    .sort((a, b) => b.peso - a.peso || a.libro.created_at.localeCompare(b.libro.created_at) || a.libro.id.localeCompare(b.libro.id))
    .slice(0, limite)
    .map(({ libro, motivo }) => ({ libro, motivo }))
}

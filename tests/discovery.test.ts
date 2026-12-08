import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sugerirPendientes, perteneceARecorrido } from '../src/lib/discovery.ts'
import type { Libro } from '../src/lib/types.ts'

function libro(id: string, cambios: Partial<Libro>): Libro {
  return {
    id, user_id: 'owner', google_books_id: null, titulo: id, autores: null,
    editorial: null, fecha_publicacion: null, paginas: null, paginas_leidas: null,
    portada_url: null, isbn: null, estado: 'Pendiente', puntuacion: null,
    resumen_analisis: null, escena_memorable: null, estanteria_personal: null,
    personaje_favorito: null, citas_destacadas: null, anio_lectura: null,
    mes_lectura: null, formato: null, procedencia: null,
    created_at: '2026-01-01', updated_at: '2026-01-01', ...cambios
  }
}

test('pending suggestions explain private author and shelf matches without recommending completed books', () => {
  const libros = [
    libro('favorite', { estado: 'Leído', puntuacion: 9, autores: ['Ana Ríos'], estanteria_personal: 'Voces' }),
    libro('low', { estado: 'Leído', puntuacion: 2, autores: ['Otro autor'] }),
    libro('fallback', { created_at: '2025-01-01' }),
    libro('shelf', { estanteria_personal: 'voces' }),
    libro('author', { autores: ['ana ríos'] }),
    libro('reading', { estado: 'Leyendo', autores: ['Ana Ríos'] })
  ]
  const sugerencias = sugerirPendientes(libros)
  assert.deepEqual(sugerencias.map(s => s.libro.id), ['author', 'shelf', 'fallback'])
  assert.match(sugerencias[0].motivo, /Ana Ríos/i)
  assert.match(sugerencias[1].motivo, /Voces/i)
  assert.match(sugerencias[2].motivo, /guardaste/i)
})

test('editorial paths use actual book state and private memories', () => {
  assert.equal(perteneceARecorrido(libro('a', { estado: 'Leído', resumen_analisis: '  Una impresión  ' }), 'recuerdos'), true)
  assert.equal(perteneceARecorrido(libro('b', { estado: 'Leído', resumen_analisis: '  ' }), 'recuerdos'), false)
  assert.equal(perteneceARecorrido(libro('c', { estanteria_personal: 'Viajes' }), 'por_empezar'), true)
  assert.equal(perteneceARecorrido(libro('d', { estado: 'Abandonado' }), 'segunda_oportunidad'), true)
  assert.equal(perteneceARecorrido(libro('e', { estado: 'Leyendo' }), 'segunda_oportunidad'), false)
})

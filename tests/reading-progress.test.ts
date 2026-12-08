import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

const bookId = '00000000-0000-4000-8000-000000000001'
const ownerId = '00000000-0000-4000-8000-000000000002'
let book: { estado: string; paginas: number; paginas_leidas: number | null } = { estado: 'Leyendo', paginas: 250, paginas_leidas: null }
const updates: Record<string, unknown>[] = []
const filters: Array<[string, unknown]> = []
const client = {
  from(table: string) {
    assert.equal(table, 'libros')
    let payload: Record<string, unknown> | null = null
    const query = {
      select: () => query,
      update(value: Record<string, unknown>) { payload = value; return query },
      eq(key: string, value: unknown) { filters.push([key, value]); return query },
      async maybeSingle() {
        if (payload) {
          updates.push(payload)
          return { data: { paginas_leidas: payload.paginas_leidas }, error: null }
        }
        return { data: book, error: null }
      }
    }
    return query
  }
}
Object.defineProperty(globalThis, '__readingProgressTest', {
  configurable: true,
  value: {
    requireUser: async () => ({ supabase: client, user: { id: ownerId } }),
    revalidatePath: () => undefined
  }
})
const source = (path: string) => new URL(`../src/${path}`, import.meta.url).href
const librosUrl = source('lib/libros.ts')
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL === librosUrl) {
      if (specifier === './validation') return { url: source('lib/validation.ts'), shortCircuit: true }
      const name = specifier === './session' ? 'requireUser' : specifier === 'next/cache' ? 'revalidatePath' : null
      if (name) return {
        url: `data:text/javascript,${encodeURIComponent(`export function ${name}(...args) { return globalThis.__readingProgressTest.${name}(...args) }`)}`,
        shortCircuit: true
      }
    }
    return nextResolve(specifier, context)
  }
})
const { guardarAvanceLibro, guardarTotalPaginasLibro } = (await import(librosUrl)) as typeof import('../src/lib/libros.ts')
hooks.deregister()
after(() => Reflect.deleteProperty(globalThis, '__readingProgressTest'))

test('page marker updates only the owned in-progress book and permits clearing', async () => {
  updates.length = 0
  filters.length = 0
  assert.equal(await guardarAvanceLibro(bookId, 125), 125)
  assert.equal(await guardarAvanceLibro(bookId, null), null)
  assert.deepEqual(updates, [{ paginas_leidas: 125 }, { paginas_leidas: null }])
  assert.ok(filters.some(([key, value]) => key === 'user_id' && value === ownerId))
  assert.ok(filters.some(([key, value]) => key === 'estado' && value === 'Leyendo'))
})

test('page marker rejects completed books and out-of-range input before update', async () => {
  updates.length = 0
  await assert.rejects(guardarAvanceLibro(bookId, 251))
  await assert.rejects(guardarAvanceLibro(bookId, -1))
  await assert.rejects(guardarAvanceLibro(bookId, '100'))
  book = { estado: 'Leído', paginas: 250, paginas_leidas: null }
  await assert.rejects(guardarAvanceLibro(bookId, 100))
  assert.equal(updates.length, 0)
})

test('zero page count is unknown and can be corrected with an inline marker', async () => {
  updates.length = 0
  book = { estado: 'Leyendo', paginas: 0, paginas_leidas: null }
  assert.equal(await guardarAvanceLibro(bookId, 35), 35)
  assert.deepEqual(updates.pop(), { paginas_leidas: 35, paginas: null })
  assert.equal(await guardarAvanceLibro(bookId, 35, 120), 35)
  assert.deepEqual(updates.pop(), { paginas_leidas: 35, paginas: 120 })
  await assert.rejects(guardarAvanceLibro(bookId, 121, 120))
  book = { estado: 'Leyendo', paginas: 250, paginas_leidas: null }
})

test('total pages remain editable for completed books without changing the page marker', async () => {
  updates.length = 0
  book = { estado: 'Leído', paginas: 250, paginas_leidas: 150 }
  assert.equal(await guardarTotalPaginasLibro(bookId, 300), 300)
  assert.deepEqual(updates.pop(), { paginas: 300 })
  await assert.rejects(guardarTotalPaginasLibro(bookId, 100))
  assert.equal(await guardarTotalPaginasLibro(bookId, null), null)
  assert.deepEqual(updates.pop(), { paginas: null })
  book = { estado: 'Leyendo', paginas: 250, paginas_leidas: null }
})

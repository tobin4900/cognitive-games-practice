import { describe, expect, it, vi } from 'vitest'
import { countVisitor, visibleCount } from './visitors.js'

const memory = () => {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}
const reply = (value, ok = true) => vi.fn(async () => ({ ok, json: async () => ({ value }) }))

describe('visitor count', () => {
  it('adds a browser once and only reads after that', async () => {
    const storage = memory()
    const fetch = reply(8)
    expect(await countVisitor({ fetch, storage })).toBe(8)
    expect(await countVisitor({ fetch, storage })).toBe(8)
    expect(fetch.mock.calls.map(([url]) => url.split('/')[3])).toEqual(['hit', 'get'])
  })

  it('tries to add again after a failure', async () => {
    const storage = memory()
    expect(await countVisitor({ fetch: reply(0, false), storage })).toBeNull()
    expect(await countVisitor({ fetch: vi.fn(async () => { throw new Error('offline') }), storage })).toBeNull()
    expect(storage.getItem('mindreps:counted')).toBeNull()
  })

  it('shows the number only when it is greater than 5', () => {
    expect([null, 0, 5, 6, 120].map(visibleCount)).toEqual([null, null, null, 6, 120])
  })
})

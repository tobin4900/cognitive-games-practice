import { describe, expect, it, vi } from 'vitest'
import { WINDOW_MS, countHere, countVisitor, visibleCount } from './visitors.js'

const memory = () => {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}

const service = () => {
  const totals = new Map()
  return vi.fn(async (url) => {
    const [action, , key] = new URL(url).pathname.slice(1).split('/')
    if (action === 'hit') totals.set(key, (totals.get(key) ?? 0) + 1)
    return { ok: totals.has(key), json: async () => ({ value: totals.get(key) }) }
  })
}

describe('visitor count', () => {
  it('counts different browsers once each, however often they return', async () => {
    const fetch = service()
    const browsers = Array.from({ length: 6 }, memory)
    for (const storage of browsers) await countVisitor({ fetch, storage })
    expect(await countVisitor({ fetch, storage: browsers[0] })).toBe(6)
  })

  it('tries to add again after a failure', async () => {
    const storage = memory()
    const offline = vi.fn(async () => { throw new Error('offline') })
    expect(await countVisitor({ fetch: offline, storage })).toBeNull()
    expect(storage.getItem('mindreps:counted')).toBeNull()
  })

  it('counts who is here in five-minute windows', async () => {
    const fetch = service()
    const browsers = Array.from({ length: 5 }, memory)
    for (const storage of browsers) await countHere({ fetch, storage }, 0)
    expect(await countHere({ fetch, storage: browsers[0] }, 1000)).toBe(5)
    expect(await countHere({ fetch, storage: browsers[0] }, WINDOW_MS)).toBe(5)
    expect(await countHere({ fetch, storage: browsers[0] }, WINDOW_MS * 3)).toBe(1)
  })

  it('shows a number only from 5 upwards', () => {
    expect([null, 0, 4, 5, 120].map(visibleCount)).toEqual([null, null, null, 5, 120])
  })
})

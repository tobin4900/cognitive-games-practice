const API = 'https://abacus.jasoncameron.dev'
const SPACE = 'mindreps-games'
const COUNTED = 'mindreps:counted'
const CHECKED_IN = 'mindreps:window'
export const SHOW_FROM = 5
export const WINDOW_MS = 5 * 60 * 1000

async function read(fetch, action, key) {
  try {
    const response = await fetch(`${API}/${action}/${SPACE}/${key}`)
    if (!response.ok) return null
    const { value } = await response.json()
    return Number.isInteger(value) ? value : null
  } catch {
    return null
  }
}

async function addOnce({ fetch, storage }, key, flag, stamp) {
  const done = storage.getItem(flag) === stamp
  const value = await read(fetch, done ? 'get' : 'hit', key)
  if (value !== null) storage.setItem(flag, stamp)
  return value
}

export const countVisitor = (tools) => addOnce(tools, 'visitors', COUNTED, '1')

export async function countHere(tools, now) {
  const window = Math.floor(now / WINDOW_MS)
  const [current, previous] = await Promise.all([
    addOnce(tools, `here-${window}`, CHECKED_IN, String(window)),
    read(tools.fetch, 'get', `here-${window - 1}`),
  ])
  return current === null && previous === null ? null : Math.max(current ?? 0, previous ?? 0)
}

export const visibleCount = (value) => (value >= SHOW_FROM ? value : null)

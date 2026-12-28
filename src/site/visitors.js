const API = 'https://abacus.jasoncameron.dev'
const COUNTER = 'mindreps-games/visitors'
const FLAG = 'mindreps:counted'
export const SHOW_ABOVE = 5

export async function countVisitor({ fetch, storage }) {
  try {
    const counted = storage.getItem(FLAG) === '1'
    const response = await fetch(`${API}/${counted ? 'get' : 'hit'}/${COUNTER}`)
    if (!response.ok) return null
    const { value } = await response.json()
    if (!Number.isInteger(value)) return null
    storage.setItem(FLAG, '1')
    return value
  } catch {
    return null
  }
}

export const visibleCount = (value) => (value > SHOW_ABOVE ? value : null)

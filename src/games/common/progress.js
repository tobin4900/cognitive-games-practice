const STREAK_KEY = 'mindreps:streak'

export function starsFor({ correct, accuracy }) {
  if (correct >= 5 && accuracy >= 90) return 3
  if (correct >= 3 && accuracy >= 70) return 2
  return correct >= 1 && accuracy >= 50 ? 1 : 0
}

export function runLength(records) {
  let count = 0
  for (let i = records.length - 1; i >= 0 && records[i].correct; i -= 1) count += 1
  return count
}

export const dayKey = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')

const previousDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1)

function read(store) {
  try {
    const value = JSON.parse(store.getItem(STREAK_KEY))
    return value && Number.isInteger(value.count) ? value : null
  } catch {
    return null
  }
}

export function getStreak(today = new Date(), store = globalThis.localStorage) {
  const saved = read(store)
  if (!saved) return 0
  return saved.day === dayKey(today) || saved.day === dayKey(previousDay(today)) ? saved.count : 0
}

export function recordDay(today = new Date(), store = globalThis.localStorage) {
  const saved = read(store)
  if (saved?.day === dayKey(today)) return saved.count
  const count = getStreak(today, store) + 1
  try {
    store.setItem(STREAK_KEY, JSON.stringify({ day: dayKey(today), count }))
  } catch {
    return 0
  }
  return count
}

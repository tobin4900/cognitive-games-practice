const keyFor = (slug, levelId) => `mindreps:best:${slug}:${levelId}`

export function getBest(slug, levelId, store = globalThis.localStorage) {
  try {
    const value = Number(store.getItem(keyFor(slug, levelId)))
    return Number.isFinite(value) && value > 0 ? value : 0
  } catch {
    return 0
  }
}

export function saveBest(slug, levelId, score, store = globalThis.localStorage) {
  if (score <= getBest(slug, levelId, store)) return false
  try {
    store.setItem(keyFor(slug, levelId), String(score))
    return true
  } catch {
    return false
  }
}

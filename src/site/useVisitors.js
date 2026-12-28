import { useEffect, useSyncExternalStore } from 'react'
import { SITE_URL } from './seo.js'
import { countHere, countVisitor, visibleCount } from './visitors.js'

const EMPTY = { total: null, here: null }
const listeners = new Set()
let counts = EMPTY
let busy = false

async function refresh() {
  if (busy || document.visibilityState !== 'visible') return
  busy = true
  const tools = { fetch: window.fetch.bind(window), storage: window.localStorage }
  try {
    const [total, here] = await Promise.all([countVisitor(tools), countHere(tools, Date.now())])
    counts = { total: visibleCount(total), here: visibleCount(here) }
    listeners.forEach((listener) => listener())
  } finally {
    busy = false
  }
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useCheckIn() {
  useEffect(() => {
    if (navigator.webdriver || window.location.hostname !== new URL(SITE_URL).hostname) return undefined
    refresh()
    const timer = setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
}

export default function useVisitors() {
  return useSyncExternalStore(subscribe, () => counts, () => EMPTY)
}

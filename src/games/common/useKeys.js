import { useEffect } from 'react'

export function useKeys(enabled, handler) {
  useEffect(() => {
    if (!enabled) return undefined
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      if (handler(event)) event.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
}

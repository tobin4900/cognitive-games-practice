import { useEffect, useState } from 'react'
import { SITE_URL } from './seo.js'
import { countVisitor, visibleCount } from './visitors.js'

let request

export default function useVisitors() {
  const [count, setCount] = useState(null)
  useEffect(() => {
    if (navigator.webdriver || window.location.hostname !== new URL(SITE_URL).hostname) return undefined
    let active = true
    request ??= countVisitor({ fetch: window.fetch.bind(window), storage: window.localStorage })
    request.then((value) => active && setCount(visibleCount(value)))
    return () => {
      active = false
    }
  }, [])
  return count
}

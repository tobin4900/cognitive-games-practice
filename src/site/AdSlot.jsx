import { useEffect, useRef } from 'react'
import { ADSENSE_CLIENT, ADSENSE_RAIL_SLOT, ADSENSE_SLOT } from './ads.js'

export default function AdSlot({ rail = false }) {
  const unit = useRef(null)
  const slot = rail ? ADSENSE_RAIL_SLOT : ADSENSE_SLOT
  const live = Boolean(ADSENSE_CLIENT && slot)

  useEffect(() => {
    if (!live || !unit.current || unit.current.dataset.requested) return
    unit.current.dataset.requested = 'true'
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      delete unit.current.dataset.requested
    }
  }, [live])

  if (!live) {
    return (
      <aside className="ad-slot" aria-label="Advertisement">
        Advertisement
      </aside>
    )
  }

  return (
    <aside className="ad-unit" aria-label="Advertisement">
      <span>Advertisement</span>
      <ins
        ref={unit}
        className="adsbygoogle"
        style={rail ? { display: 'inline-block', width: 160, height: 600 } : { display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={rail ? undefined : 'auto'}
        data-full-width-responsive={rail ? undefined : 'true'}
      />
    </aside>
  )
}

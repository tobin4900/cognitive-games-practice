import { useEffect, useState } from 'react'
import AdSlot from './AdSlot.jsx'

const ROOM_FOR_RAIL = '(min-width: 1240px) and (min-height: 630px)'

export default function SideAd() {
  const [show, setShow] = useState(() => typeof window !== 'undefined' && window.matchMedia(ROOM_FOR_RAIL).matches)

  useEffect(() => {
    const query = window.matchMedia(ROOM_FOR_RAIL)
    const update = () => setShow(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  if (!show) return null
  return (
    <div className="side-ad">
      <AdSlot rail />
    </div>
  )
}

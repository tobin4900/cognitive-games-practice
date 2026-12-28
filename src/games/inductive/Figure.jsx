const SPOTS = {
  1: [[50, 50]],
  2: [[42, 50], [58, 50]],
  3: [[50, 42], [42, 57], [58, 57]],
  4: [[42, 42], [58, 42], [42, 58], [58, 58]],
  5: [[41, 41], [59, 41], [50, 50], [41, 59], [59, 59]],
  6: [[41, 42], [50, 42], [59, 42], [41, 58], [50, 58], [59, 58]],
}

const corners = (sides, radius) =>
  Array.from({ length: sides }, (_, i) => {
    const angle = (2 * Math.PI * i) / sides - Math.PI / 2 + (sides % 2 ? 0 : Math.PI / sides)
    return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`
  }).join(' ')

export default function Figure({ figure }) {
  const { sides, dots, shaded, big } = figure
  return (
    <svg className={`figure-card${shaded ? ' shaded' : ''}`} viewBox="0 0 100 100" role="img" aria-label={`${big ? 'large' : 'small'} ${shaded ? 'shaded' : 'unshaded'} ${sides}-sided shape with ${dots} dots`}>
      <polygon points={corners(sides, big ? 48 : 34)} />
      {SPOTS[dots].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" />)}
    </svg>
  )
}

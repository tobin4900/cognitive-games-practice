const tile = (x, y, fill = '#fff') => <rect key={`${x}-${y}`} x={x} y={y} width="17" height="17" rx="4" fill={fill} />

const ART = {
  'digit-challenge': (
    <>
      {tile(6, 14)}
      {tile(41, 14)}
      <path d="M32 17v11M26.5 22.5h11" />
      <path d="M22 44h20M22 52h20" />
      <path d="M13 19l2-1v9M46 19h7l-6 8h7" />
    </>
  ),
  'grid-challenge': (
    <>
      {[10, 26, 42].flatMap((x) => [10, 26, 42].map((y) => <circle key={`${x}${y}`} cx={x + 6} cy={y + 6} r="5.5" fill={(x === 42 && y === 10) || (x === 26 && y === 26) || (x === 10 && y === 42) ? '#201d3a' : '#fff'} />))}
    </>
  ),
  'switch-challenge': (
    <>
      <path d="M14 18h8c14 0 10 28 24 28h6M14 46h8c14 0 10-28 24-28h6" />
      <path d="M46 12l7 6-7 6M46 40l7 6-7 6" />
    </>
  ),
  'motion-challenge': (
    <>
      {tile(8, 8)}
      {tile(39, 39)}
      <rect x="39" y="8" width="17" height="27" rx="4" fill="#fff" />
      <circle cx="16" cy="47" r="9" fill="#201d3a" />
      <path d="M30 47h3M30 33l-8 8" />
    </>
  ),
  'geo-sudo': (
    <>
      <circle cx="19" cy="19" r="10" fill="#fff" />
      <path d="M45 8l11 20H34z" fill="#fff" />
      <rect x="10" y="37" width="18" height="18" rx="2" fill="#fff" />
      <path d="M40 41c1-6 12-6 11 1 0 4-5 4-5 8M46 56v1" />
    </>
  ),
  'inductive-challenge': (
    <>
      <path d="M17 8l11 19H6z" fill="#fff" />
      <path d="M47 8l11 10-11 10-11-10z" fill="#fff" />
      <path d="M32 36v4M32 40L18 50M32 40l14 10" />
      <circle cx="14" cy="53" r="5" fill="#201d3a" />
      <circle cx="50" cy="53" r="5" fill="#fff" />
    </>
  ),
}

export default function GameIcon({ slug }) {
  return (
    <svg className="game-icon" viewBox="0 0 64 64" aria-hidden="true">
      {ART[slug]}
    </svg>
  )
}

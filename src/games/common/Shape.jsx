const PATHS = {
  circle: <circle cx="20" cy="20" r="15" />,
  triangle: <polygon points="20,4 36,34 4,34" />,
  square: <rect x="6" y="6" width="28" height="28" rx="2" />,
  cross: <polygon points="14,4 26,4 26,14 36,14 36,26 26,26 26,36 14,36 14,26 4,26 4,14 14,14" />,
  star: <polygon points="20,2 25,14 38,15 28,24 31,37 20,30 9,37 12,24 2,15 15,14" />,
  diamond: <polygon points="20,2 35,20 20,38 5,20" />,
}

export default function Shape({ name }) {
  return (
    <svg className={`shape shape-${name}`} viewBox="0 0 40 40" role="img" aria-label={name}>
      {PATHS[name]}
    </svg>
  )
}

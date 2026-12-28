export default function Stars({ count }) {
  return (
    <div className="stars" role="img" aria-label={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 40 40" className={n <= count ? 'on' : ''} style={{ animationDelay: `${n * 0.18}s` }}>
          <polygon points="20,3 25,14 37,15 28,24 31,36 20,29.500 9,36 12,24 3,15 15,14" />
        </svg>
      ))}
    </div>
  )
}

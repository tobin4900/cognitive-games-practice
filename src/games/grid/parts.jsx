export function DotGrid({ size, active, labels, onPick, disabled }) {
  return (
    <div className="matrix dots" style={{ '--cols': size }}>
      {[...Array(size * size).keys()].map((index) => {
        const label = labels?.(index)
        const content = <span className={`dot${active === index || label ? ' on' : ''}`}>{label}</span>
        return onPick ? (
          <button type="button" key={index} className="cell" disabled={disabled} aria-label={`Row ${Math.floor(index / size) + 1}, column ${(index % size) + 1}${label ? `, pick ${label}` : ''}`} onClick={() => onPick(index)}>
            {content}
          </button>
        ) : (
          <div key={index} className="cell">{content}</div>
        )
      })}
    </div>
  )
}

export function Figure({ figure }) {
  return (
    <div className="matrix figure" style={{ '--cols': figure.columns }} role="img" aria-label="Pattern">
      {figure.cells.map((filled, index) => (
        <div key={index} className={`cell${filled ? ' filled' : ''}${index % figure.columns === figure.columns / 2 ? ' middle' : ''}`} />
      ))}
    </div>
  )
}

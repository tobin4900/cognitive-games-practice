import { OPERATOR_SYMBOLS } from './checker.js'

export default function Equation({ puzzle, digits, activeIndex, onSelect }) {
  return (
    <div className="equation">
      {[0, ...puzzle.operators.map((_, index) => index + 1)].map((index) => (
        <span className="equation-part" key={index}>
          {index > 0 && <span className="operator">{OPERATOR_SYMBOLS[puzzle.operators[index - 1]]}</span>}
          {onSelect ? (
            <button
              type="button"
              className={`blank${index === activeIndex ? ' active' : ''}`}
              aria-label={`Blank ${index + 1}, ${digits?.[index] ?? 'empty'}`}
              onClick={() => onSelect(index)}
            >
              {digits?.[index] ?? ''}
            </button>
          ) : (
            <span className="blank">{digits?.[index] ?? '?'}</span>
          )}
        </span>
      ))}
      <span className="equation-part">
        <span className="operator">=</span>
        <span className="target">{puzzle.target}</span>
      </span>
    </div>
  )
}

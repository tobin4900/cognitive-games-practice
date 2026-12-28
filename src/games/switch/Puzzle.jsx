import Shape from '../common/Shape.jsx'

const Row = ({ items, label }) => (
  <div className="symbol-row" data-count={items.length} aria-label={label}>
    {items.map((name) => <Shape key={name} name={name} />)}
  </div>
)

export default function Puzzle({ puzzle, reveal }) {
  return (
    <div className="machine">
      <Row items={puzzle.input} label="Input" />
      {puzzle.switches.map((code, i) => (
        <div className="machine-step" key={i}>
          <span aria-hidden="true">↓</span>
          <span className={`switch-code${code ? '' : ' unknown'}`}>{code ?? reveal ?? '?'}</span>
        </div>
      ))}
      <span aria-hidden="true">↓</span>
      <Row items={puzzle.output} label="Output" />
    </div>
  )
}

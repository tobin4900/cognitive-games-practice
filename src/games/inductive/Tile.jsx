import Shape from '../common/Shape.jsx'
import { SYMBOLS } from './logic.js'

export default function Tile({ grid }) {
  return (
    <span className="tile" role="img" aria-label={grid.map((value) => SYMBOLS[value]).join(', ')}>
      {grid.map((value, i) => (
        <span className="tile-cell" key={i} aria-hidden="true">
          <Shape name={SYMBOLS[value]} />
        </span>
      ))}
    </span>
  )
}

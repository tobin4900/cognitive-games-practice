import Shape from '../common/Shape.jsx'
import { SHAPES } from './logic.js'

export default function Grid({ puzzle, reveal }) {
  return (
    <div className="matrix sudo" style={{ '--cols': puzzle.size }}>
      {puzzle.cells.map((value, index) => {
        const marked = index === puzzle.target
        const shown = marked ? reveal : value
        return (
          <div key={index} className={`cell${marked ? ' marked' : ''}`}>
            {shown !== null && shown !== undefined ? <Shape name={SHAPES[shown]} /> : marked ? '?' : ''}
          </div>
        )
      })}
    </div>
  )
}

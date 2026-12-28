import { useState } from 'react'
import { useKeys } from '../common/useKeys.js'
import Tile from './Tile.jsx'
import { check, explain, generate } from './logic.js'

const Examples = ({ grids }) => (
  <div className="induct-examples">
    <p className="prompt">These two grids follow a rule.</p>
    <div className="induct-pair">
      {grids.map((grid, i) => <Tile key={i} grid={grid} />)}
    </div>
  </div>
)

function Choices({ puzzle, picked, disabled, onPick }) {
  const mark = (index) => {
    if (disabled && puzzle.solution.includes(index)) return ' right'
    if (!picked.includes(index)) return ''
    return disabled ? ' wrong' : ' picked'
  }

  return (
    <div className="induct-choices">
      <p className="prompt">Which two follow the same rule?</p>
      <div className="induct-options">
        {puzzle.options.map((grid, index) => (
          <button type="button" key={index} className={`induct-option${mark(index)}`} aria-label={`Grid ${index + 1}`} aria-pressed={picked.includes(index)} disabled={disabled} onClick={() => onPick(index)}>
            <Tile grid={grid} />
          </button>
        ))}
      </div>
    </div>
  )
}

function Board({ puzzle, disabled, onSubmit }) {
  const [picked, setPicked] = useState([])

  const pick = (index) => {
    if (picked.includes(index)) return setPicked(picked.filter((item) => item !== index))
    if (picked.length === 2) return undefined
    const next = [...picked, index]
    setPicked(next)
    if (next.length === 2) onSubmit(next)
    return undefined
  }

  useKeys(!disabled, (event) => {
    if (!['1', '2', '3', '4'].includes(event.key)) return false
    pick(Number(event.key) - 1)
    return true
  })

  return (
    <div className="board induct">
      <Examples grids={puzzle.examples} />
      <Choices puzzle={puzzle} picked={picked} disabled={disabled} onPick={pick} />
      {!disabled && <div className="actions"><button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button></div>}
    </div>
  )
}

function Review({ puzzle, answer }) {
  return (
    <div className="review-body induct">
      <Examples grids={puzzle.examples} />
      <Choices puzzle={puzzle} picked={answer ?? []} disabled />
      <p className="review-label">
        {answer === null ? 'Skipped. ' : `You chose grids ${answer.map((i) => i + 1).sort().join(' and ')}. `}
        Grids {puzzle.solution.map((i) => i + 1).join(' and ')} are correct: {explain(puzzle)}.
      </p>
    </div>
  )
}

const example = {
  examples: [[0, 1, 0, 2, 3, 1, 0, 2, 0], [2, 3, 2, 1, 0, 0, 2, 1, 2]],
  options: [[1, 0, 1, 3, 2, 0, 1, 2, 1], [1, 0, 2, 3, 2, 0, 1, 2, 3], [3, 3, 0, 1, 2, 1, 2, 0, 1], [3, 2, 3, 0, 1, 2, 3, 0, 3]],
  ruleId: 'corners',
  solution: [0, 3],
}

function HowTo() {
  return (
    <>
      <ul>
        <li>The two grids on the left (or top) share a hidden rule.</li>
        <li>Pick the two grids, out of four, that follow the same rule.</li>
        <li>The rule is about where shapes sit or how many there are, not which shape it is.</li>
        <li>Your answer is sent when you pick the second grid. Tap a picked grid again to undo it first.</li>
        <li>On a keyboard: 1, 2, 3 or 4 picks a grid.</li>
      </ul>
      <h3>Example</h3>
      <div className="example induct">
        <Examples grids={example.examples} />
        <Choices puzzle={example} picked={[]} disabled />
        <p>In both starting grids all four corners match. Only grids 1 and 4, marked in green, do the same.</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: one row, column, diagonal or the corners</li>
        <li>Medium: matching rows, opposite cells and the centre</li>
        <li>Hard: rules that involve the whole grid</li>
      </ul>
    </>
  )
}

export default { slug: 'inductive-challenge', name: 'Inductive Challenge', generate, check, variety: (puzzle) => [puzzle.solution.join(), puzzle.ruleId], Board, HowTo, Review }

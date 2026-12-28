import { useState } from 'react'
import Shape from '../common/Shape.jsx'
import { useKeys } from '../common/useKeys.js'
import Grid from './Grid.jsx'
import { SHAPES, check, generate } from './logic.js'

function Board({ puzzle, disabled, onSubmit }) {
  const [picked, setPicked] = useState(null)
  const values = [...Array(puzzle.size).keys()]

  const choose = (value) => {
    setPicked(value)
    onSubmit(value)
  }

  useKeys(!disabled, (event) => {
    const value = Number(event.key) - 1
    if (!values.includes(value)) return false
    choose(value)
    return true
  })

  const mark = (value) => {
    if (!disabled) return ''
    if (value === puzzle.solution) return ' right'
    return value === picked ? ' wrong' : ''
  }

  return (
    <div className="board">
      <Grid puzzle={puzzle} />
      <p className="prompt">Which shape belongs in the “?” cell?</p>
      <div className="options">
        {values.map((value) => (
          <button type="button" key={value} className={`option${mark(value)}`} disabled={disabled} onClick={() => choose(value)}>
            <Shape name={SHAPES[value]} />
          </button>
        ))}
      </div>
      {!disabled && <div className="actions"><button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button></div>}
    </div>
  )
}

function Review({ puzzle, answer }) {
  return (
    <div className="review-body">
      <Grid puzzle={puzzle} reveal={puzzle.solution} />
      <p className="review-label">{answer === null ? 'Skipped.' : `You chose ${SHAPES[answer]}.`} Correct shape: {SHAPES[puzzle.solution]}.</p>
    </div>
  )
}

const example = { size: 4, target: 3, cells: [0, 1, 2, null, null, null, null, null, null, null, null, null, null, null, null, null] }

function HowTo() {
  return (
    <>
      <ul>
        <li>No shape may appear twice in any row or column.</li>
        <li>Find the one shape that can go in the cell marked “?”. You do not need to fill the other empty cells.</li>
        <li>Tapping a shape answers straight away. On a keyboard, press 1 to 5 in the order the shapes are shown.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <Grid puzzle={example} />
        <p>The top row already has a circle, triangle and square, so the “?” must be a cross.</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: 4×4, the marked row and column give the answer</li>
        <li>Medium: 4×4, you have to work out other cells first</li>
        <li>Hard: 5×5 with few clues</li>
      </ul>
    </>
  )
}

export default { slug: 'geo-sudo', name: 'Deductive Challenge', generate, check, variety: (puzzle) => [puzzle.solution], Board, HowTo, Review }

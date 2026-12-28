import { useState } from 'react'
import { useKeys } from '../common/useKeys.js'
import Puzzle from './Puzzle.jsx'
import { check, generate } from './logic.js'

function Board({ puzzle, disabled, onSubmit }) {
  const [picked, setPicked] = useState(null)

  const choose = (index) => {
    setPicked(index)
    onSubmit(index)
  }

  useKeys(!disabled, (event) => {
    if (!['1', '2', '3'].includes(event.key)) return false
    choose(Number(event.key) - 1)
    return true
  })

  const mark = (index) => {
    if (!disabled) return ''
    if (index === puzzle.solution) return ' right'
    return index === picked ? ' wrong' : ''
  }

  return (
    <div className="board">
      <Puzzle puzzle={puzzle} />
      <p className="prompt">Which code goes in the “?” switch?</p>
      <div className="options">
        {puzzle.options.map((code, index) => (
          <button type="button" key={code} className={`option code${mark(index)}`} disabled={disabled} onClick={() => choose(index)}>
            {code}
          </button>
        ))}
      </div>
      {!disabled && <div className="actions"><button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button></div>}
    </div>
  )
}

function Review({ puzzle, answer, correct }) {
  return (
    <div className="review-body">
      <Puzzle puzzle={puzzle} reveal={puzzle.options[puzzle.solution]} />
      <p className="review-label">
        {answer === null ? 'Skipped.' : `You chose ${puzzle.options[answer]}.`}
        {!correct && ` Correct code: ${puzzle.options[puzzle.solution]}.`}
      </p>
    </div>
  )
}

function HowTo() {
  const example = { input: ['circle', 'triangle', 'square', 'cross'], output: ['square', 'circle', 'cross', 'triangle'], switches: [null] }
  return (
    <>
      <ul>
        <li>A row of 4, 5 or 6 symbols goes into a switch and comes out in a new order.</li>
        <li>Each digit of the code says which input position fills that output position.</li>
        <li>Pick the code that turns the top row into the bottom row. Tapping a code answers straight away.</li>
        <li>On Hard there are two switches. One code is shown; find the other. The output of the first switch is the input of the second.</li>
        <li>On a keyboard: 1, 2 or 3 chooses an option.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <Puzzle puzzle={example} reveal="3142" />
        <p>With 3142, the output takes input position 3 (square), then 1 (circle), then 4 (cross), then 2 (triangle).</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: 4 shapes, one switch, options that differ a lot</li>
        <li>Medium: 5 shapes, one switch, similar options</li>
        <li>Hard: 6 shapes, two switches in a chain</li>
      </ul>
    </>
  )
}

export default { slug: 'switch-challenge', name: 'Switch Challenge', generate, check, variety: (puzzle) => [puzzle.solution], Board, HowTo, Review }

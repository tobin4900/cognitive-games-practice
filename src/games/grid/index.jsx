import { useEffect, useState } from 'react'
import { useKeys } from '../common/useKeys.js'
import { DotGrid, Figure } from './parts.jsx'
import { check, generate, score } from './logic.js'

function Board({ puzzle, disabled, timed, onSubmit }) {
  const rounds = puzzle.dots.length
  const [step, setStep] = useState(0)
  const [symmetry, setSymmetry] = useState([])
  const [picks, setPicks] = useState([])
  const round = Math.floor(step / 2)
  const recalling = step >= rounds * 2
  const showingDot = !recalling && step % 2 === 0

  useEffect(() => {
    if (!timed || !showingDot) return undefined
    const timer = setTimeout(() => setStep(step + 1), puzzle.showMs)
    return () => clearTimeout(timer)
  }, [timed, showingDot, step, puzzle.showMs])

  const judge = (value) => {
    setSymmetry([...symmetry, value])
    setStep(step + 1)
  }

  useKeys(!disabled && !recalling && !showingDot, (event) => {
    const key = event.key.toLowerCase()
    if (key !== 'y' && key !== 'n') return false
    judge(key === 'y')
    return true
  })

  const pick = (index) => {
    if (!picks.includes(index) && picks.length < rounds) setPicks([...picks, index])
  }

  const order = (index) => (picks.includes(index) ? picks.indexOf(index) + 1 : null)

  return (
    <div className="board">
      {!disabled && showingDot && (
        <>
          <p className="prompt">Dot {round + 1} of {rounds}: remember its position</p>
          <DotGrid size={puzzle.size} active={puzzle.dots[round]} />
          {!timed && <div className="actions"><button type="button" className="button" autoFocus onClick={() => setStep(step + 1)}>Continue</button></div>}
        </>
      )}
      {!disabled && !recalling && !showingDot && (
        <>
          <p className="prompt">Is this pattern symmetrical, left to right?</p>
          <Figure figure={puzzle.figures[round]} />
          <div className="actions">
            <button type="button" className="button answer" onClick={() => judge(true)}>Yes</button>
            <button type="button" className="button answer" onClick={() => judge(false)}>No</button>
          </div>
        </>
      )}
      {recalling && (
        <>
          <p className="prompt">Tap the dot positions in the order you saw them</p>
          <DotGrid size={puzzle.size} labels={order} onPick={pick} disabled={disabled} />
          {!disabled && (
            <div className="actions">
              <button type="button" className="button ghost" data-action disabled={!picks.length} onClick={() => setPicks(picks.slice(0, -1))}>Undo</button>
              <button type="button" className="button" disabled={picks.length !== rounds} onClick={() => onSubmit({ symmetry, dots: picks })}>Submit</button>
            </div>
          )}
        </>
      )}
      {!disabled && <div className="actions"><button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button></div>}
    </div>
  )
}

function summary({ puzzle, answer }) {
  const result = score(puzzle, answer)
  return `Positions in the right order: ${result.dots} of ${result.rounds}. Symmetry answers right: ${result.symmetry} of ${result.rounds}.`
}

function Review({ puzzle, answer }) {
  const numbered = (list) => (index) => (list.includes(index) ? list.indexOf(index) + 1 : null)
  return (
    <div className="review-body">
      <p className="review-label">Correct order</p>
      <DotGrid size={puzzle.size} labels={numbered(puzzle.dots)} />
      {answer && (
        <>
          <p className="review-label">Your order</p>
          <DotGrid size={puzzle.size} labels={numbered(answer.dots)} />
        </>
      )}
      <ul className="plain">
        {puzzle.solution.symmetry.map((value, i) => (
          <li key={i}>
            Pattern {i + 1}: {value ? 'symmetrical' : 'not symmetrical'}
            {answer && ` (you said ${answer.symmetry[i] ? 'yes' : 'no'})`}
          </li>
        ))}
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <>
      <ul>
        <li>A dot appears in a grid. Remember where it is.</li>
        <li>Then a pattern appears. Say whether its left half mirrors its right half.</li>
        <li>This repeats 3 to 5 times. At the end, tap the dot positions in the order they appeared.</li>
        <li>A question counts as correct only if every position and every symmetry answer is right.</li>
        <li>In Test mode each dot disappears by itself. In Practice you tap Continue.</li>
        <li>On a keyboard: Y or N answers the symmetry question.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <p className="review-label">Remember this dot</p>
        <DotGrid size={4} active={6} />
        <p className="review-label">Symmetrical? Yes, the two halves mirror each other</p>
        <Figure figure={{ columns: 4, cells: [true, false, false, true, false, true, true, false, true, true, true, true] }} />
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: 4×4 dot grid, 3 dots</li>
        <li>Medium: 5×5 dot grid, 4 dots, wider patterns</li>
        <li>Hard: 6×6 dot grid, 5 dots, larger patterns</li>
      </ul>
    </>
  )
}

export default { slug: 'grid-challenge', name: 'Grid Challenge', generate, check, summary, Board, HowTo, Review }

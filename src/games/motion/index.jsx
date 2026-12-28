import { useState } from 'react'
import { useKeys } from '../common/useKeys.js'
import MotionGrid from './MotionGrid.jsx'
import { BALL, DIRECTIONS, applyMove, check, credit, generate, replay } from './logic.js'

const ARROWS = { up: '↑', left: '←', down: '↓', right: '→' }

function Board({ puzzle, disabled, onSubmit }) {
  const { cols, hole } = puzzle
  const [state, setState] = useState(() => ({ grid: puzzle.grid, moves: [], selected: puzzle.grid.indexOf(BALL) }))
  const { grid, moves, selected } = state

  const move = (from, dir) => {
    if (disabled || grid[hole] === BALL) return
    const next = applyMove(grid, cols, { from, dir })
    if (!next) {
      setState({ ...state, selected: from })
      return
    }
    const [dx, dy] = DIRECTIONS[dir]
    const made = [...moves, { from, dir }]
    setState({ grid: next, moves: made, selected: from + dx + dy * cols })
    if (next[hole] === BALL) onSubmit(made)
  }

  useKeys(!disabled, (event) => {
    if (!event.key.startsWith('Arrow')) return false
    move(selected, event.key.slice(5).toLowerCase())
    return true
  })

  return (
    <div className="board">
      <p className="prompt">Moves: {moves.length}</p>
      <MotionGrid grid={grid} cols={cols} hole={hole} selected={disabled ? -1 : selected} onSelect={disabled ? undefined : (index) => setState({ ...state, selected: index })} onSwipe={move} />
      {!disabled && (
        <>
          <div className="arrows">
            {Object.entries(ARROWS).map(([dir, arrow]) => (
              <button type="button" key={dir} className={dir} aria-label={`Move ${dir}`} disabled={!applyMove(grid, cols, { from: selected, dir })} onClick={() => move(selected, dir)}>
                {arrow}
              </button>
            ))}
          </div>
          <div className="actions">
            <button type="button" className="button ghost" data-action onClick={() => setState({ grid: puzzle.grid, moves: [], selected: puzzle.grid.indexOf(BALL) })}>Reset</button>
            <button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button>
          </div>
        </>
      )}
    </div>
  )
}

function summary({ puzzle, answer }) {
  const minimum = puzzle.solution.length
  return answer ? `Solved in ${answer.length} moves. Minimum: ${minimum}.` : `Skipped. Minimum: ${minimum} moves.`
}

function Review({ puzzle }) {
  const [step, setStep] = useState(0)
  const total = puzzle.solution.length
  const grid = replay(puzzle, puzzle.solution.slice(0, step))
  return (
    <div className="review-body">
      <p className="review-label">Shortest solution: step {step} of {total}</p>
      <MotionGrid grid={grid} cols={puzzle.cols} hole={puzzle.hole} selected={step < total ? puzzle.solution[step].from : -1} />
      {step < total && <p className="review-label">Next: move the highlighted piece {puzzle.solution[step].dir}</p>}
      <div className="actions">
        <button type="button" className="button ghost" data-action disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button type="button" className="button ghost" data-action disabled={step === total} onClick={() => setStep(step + 1)}>Forward</button>
      </div>
    </div>
  )
}

const example = { grid: 'ob..#...<>..', cols: 4, hole: 2 }

function HowTo() {
  return (
    <>
      <ul>
        <li>Get the red ball into the dark hole.</li>
        <li>Each move slides one piece by one cell into empty space. The ball and square blocks move any way. Bars move only along their length. Rocks never move.</li>
        <li>Blocks can pass over the hole.</li>
        <li>Swipe a piece, or tap it and use the arrow buttons. On a keyboard, Tab to a piece, press Enter, then use the arrow keys.</li>
        <li>Use as few moves as you can. Reset puts everything back and restarts the count.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <MotionGrid {...example} selected={1} />
        <p>Move the block down out of the way, then move the ball right twice: 3 moves.</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: 4×4 board, solved in 4 to 6 moves</li>
        <li>Medium: 4×5 board, 7 to 10 moves</li>
        <li>Hard: 5×5 board, 11 or more moves</li>
      </ul>
    </>
  )
}

const scoring = 'Solving a puzzle in the minimum number of moves earns full points. A longer route earns the same share as minimum ÷ your moves. Skipped puzzles earn nothing.'

export default { slug: 'motion-challenge', name: 'Motion Challenge', generate, check, credit, summary, scoring, Board, HowTo, Review }

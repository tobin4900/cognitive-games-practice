import { useState } from 'react'
import { useKeys } from '../common/useKeys.js'
import Figure from './Figure.jsx'
import { check, explain, generate } from './logic.js'

function Groups({ puzzle }) {
  return (
    <div className="groups">
      {['A', 'B'].map((name) => (
        <div className="group" key={name}>
          <h3>Group {name}</h3>
          <div className="group-figures">
            {puzzle[`group${name}`].map((figure, i) => <Figure key={i} figure={figure} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

function Board({ puzzle, disabled, onSubmit }) {
  const [picked, setPicked] = useState(null)

  const choose = (name) => {
    setPicked(name)
    onSubmit(name)
  }

  useKeys(!disabled, (event) => {
    const name = event.key.toUpperCase()
    if (name !== 'A' && name !== 'B') return false
    choose(name)
    return true
  })

  const mark = (name) => {
    if (!disabled) return ''
    if (name === puzzle.solution) return ' right'
    return name === picked ? ' wrong' : ''
  }

  return (
    <div className="board">
      <Groups puzzle={puzzle} />
      <p className="prompt">Where does this figure belong?</p>
      <div className="candidate"><Figure figure={puzzle.figure} /></div>
      <div className="options">
        {['A', 'B'].map((name) => (
          <button type="button" key={name} className={`option code${mark(name)}`} disabled={disabled} onClick={() => choose(name)}>
            Group {name}
          </button>
        ))}
      </div>
      {!disabled && <div className="actions"><button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>Skip</button></div>}
    </div>
  )
}

function Review({ puzzle, answer }) {
  const rules = explain(puzzle)
  return (
    <div className="review-body">
      <Groups puzzle={puzzle} />
      <div className="candidate"><Figure figure={puzzle.figure} /></div>
      <p className="review-label">{answer === null ? 'Skipped.' : `You chose group ${answer}.`} It belongs in group {puzzle.solution}.</p>
      <ul className="plain">
        <li>Group A: {rules.A}</li>
        <li>Group B: {rules.B}</li>
      </ul>
    </div>
  )
}

const figure = (sides, dots, shaded) => ({ sides, dots, shaded, big: true })
const example = {
  groupA: [figure(3, 2, true), figure(5, 1, true), figure(4, 5, true)],
  groupB: [figure(3, 4, false), figure(6, 1, false), figure(4, 2, false)],
}

function HowTo() {
  return (
    <>
      <ul>
        <li>The figures in Group A follow one rule. The figures in Group B follow a different one.</li>
        <li>Work out the rules, then put the new figure in the correct group.</li>
        <li>Figures differ in number of sides, number of dots, shading and size.</li>
        <li>Tapping a group answers straight away. On a keyboard, press A or B.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <Groups puzzle={example} />
        <p>Every figure in Group A is shaded and none in Group B is, so a new shaded figure belongs in Group A.</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: a single feature, such as shading</li>
        <li>Medium: counting and comparing sides and dots</li>
        <li>Hard: two features combined</li>
      </ul>
    </>
  )
}

export default { slug: 'inductive-challenge', name: 'Inductive Challenge', generate, check, Board, HowTo, Review }

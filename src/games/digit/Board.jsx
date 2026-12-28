import { useEffect, useState } from 'react'
import Equation from './Equation.jsx'
import { isComplete } from './checker.js'

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

export default function Board({ puzzle, disabled, onSubmit }) {
  const size = puzzle.operators.length + 1
  const [state, setState] = useState(() => ({ digits: Array(size).fill(null), active: 0 }))
  const { digits, active } = state

  const place = (value) =>
    setState((current) => {
      if (current.digits.includes(value)) return current
      const next = [...current.digits]
      next[current.active] = value
      const empty = [...next.keys()].map((offset) => (current.active + offset) % size).find((index) => next[index] === null)
      return { digits: next, active: empty ?? current.active }
    })

  const erase = () =>
    setState((current) => {
      const index = current.digits[current.active] === null ? Math.max(0, current.active - 1) : current.active
      const next = [...current.digits]
      next[index] = null
      return { digits: next, active: index }
    })

  const select = (index) => {
    if (disabled) return
    setState((current) => {
      const next = [...current.digits]
      if (current.active === index) next[index] = null
      return { digits: next, active: index }
    })
  }

  const move = (step) => setState((current) => ({ ...current, active: (current.active + step + size) % size }))

  useEffect(() => {
    if (disabled) return undefined
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (/^[1-9]$/.test(event.key)) place(Number(event.key))
      else if (event.key === 'Backspace' || event.key === 'Delete') erase()
      else if (event.key === 'ArrowLeft') move(-1)
      else if (event.key === 'ArrowRight') move(1)
      else if (event.key === 'Enter' && !event.target.closest('[data-action]')) {
        event.preventDefault()
        if (!event.repeat && isComplete(digits)) onSubmit(digits)
        return
      } else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="board">
      <Equation puzzle={puzzle} digits={digits} activeIndex={disabled ? -1 : active} onSelect={select} />
      <div className="keypad">
        {DIGITS.map((digit) => (
          <button type="button" key={digit} disabled={disabled || digits.includes(digit)} onClick={() => place(digit)}>
            {digit}
          </button>
        ))}
      </div>
      {!disabled && (
        <div className="actions">
          <button type="button" className="button ghost" data-action onClick={() => setState({ digits: Array(size).fill(null), active: 0 })}>
            Clear
          </button>
          <button type="button" className="button ghost" data-action onClick={() => onSubmit(null)}>
            Skip
          </button>
          <button type="button" className="button" disabled={!isComplete(digits)} onClick={() => onSubmit(digits)}>
            Submit
          </button>
        </div>
      )}
    </div>
  )
}

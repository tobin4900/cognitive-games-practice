import { useRef } from 'react'
import { EMPTY, ROCK, pieceCells } from './logic.js'

const NAMES = { o: 'Ball', b: 'Block', '#': 'Rock', '<': 'Sideways bar', '^': 'Upright bar' }
const KINDS = { o: 'ball', b: 'single', '#': 'rock', '<': 'bar', '^': 'bar' }

export default function MotionGrid({ grid, cols, hole, selected, onSelect, onSwipe }) {
  const start = useRef(null)
  const swiped = useRef(false)
  const rows = grid.length / cols
  const place = (index, width = 1, height = 1) => ({
    gridColumn: `${(index % cols) + 1} / span ${width}`,
    gridRow: `${Math.floor(index / cols) + 1} / span ${height}`,
  })

  const down = (event) => {
    swiped.current = false
    start.current = [event.clientX, event.clientY]
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const up = (index) => (event) => {
    if (!start.current) return
    const dx = event.clientX - start.current[0]
    const dy = event.clientY - start.current[1]
    start.current = null
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return
    swiped.current = true
    if (Math.abs(dx) > Math.abs(dy)) onSwipe(index, dx > 0 ? 'right' : 'left')
    else onSwipe(index, dy > 0 ? 'down' : 'up')
  }

  return (
    <div className="motion" style={{ '--cols': cols, '--rows': rows }}>
      {[...grid].map((_, index) => (
        <div key={index} className={`slot${index === hole ? ' hole' : ''}`} style={place(index)} />
      ))}
      {[...grid].map((kind, index) => {
        if (kind === EMPTY || kind === '>' || kind === 'v') return null
        const cells = pieceCells(grid, cols, index)
        const covered = cells.length ? cells : [index]
        const classes = ['piece', KINDS[kind]]
        if (kind === '<') classes.push('flat')
        if (kind === '^') classes.push('tall')
        if (covered.includes(selected)) classes.push('selected')
        const style = place(index, kind === '<' ? 2 : 1, kind === '^' ? 2 : 1)
        const label = `${NAMES[kind]}, row ${Math.floor(index / cols) + 1}, column ${(index % cols) + 1}`
        if (kind === ROCK || !onSelect) return <div key={index} className={classes.join(' ')} style={style} role="img" aria-label={label} />
        return (
          <button
            type="button"
            key={index}
            className={classes.join(' ')}
            style={style}
            aria-label={label}
            onPointerDown={down}
            onPointerUp={up(index)}
            onClick={() => !swiped.current && onSelect(index)}
          />
        )
      })}
      {grid[hole] !== EMPTY && <div className="hole-mark" style={place(hole)} />}
    </div>
  )
}

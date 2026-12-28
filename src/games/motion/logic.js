import { randomInt, shuffle } from '../common/rng.js'

export const EMPTY = '.'
export const BALL = 'o'
export const SINGLE = 'b'
export const ROCK = '#'

export const SETTINGS = {
  easy: { cols: 4, rows: 4, rocks: 2, bars: 2, singles: 3, min: 4, max: 6 },
  medium: { cols: 4, rows: 5, rocks: 2, bars: 3, singles: 5, min: 7, max: 10 },
  hard: { cols: 5, rows: 5, rocks: 3, bars: 4, singles: 8, min: 11, max: 20 },
}

export const DIRECTIONS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
}

export function pieceCells(grid, cols, index) {
  const kind = grid[index]
  if (kind === BALL || kind === SINGLE) return [index]
  if (kind === '<') return [index, index + 1]
  if (kind === '>') return [index - 1, index]
  if (kind === '^') return [index, index + cols]
  if (kind === 'v') return [index - cols, index]
  return []
}

export function applyMove(grid, cols, { from, dir }) {
  const cells = pieceCells(grid, cols, from)
  if (!cells.length) return null
  const kind = grid[cells[0]]
  const horizontal = dir === 'left' || dir === 'right'
  if ((kind === '<' && !horizontal) || (kind === '^' && horizontal)) return null
  const [dx, dy] = DIRECTIONS[dir]
  const rows = grid.length / cols
  const targets = []
  for (const cell of cells) {
    const x = (cell % cols) + dx
    const y = Math.floor(cell / cols) + dy
    if (x < 0 || y < 0 || x >= cols || y >= rows) return null
    const target = y * cols + x
    if (grid[target] !== EMPTY && !cells.includes(target)) return null
    targets.push(target)
  }
  const next = [...grid]
  for (const cell of cells) next[cell] = EMPTY
  targets.forEach((target, i) => {
    next[target] = grid[cells[i]]
  })
  return next.join('')
}

function neighbours(grid, cols) {
  const found = []
  for (let from = 0; from < grid.length; from += 1) {
    const kind = grid[from]
    if (kind === EMPTY || kind === ROCK || kind === '>' || kind === 'v') continue
    for (const dir of Object.keys(DIRECTIONS)) {
      const next = applyMove(grid, cols, { from, dir })
      if (next) found.push([next, { from, dir }])
    }
  }
  return found
}

function explore(start, cols, visit, limit) {
  const parents = new Map([[start, null]])
  let frontier = [start]
  for (let depth = 1; frontier.length && parents.size < limit; depth += 1) {
    const following = []
    for (const grid of frontier) {
      for (const [next, move] of neighbours(grid, cols)) {
        if (parents.has(next)) continue
        parents.set(next, [grid, move])
        if (visit(next, depth) === false) return parents
        following.push(next)
      }
    }
    frontier = following
  }
  return parents
}

function pathTo(parents, grid) {
  const moves = []
  for (let state = grid; parents.get(state); state = parents.get(state)[0]) moves.unshift(parents.get(state)[1])
  return moves
}

export function solve({ grid, cols, hole }, limit = 400000) {
  if (grid[hole] === BALL) return []
  let goal = null
  const parents = explore(
    grid,
    cols,
    (next) => {
      if (next[hole] !== BALL) return true
      goal = next
      return false
    },
    limit,
  )
  return goal ? pathTo(parents, goal) : null
}

export function replay({ grid, cols, hole }, moves) {
  let state = grid
  for (const move of moves) {
    if (state[hole] === BALL) return null
    state = applyMove(state, cols, move)
    if (!state) return null
  }
  return state
}

export function check(puzzle, answer) {
  if (!Array.isArray(answer)) return false
  return replay(puzzle, answer)?.[puzzle.hole] === BALL
}

export function credit(puzzle, answer) {
  return check(puzzle, answer) ? Math.min(1, puzzle.solution.length / answer.length) : 0
}

function randomLayout(rng, { cols, rows, rocks, bars, singles }) {
  const grid = Array(cols * rows).fill(EMPTY)
  const free = () => shuffle(rng, [...grid.keys()].filter((i) => grid[i] === EMPTY))
  for (let placed = 0, tries = 0; placed < bars && tries < 60; tries += 1) {
    const horizontal = rng() < 0.5
    const x = randomInt(rng, 0, cols - (horizontal ? 2 : 1))
    const y = randomInt(rng, 0, rows - (horizontal ? 1 : 2))
    const first = y * cols + x
    const second = first + (horizontal ? 1 : cols)
    if (grid[first] !== EMPTY || grid[second] !== EMPTY) continue
    grid[first] = horizontal ? '<' : '^'
    grid[second] = horizontal ? '>' : 'v'
    placed += 1
  }
  const open = free()
  grid[open[0]] = BALL
  open.slice(1, 1 + rocks).forEach((i) => (grid[i] = ROCK))
  open.slice(1 + rocks, 1 + rocks + singles).forEach((i) => (grid[i] = SINGLE))
  return grid.join('')
}

export function generate(level, rng = Math.random) {
  const settings = SETTINGS[level]
  const { cols, min, max } = settings
  for (;;) {
    const grid = randomLayout(rng, settings)
    const start = grid.indexOf(BALL)
    const first = new Map([[start, { depth: 0 }]])
    const parents = explore(
      grid,
      cols,
      (next, depth) => {
        if (depth > max) return false
        const ball = next.indexOf(BALL)
        if (!first.has(ball)) first.set(ball, { depth, state: next })
        return true
      },
      30000,
    )
    const holes = [...first].filter(([cell, { depth, state }]) => {
      if (depth < min) return false
      return pathTo(parents, state).some((move) => grid[move.from] !== BALL) && cell !== start
    })
    if (!holes.length) continue
    const [hole, { state }] = holes[randomInt(rng, 0, holes.length - 1)]
    return { grid, cols, hole, solution: pathTo(parents, state) }
  }
}

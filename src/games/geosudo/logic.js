import { randomInt, shuffle } from '../common/rng.js'

export const SHAPES = ['circle', 'triangle', 'square', 'cross', 'star']

export const SETTINGS = {
  easy: { size: 4, direct: true, extra: 3 },
  medium: { size: 4, direct: false, extra: 1 },
  hard: { size: 5, direct: false, extra: 0 },
}

const fits = (cells, size, index, value) => {
  const row = Math.floor(index / size)
  const col = index % size
  for (let i = 0; i < size; i += 1) {
    if (cells[row * size + i] === value || cells[i * size + col] === value) return false
  }
  return true
}

export function directCandidates({ size, cells, target }) {
  return [...Array(size).keys()].filter((value) => fits(cells, size, target, value))
}

function completable(cells, size) {
  let best = -1
  let choices = null
  for (let i = 0; i < cells.length; i += 1) {
    if (cells[i] !== null) continue
    const open = [...Array(size).keys()].filter((value) => fits(cells, size, i, value))
    if (!choices || open.length < choices.length) {
      best = i
      choices = open
    }
    if (open.length <= 1) break
  }
  if (best === -1) return true
  const found = choices.some((value) => {
    cells[best] = value
    return completable(cells, size)
  })
  cells[best] = null
  return found
}

export function solve(puzzle) {
  const { size, cells, target } = puzzle
  return directCandidates(puzzle).filter((value) => {
    const trial = [...cells]
    trial[target] = value
    return completable(trial, size)
  })
}

export function check(puzzle, answer) {
  const values = solve(puzzle)
  return values.length === 1 && values[0] === answer
}

export function generate(level, rng = Math.random) {
  const { size, direct, extra } = SETTINGS[level]
  const indices = [...Array(size).keys()]
  for (;;) {
    const rows = shuffle(rng, indices)
    const cols = shuffle(rng, indices)
    const names = shuffle(rng, indices)
    const full = rows.flatMap((row) => cols.map((col) => names[(row + col) % size]))
    const target = randomInt(rng, 0, size * size - 1)
    const cells = [...full]
    cells[target] = null
    const removed = []
    for (const index of shuffle(rng, [...full.keys()])) {
      if (index === target) continue
      const value = cells[index]
      cells[index] = null
      if (solve({ size, cells, target }).length === 1) removed.push(index)
      else cells[index] = value
    }
    if ((directCandidates({ size, cells, target }).length === 1) !== direct) continue
    for (const index of shuffle(rng, removed).slice(0, extra)) cells[index] = full[index]
    if ((directCandidates({ size, cells, target }).length === 1) !== direct) continue
    return { size, cells, target, solution: full[target] }
  }
}

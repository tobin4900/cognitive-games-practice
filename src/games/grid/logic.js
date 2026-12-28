import { randomInt, shuffle } from '../common/rng.js'

export const SETTINGS = {
  easy: { size: 4, rounds: 3, columns: 4, rows: 4, showMs: 2000 },
  medium: { size: 5, rounds: 4, columns: 6, rows: 4, showMs: 1500 },
  hard: { size: 6, rounds: 5, columns: 6, rows: 6, showMs: 1200 },
}

export function isSymmetric({ columns, cells }) {
  return cells.every((filled, index) => {
    const col = index % columns
    return filled === cells[index - col + columns - 1 - col]
  })
}

function makeFigure(rng, columns, rows) {
  const half = columns / 2
  let cells
  do {
    const left = Array.from({ length: rows * half }, () => rng() < 0.45)
    cells = Array.from({ length: rows * columns }, (_, index) => {
      const col = index % columns
      return left[Math.floor(index / columns) * half + Math.min(col, columns - 1 - col)]
    })
  } while (cells.filter(Boolean).length < rows)
  if (rng() < 0.5) {
    const index = randomInt(rng, 0, cells.length - 1)
    cells[index] = !cells[index]
  }
  return { columns, cells }
}

export function generate(level, rng = Math.random) {
  const { size, rounds, columns, rows, showMs } = SETTINGS[level]
  const dots = shuffle(rng, [...Array(size * size).keys()]).slice(0, rounds)
  let figures
  let symmetry
  do {
    figures = Array.from({ length: rounds }, () => makeFigure(rng, columns, rows))
    symmetry = figures.map(isSymmetric)
  } while (symmetry.every((value) => value === symmetry[0]))
  return { size, dots, figures, showMs, solution: { dots, symmetry } }
}

export function score(puzzle, answer) {
  const symmetry = puzzle.figures.filter((figure, i) => answer?.symmetry?.[i] === isSymmetric(figure)).length
  const dots = puzzle.dots.filter((dot, i) => answer?.dots?.[i] === dot).length
  return { symmetry, dots, rounds: puzzle.dots.length }
}

export function check(puzzle, answer) {
  const result = score(puzzle, answer)
  return answer?.dots?.length === result.rounds && result.dots === result.rounds && result.symmetry === result.rounds
}

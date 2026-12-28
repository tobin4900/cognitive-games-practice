import { randomInt, shuffle } from '../common/rng.js'
import { check } from './checker.js'

export const SETTINGS = {
  easy: { blanks: 3, operators: ['+', '-'], required: [], maxTarget: 20 },
  medium: { blanks: 4, operators: ['+', '-', '*'], required: ['*'], maxTarget: 60 },
  hard: { blanks: 5, operators: ['+', '-', '*', '/'], required: ['/'], maxTarget: 90 },
}

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

export function solve(puzzle) {
  const answer = []
  const used = new Set()
  const search = () => {
    if (answer.length === puzzle.operators.length + 1) return check(puzzle, answer)
    for (const digit of DIGITS) {
      if (used.has(digit)) continue
      used.add(digit)
      answer.push(digit)
      if (search()) return true
      answer.pop()
      used.delete(digit)
    }
    return false
  }
  return search() ? answer : null
}

function dividesCleanly(digits, operators) {
  let term = digits[0]
  return operators.every((operator, index) => {
    const value = digits[index + 1]
    if (operator === '*') term *= value
    else if (operator === '/') {
      if (value === 1 || term % value !== 0) return false
      term /= value
    } else term = value
    return true
  })
}

export function generate(levelId, rng = Math.random) {
  const { blanks, operators: pool, required, maxTarget } = SETTINGS[levelId]
  for (;;) {
    const operators = Array.from({ length: blanks - 1 }, () => pool[randomInt(rng, 0, pool.length - 1)])
    if (!required.every((operator) => operators.includes(operator))) continue
    const digits = shuffle(rng, DIGITS).slice(0, blanks)
    if (!dividesCleanly(digits, operators)) continue
    const terms = [digits[0]]
    const signs = [1]
    operators.forEach((operator, index) => {
      const value = digits[index + 1]
      if (operator === '*') terms[terms.length - 1] *= value
      else if (operator === '/') terms[terms.length - 1] /= value
      else {
        terms.push(value)
        signs.push(operator === '+' ? 1 : -1)
      }
    })
    const target = terms.reduce((sum, term, index) => sum + signs[index] * term, 0)
    if (target < 1 || target > maxTarget) continue
    const puzzle = { operators, target }
    const solution = solve(puzzle)
    if (solution) return { ...puzzle, solution }
  }
}

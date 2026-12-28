import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { SETTINGS, check, generate, isSymmetric } from './logic.js'

describe('grid', () => {
  it('detects left-right symmetry', () => {
    expect(isSymmetric({ columns: 2, cells: [true, true, false, false] })).toBe(true)
    expect(isSymmetric({ columns: 2, cells: [true, false, false, false] })).toBe(false)
  })

  it.each(Object.keys(SETTINGS))('builds answerable %s puzzles', (level) => {
    const rng = createRng(3)
    const { size, rounds } = SETTINGS[level]
    const answers = []
    for (let i = 0; i < 200; i += 1) {
      const puzzle = generate(level, rng)
      expect(new Set(puzzle.dots).size).toBe(rounds)
      expect(puzzle.dots.every((dot) => dot >= 0 && dot < size * size)).toBe(true)
      expect(check(puzzle, puzzle.solution)).toBe(true)
      answers.push(...puzzle.solution.symmetry)
    }
    expect(answers).toContain(true)
    expect(answers).toContain(false)
  })

  it('requires dot order and every symmetry answer', () => {
    const puzzle = generate('easy', createRng(5))
    const { dots, symmetry } = puzzle.solution
    expect(check(puzzle, { symmetry, dots: [...dots].reverse() })).toBe(false)
    expect(check(puzzle, { symmetry: symmetry.map((v) => !v), dots })).toBe(false)
    expect(check(puzzle, null)).toBe(false)
  })
})

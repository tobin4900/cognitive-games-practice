import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { check } from './checker.js'
import { SETTINGS, generate, solve } from './generator.js'

describe.each(Object.keys(SETTINGS))('generate %s', (level) => {
  const rng = createRng(12345)
  const puzzles = Array.from({ length: 300 }, () => generate(level, rng))
  const { blanks, operators, required, maxTarget } = SETTINGS[level]

  it('produces solvable puzzles with a valid stored solution', () => {
    for (const puzzle of puzzles) expect(check(puzzle, puzzle.solution)).toBe(true)
  })

  it('respects the level settings', () => {
    for (const puzzle of puzzles) {
      expect(puzzle.operators).toHaveLength(blanks - 1)
      expect(puzzle.operators.every((operator) => operators.includes(operator))).toBe(true)
      for (const operator of required) expect(puzzle.operators).toContain(operator)
      expect(puzzle.target).toBeGreaterThanOrEqual(1)
      expect(puzzle.target).toBeLessThanOrEqual(maxTarget)
    }
  })

  it('varies the puzzles', () => {
    expect(new Set(puzzles.map((puzzle) => `${puzzle.operators}=${puzzle.target}`)).size).toBeGreaterThan(20)
  })
})

describe('solve', () => {
  it('returns null when there is no answer', () => {
    expect(solve({ operators: ['+'], target: 40 })).toBeNull()
  })
})

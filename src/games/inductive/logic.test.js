import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { EXAMPLES, check, fittingRules, generate, solve } from './logic.js'

describe.each(Object.keys(EXAMPLES))('inductive %s', (level) => {
  it('lets exactly one rule fit', () => {
    const rng = createRng(9)
    for (let i = 0; i < 200; i += 1) {
      const puzzle = generate(level, rng)
      expect(puzzle.groupA).toHaveLength(EXAMPLES[level])
      expect(puzzle.groupB).toHaveLength(EXAMPLES[level])
      expect(fittingRules(puzzle.groupA, puzzle.groupB)).toHaveLength(1)
      expect(solve(puzzle)).toBe(puzzle.solution)
      expect(check(puzzle, puzzle.solution)).toBe(true)
      expect(check(puzzle, puzzle.solution === 'A' ? 'B' : 'A')).toBe(false)
      expect(check(puzzle, null)).toBe(false)
    }
  })
})

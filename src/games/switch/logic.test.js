import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { SIZES, applyCode, check, generate, solve } from './logic.js'

describe('switch', () => {
  it('reorders symbols by the code', () => {
    expect(applyCode(['a', 'b', 'c', 'd'], '3142')).toEqual(['c', 'a', 'd', 'b'])
  })

  it('uses 4, 5 and 6 shapes by level', () => {
    expect(SIZES).toEqual({ easy: 4, medium: 5, hard: 6 })
  })

  it.each(['easy', 'medium', 'hard'])('has exactly one correct option on %s', (level) => {
    const rng = createRng(7)
    for (let i = 0; i < 300; i += 1) {
      const puzzle = generate(level, rng)
      expect(puzzle.options).toHaveLength(3)
      expect(new Set(puzzle.options).size).toBe(3)
      expect(solve(puzzle)).toEqual([puzzle.solution])
      expect(puzzle.input).toHaveLength(SIZES[level])
      expect(new Set(puzzle.output).size).toBe(SIZES[level])
      puzzle.options.forEach((code) => expect([...code].sort().join('')).toBe('123456'.slice(0, SIZES[level])))
      expect(puzzle.switches).toHaveLength(level === 'hard' ? 2 : 1)
      expect(check(puzzle, puzzle.solution)).toBe(true)
      expect(check(puzzle, (puzzle.solution + 1) % 3)).toBe(false)
      expect(check(puzzle, null)).toBe(false)
    }
  })
})

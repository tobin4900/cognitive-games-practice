import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { SETTINGS, applyMove, check, credit, generate, solve } from './logic.js'

describe('motion moves', () => {
  it('moves singles any way but bars only along their length', () => {
    expect(applyMove('o...', 2, { from: 0, dir: 'right' })).toBe('.o..')
    expect(applyMove('<>..', 2, { from: 0, dir: 'down' })).toBeNull()
    expect(applyMove('<>..', 4, { from: 1, dir: 'right' })).toBe('.<>.')
    expect(applyMove('^.v.....', 2, { from: 0, dir: 'right' })).toBeNull()
  })

  it('blocks rocks, walls and other pieces', () => {
    expect(applyMove('ob..', 2, { from: 0, dir: 'right' })).toBeNull()
    expect(applyMove('o#..', 2, { from: 1, dir: 'down' })).toBeNull()
    expect(applyMove('o...', 2, { from: 0, dir: 'left' })).toBeNull()
  })

  it('finds the shortest route and gives partial credit for longer ones', () => {
    const puzzle = { grid: 'o...', cols: 2, hole: 1 }
    const solution = solve(puzzle)
    expect(solution).toHaveLength(1)
    const long = [{ from: 0, dir: 'down' }, { from: 2, dir: 'right' }, { from: 3, dir: 'up' }]
    expect(check(puzzle, long)).toBe(true)
    expect(credit({ ...puzzle, solution }, long)).toBeCloseTo(1 / 3)
    expect(check(puzzle, [])).toBe(false)
    expect(solve({ grid: 'o#', cols: 2, hole: 1 })).toBeNull()
  })
})

describe.each(Object.keys(SETTINGS))('motion %s', (level) => {
  it('is solvable in the stated minimum', () => {
    const rng = createRng(21)
    const { min, max } = SETTINGS[level]
    for (let i = 0; i < 15; i += 1) {
      const puzzle = generate(level, rng)
      expect(check(puzzle, puzzle.solution)).toBe(true)
      expect(solve(puzzle)).toHaveLength(puzzle.solution.length)
      expect(puzzle.solution.length).toBeGreaterThanOrEqual(min)
      expect(puzzle.solution.length).toBeLessThanOrEqual(max)
    }
  }, 120000)
})

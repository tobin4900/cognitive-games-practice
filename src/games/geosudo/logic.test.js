import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { SETTINGS, check, directCandidates, generate, solve } from './logic.js'

describe.each(Object.keys(SETTINGS))('geo-sudo %s', (level) => {
  it('has one answer and no repeated clues in a line', () => {
    const rng = createRng(11)
    const { size, direct } = SETTINGS[level]
    for (let i = 0; i < 60; i += 1) {
      const puzzle = generate(level, rng)
      expect(solve(puzzle)).toEqual([puzzle.solution])
      expect(puzzle.cells).toHaveLength(size * size)
      expect(puzzle.cells[puzzle.target]).toBeNull()
      expect(directCandidates(puzzle).length === 1).toBe(direct)
      for (let line = 0; line < size; line += 1) {
        const row = puzzle.cells.slice(line * size, (line + 1) * size).filter((v) => v !== null)
        const col = puzzle.cells.filter((v, index) => index % size === line && v !== null)
        expect(new Set(row).size).toBe(row.length)
        expect(new Set(col).size).toBe(col.length)
      }
      expect(check(puzzle, puzzle.solution)).toBe(true)
      expect(check(puzzle, (puzzle.solution + 1) % size)).toBe(false)
    }
  })
})

import { describe, expect, it } from 'vitest'
import { createRng } from '../common/rng.js'
import { RULES, answers, check, generate } from './logic.js'

describe.each(['easy', 'medium', 'hard'])('inductive %s', (level) => {
  it('has exactly one defensible pair', () => {
    const rng = createRng(9)
    for (let i = 0; i < 200; i += 1) {
      const puzzle = generate(level, rng)
      const rule = RULES.find((item) => item.id === puzzle.ruleId)
      expect(rule.level).toBe(level)
      expect(puzzle.examples).toHaveLength(2)
      expect(puzzle.options).toHaveLength(4)
      expect(puzzle.examples.every(rule.test)).toBe(true)
      expect(puzzle.options.map(rule.test).filter(Boolean)).toHaveLength(2)
      expect(answers(puzzle)).toEqual([puzzle.solution])
      expect(check(puzzle, [...puzzle.solution].reverse())).toBe(true)
      const wrong = [0, 1, 2, 3].filter((index) => !puzzle.solution.includes(index))
      expect(check(puzzle, wrong)).toBe(false)
      expect(check(puzzle, [puzzle.solution[0], wrong[0]])).toBe(false)
      expect(check(puzzle, null)).toBe(false)
    }
  }, 60000)
})

describe('inductive rules', () => {
  it('reaches every rule', () => {
    const rng = createRng(2)
    const seen = new Set()
    for (let i = 0; i < 400; i += 1) seen.add(generate(['easy', 'medium', 'hard'][i % 3], rng).ruleId)
    expect(seen.size).toBe(RULES.length)
  }, 60000)
})

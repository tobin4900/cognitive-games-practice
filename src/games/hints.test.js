import { describe, expect, it } from 'vitest'
import { createRng } from './common/rng.js'
import { generate as digit } from './digit/generator.js'
import { generate as geo, SHAPES } from './geosudo/logic.js'
import { generate as grid } from './grid/logic.js'
import { hintFor } from './hints.js'
import { RULES, generate as inductive } from './inductive/logic.js'
import { applyMove, generate as motion, pieceCells } from './motion/logic.js'
import { generate as switching } from './switch/logic.js'

const games = {
  'digit-challenge': digit,
  'grid-challenge': grid,
  'switch-challenge': switching,
  'motion-challenge': motion,
  'geo-sudo': geo,
  'inductive-challenge': inductive,
}

describe.each(Object.entries(games))('%s hints', (slug, generate) => {
  it('gives a readable hint on every level', () => {
    const rng = createRng(17)
    for (const level of ['easy', 'medium', 'hard']) {
      for (let i = 0; i < 5; i += 1) {
        expect(hintFor(slug, generate(level, rng))).toMatch(/^[^]*\.$/)
        expect(hintFor(slug, generate(level, rng))).not.toContain('undefined')
      }
    }
  }, 60000)
})

describe('hint accuracy', () => {
  it('never rules out the right answer', () => {
    const rng = createRng(4)
    for (let i = 0; i < 100; i += 1) {
      const code = switching('medium', rng)
      expect(hintFor('switch-challenge', code)).not.toContain(code.options[code.solution])
      const sudo = geo('medium', rng)
      expect(hintFor('geo-sudo', sudo)).not.toContain(SHAPES[sudo.solution])
    }
  })

  it('covers every inductive rule and gives a legal first move', () => {
    for (const rule of RULES) expect(hintFor('inductive-challenge', { ruleId: rule.id })).not.toContain('undefined')
    const puzzle = motion('easy', createRng(8))
    const [move] = puzzle.solution
    const anchor = pieceCells(puzzle.grid, puzzle.cols, move.from)[0]
    expect(applyMove(puzzle.grid, puzzle.cols, { from: anchor, dir: move.dir })).not.toBeNull()
  })
})

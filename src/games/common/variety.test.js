import { describe, expect, it } from 'vitest'
import geo from '../geosudo/index.jsx'
import inductive from '../inductive/index.jsx'
import switching from '../switch/index.jsx'
import { createRng } from './rng.js'
import { createPicker } from './variety.js'

const longestRun = (values) => {
  let best = 0
  let run = 0
  values.forEach((value, i) => {
    run = value === values[i - 1] ? run + 1 : 1
    best = Math.max(best, run)
  })
  return best
}

describe.each([geo, switching, inductive])('$slug answers', (game) => {
  it.each(['easy', 'medium', 'hard'])('never repeat more than twice on %s', (level) => {
    const rng = createRng(21)
    const pick = createPicker(() => game.generate(level, rng), game.variety)
    const puzzles = Array.from({ length: 150 }, pick)
    for (let i = 0; i < game.variety(puzzles[0]).length; i += 1) {
      expect(longestRun(puzzles.map((puzzle) => game.variety(puzzle)[i]))).toBeLessThanOrEqual(2)
    }
  }, 60000)
})

describe('picker', () => {
  it('still returns a puzzle when nothing else is possible', () => {
    const pick = createPicker(() => 'same', (value) => [value])
    expect([pick(), pick(), pick(), pick()]).toEqual(['same', 'same', 'same', 'same'])
  })
})

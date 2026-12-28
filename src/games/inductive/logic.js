import { randomInt, shuffle } from '../common/rng.js'

export const FIGURES = [3, 4, 5, 6].flatMap((sides) =>
  [1, 2, 3, 4, 5, 6].flatMap((dots) =>
    [false, true].flatMap((shaded) => [false, true].map((big) => ({ sides, dots, shaded, big }))),
  ),
)

const rule = (id, level, test, yes, no) => ({ id, level, test, yes, no })

export const RULES = [
  rule('shaded', 'easy', (f) => f.shaded, 'the shape is shaded', 'the shape is not shaded'),
  rule('big', 'easy', (f) => f.big, 'the shape is large', 'the shape is small'),
  rule('evenDots', 'easy', (f) => f.dots % 2 === 0, 'an even number of dots', 'an odd number of dots'),
  rule('fewDots', 'easy', (f) => f.dots <= 3, 'three dots or fewer', 'four dots or more'),
  rule('fewSides', 'easy', (f) => f.sides <= 4, 'four sides or fewer', 'five sides or more'),
  rule('evenSides', 'medium', (f) => f.sides % 2 === 0, 'an even number of sides', 'an odd number of sides'),
  rule('moreDots', 'medium', (f) => f.dots > f.sides, 'more dots than sides', 'no more dots than sides'),
  rule('fewerDots', 'medium', (f) => f.dots < f.sides, 'fewer dots than sides', 'at least as many dots as sides'),
  rule('evenSum', 'medium', (f) => (f.sides + f.dots) % 2 === 0, 'sides plus dots is even', 'sides plus dots is odd'),
  rule('shadedBig', 'hard', (f) => f.shaded === f.big, 'large and shaded, or small and unshaded', 'large and unshaded, or small and shaded'),
  rule('shadedDots', 'hard', (f) => f.shaded === (f.dots % 2 === 0), 'shaded with even dots, or unshaded with odd dots', 'shaded with odd dots, or unshaded with even dots'),
  rule('bigSides', 'hard', (f) => f.big === (f.sides % 2 === 0), 'large with even sides, or small with odd sides', 'large with odd sides, or small with even sides'),
]

export const EXAMPLES = { easy: 4, medium: 5, hard: 6 }

const key = (f) => `${f.sides}${f.dots}${+f.shaded}${+f.big}`

export function fittingRules(groupA, groupB) {
  return RULES.flatMap((item) => {
    if (groupA.every(item.test) && !groupB.some(item.test)) return [{ rule: item, a: true }]
    if (groupB.every(item.test) && !groupA.some(item.test)) return [{ rule: item, a: false }]
    return []
  })
}

export function solve({ groupA, groupB, figure }) {
  const fits = fittingRules(groupA, groupB)
  if (fits.length !== 1) return null
  const [{ rule: found, a }] = fits
  return found.test(figure) === a ? 'A' : 'B'
}

export function check(puzzle, answer) {
  return answer !== null && solve(puzzle) === answer
}

export function explain({ ruleId, aMatches }) {
  const found = RULES.find((item) => item.id === ruleId)
  return { A: aMatches ? found.yes : found.no, B: aMatches ? found.no : found.yes }
}

export function generate(level, rng = Math.random) {
  const pool = RULES.filter((item) => item.level === level)
  const count = EXAMPLES[level]
  for (;;) {
    const chosen = pool[randomInt(rng, 0, pool.length - 1)]
    const aMatches = rng() < 0.5
    const deck = shuffle(rng, FIGURES)
    const groupA = deck.filter((f) => chosen.test(f) === aMatches).slice(0, count)
    const groupB = deck.filter((f) => chosen.test(f) !== aMatches).slice(0, count)
    if (fittingRules(groupA, groupB).length !== 1) continue
    const used = new Set([...groupA, ...groupB].map(key))
    const solution = rng() < 0.5 ? 'A' : 'B'
    const figure = deck.find((f) => !used.has(key(f)) && chosen.test(f) === (solution === 'A' ? aMatches : !aMatches))
    return { groupA, groupB, figure, ruleId: chosen.id, aMatches, solution }
  }
}

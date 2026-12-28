import { randomInt, shuffle } from '../common/rng.js'

export const SYMBOLS = ['circle', 'triangle', 'square', 'cross']

const same = (grid, cells) => cells.every((cell) => grid[cell] === grid[cells[0]])
const all = (grid, groups) => groups.every((cells) => same(grid, cells))
const kinds = (values) => new Set(values).size
const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8]]
const NEIGHBOURS = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8]]

const rule = (id, level, test, text, look) => ({ id, level, test, text, look })

export const RULES = [
  rule('corners', 'easy', (g) => same(g, [0, 2, 6, 8]), 'all four corners hold the same shape', 'the corners'),
  rule('topRow', 'easy', (g) => same(g, [0, 1, 2]), 'the top row is one shape', 'the top row'),
  rule('middleRow', 'easy', (g) => same(g, [3, 4, 5]), 'the middle row is one shape', 'the middle row'),
  rule('middleColumn', 'easy', (g) => same(g, [1, 4, 7]), 'the middle column is one shape', 'the middle column'),
  rule('diagonal', 'easy', (g) => same(g, [0, 4, 8]), 'the diagonal from top left to bottom right is one shape', 'the diagonals'),
  rule('mirrorSides', 'easy', (g) => all(g, [[0, 2], [3, 5], [6, 8]]), 'the left column matches the right column', 'the left and right columns'),
  rule('topBottom', 'medium', (g) => all(g, [[0, 6], [1, 7], [2, 8]]), 'the top row matches the bottom row', 'the top and bottom rows'),
  rule('edges', 'medium', (g) => same(g, [1, 3, 5, 7]), 'the four middle edge cells hold the same shape', 'the middle cell of each side'),
  rule('saltire', 'medium', (g) => same(g, [0, 2, 4, 6, 8]), 'both diagonals are one shape', 'the diagonals'),
  rule('opposite', 'medium', (g) => all(g, [[0, 8], [2, 6]]), 'opposite corners match', 'opposite corners'),
  rule('loneCentre', 'medium', (g) => g.filter((value) => value === g[4]).length === 1, 'the centre shape appears nowhere else', 'the centre'),
  rule('halfTurn', 'hard', (g) => all(g, [[0, 8], [1, 7], [2, 6], [3, 5]]), 'the grid looks the same after a half turn', 'cells facing each other across the centre'),
  rule('mirrorDiagonal', 'hard', (g) => all(g, [[1, 3], [2, 6], [5, 7]]), 'the two sides of the main diagonal mirror each other', 'the two sides of a diagonal'),
  rule('pairRows', 'hard', (g) => ROWS.every((row) => kinds(row.map((cell) => g[cell])) === 2), 'every row has exactly two matching shapes', 'how many shapes each row has'),
  rule('noTouching', 'hard', (g) => NEIGHBOURS.every(([a, b]) => g[a] !== g[b]), 'no two neighbouring cells match', 'neighbouring cells'),
  rule('twoKinds', 'hard', (g) => kinds(g) === 2, 'only two different shapes are used', 'how many different shapes there are'),
]

const randomGrid = (rng, symbols = SYMBOLS.length) => Array.from({ length: 9 }, () => randomInt(rng, 0, symbols - 1))

function follower(rng, chosen) {
  const symbols = chosen.id === 'twoKinds' ? 2 : SYMBOLS.length
  for (;;) {
    const order = shuffle(rng, SYMBOLS.map((_, i) => i))
    const grid = randomGrid(rng, symbols).map((value) => order[value])
    if (chosen.test(grid)) return grid
  }
}

function breaker(rng, chosen) {
  for (;;) {
    const grid = follower(rng, chosen)
    const cell = randomInt(rng, 0, 8)
    grid[cell] = (grid[cell] + randomInt(rng, 1, SYMBOLS.length - 1)) % SYMBOLS.length
    if (!chosen.test(grid)) return grid
  }
}

export function answers({ examples, options }) {
  const pairs = new Map()
  for (const item of RULES) {
    if (!examples.every(item.test)) continue
    const picks = options.flatMap((grid, index) => (item.test(grid) ? [index] : []))
    if (picks.length === 2) pairs.set(picks.join(), picks)
  }
  return [...pairs.values()]
}

export function solve(puzzle) {
  const found = answers(puzzle)
  return found.length === 1 ? found[0] : null
}

export function check(puzzle, answer) {
  const solution = solve(puzzle)
  return Array.isArray(answer) && solution !== null && [...answer].sort().join() === solution.join()
}

export function explain({ ruleId }) {
  return RULES.find((item) => item.id === ruleId).text
}

export function generate(level, rng = Math.random) {
  const pool = RULES.filter((item) => item.level === level)
  const chosen = pool[randomInt(rng, 0, pool.length - 1)]
  for (;;) {
    const examples = [follower(rng, chosen), follower(rng, chosen)]
    const options = shuffle(rng, [follower(rng, chosen), follower(rng, chosen), breaker(rng, chosen), breaker(rng, chosen)])
    if (new Set([...examples, ...options].map(String)).size !== 6) continue
    const solution = solve({ examples, options })
    if (solution && solution.every((index) => chosen.test(options[index]))) return { examples, options, ruleId: chosen.id, solution }
  }
}

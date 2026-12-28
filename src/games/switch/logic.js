import { randomInt, shuffle } from '../common/rng.js'

export const SYMBOLS = ['circle', 'triangle', 'square', 'cross', 'star', 'diamond']
export const SIZES = { easy: 4, medium: 5, hard: 6 }

const permute = (items) =>
  items.length <= 1 ? [items] : items.flatMap((item, i) => permute(items.filter((_, j) => j !== i)).map((rest) => [item, ...rest]))

const codesFor = (size) =>
  permute(Array.from({ length: size }, (_, i) => i + 1))
    .slice(1)
    .map((digits) => digits.join(''))

export const CODES = Object.fromEntries(Object.entries(SIZES).map(([level, size]) => [level, codesFor(size)]))

export const applyCode = (symbols, code) => [...code].map((digit) => symbols[Number(digit) - 1])

export const runChain = (input, codes) => codes.reduce(applyCode, input)

const distance = (a, b) => [...a].filter((digit, i) => digit !== b[i]).length

export function solve(puzzle) {
  return puzzle.options.flatMap((option, index) => {
    const codes = puzzle.switches.map((code) => code ?? option)
    return runChain(puzzle.input, codes).join() === puzzle.output.join() ? [index] : []
  })
}

export function check(puzzle, answer) {
  return solve(puzzle).includes(answer)
}

export function generate(level, rng = Math.random) {
  const pick = (items) => items[randomInt(rng, 0, items.length - 1)]
  const codes = CODES[level]
  const code = pick(codes)
  const input = shuffle(rng, SYMBOLS.slice(0, SIZES[level]))
  let switches = [null]
  if (level === 'hard') {
    const other = pick(codes)
    switches = rng() < 0.5 ? [other, null] : [null, other]
  }
  const output = runChain(input, switches.map((item) => item ?? code))
  const near = level !== 'easy'
  const pool = codes.filter((item) => item !== code && (near ? distance(item, code) <= 3 : distance(item, code) >= 3))
  const options = shuffle(rng, [code, ...shuffle(rng, pool).slice(0, 2)])
  const puzzle = { input, output, switches, options }
  if (solve(puzzle).length !== 1) return generate(level, rng)
  return { ...puzzle, solution: options.indexOf(code) }
}

import { describe, expect, it } from 'vitest'
import { check, evaluate } from './checker.js'

describe('evaluate', () => {
  it('applies multiplication and division before addition and subtraction', () => {
    expect(evaluate([2, 3, 4], ['+', '*'])).toEqual({ num: 14, den: 1 })
    expect(evaluate([9, 8, 4], ['-', '/'])).toEqual({ num: 7, den: 1 })
  })

  it('works left to right within the same precedence', () => {
    expect(evaluate([8, 4, 2], ['/', '*'])).toEqual({ num: 4, den: 1 })
    expect(evaluate([9, 5, 2], ['-', '+'])).toEqual({ num: 6, den: 1 })
  })

  it('keeps fractions exact', () => {
    expect(evaluate([1, 3, 3], ['/', '*'])).toEqual({ num: 1, den: 1 })
    expect(evaluate([7, 2], ['/'])).toEqual({ num: 7, den: 2 })
  })
})

describe('check', () => {
  const puzzle = { operators: ['+', '*'], target: 14 }

  it('accepts any valid answer', () => {
    expect(check(puzzle, [2, 3, 4])).toBe(true)
    expect(check(puzzle, [2, 4, 3])).toBe(true)
    expect(check(puzzle, [8, 2, 3])).toBe(true)
  })

  it('rejects wrong totals', () => {
    expect(check(puzzle, [1, 3, 4])).toBe(false)
  })

  it('rejects repeats, out of range digits, blanks and wrong lengths', () => {
    expect(check({ operators: ['+', '+'], target: 6 }, [2, 2, 2])).toBe(false)
    expect(check({ operators: ['+'], target: 10 }, [0, 10])).toBe(false)
    expect(check(puzzle, [2, null, 4])).toBe(false)
    expect(check(puzzle, [2, 3])).toBe(false)
    expect(check(puzzle, null)).toBe(false)
  })
})

import { describe, expect, it } from 'vitest'
import { getStreak, recordDay, runLength, starsFor } from './progress.js'

const memoryStore = () => {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}

describe('stars and runs', () => {
  it('awards stars for accuracy with enough correct answers', () => {
    expect(starsFor({ correct: 0, accuracy: 0 })).toBe(0)
    expect(starsFor({ correct: 1, accuracy: 100 })).toBe(1)
    expect(starsFor({ correct: 4, accuracy: 80 })).toBe(2)
    expect(starsFor({ correct: 9, accuracy: 90 })).toBe(3)
  })

  it('counts correct answers in a row from the end', () => {
    expect(runLength([{ correct: true }, { correct: false }, { correct: true }, { correct: true }])).toBe(2)
    expect(runLength([])).toBe(0)
  })
})

describe('daily streak', () => {
  it('grows on consecutive days and resets after a gap', () => {
    const store = memoryStore()
    expect(getStreak(new Date(2026, 11, 30), store)).toBe(0)
    expect(recordDay(new Date(2026, 11, 30), store)).toBe(1)
    expect(recordDay(new Date(2026, 11, 30), store)).toBe(1)
    expect(recordDay(new Date(2026, 11, 31), store)).toBe(2)
    expect(recordDay(new Date(2027, 0, 1), store)).toBe(3)
    expect(getStreak(new Date(2027, 0, 2), store)).toBe(3)
    expect(getStreak(new Date(2027, 0, 3), store)).toBe(0)
    expect(recordDay(new Date(2027, 0, 5), store)).toBe(1)
  })
})

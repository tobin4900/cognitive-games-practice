import { describe, expect, it } from 'vitest'
import { formatClock, summarize } from './session.js'
import { getBest, saveBest } from './storage.js'

const memoryStore = () => {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}

describe('summarize', () => {
  it('computes score, accuracy and average time', () => {
    const records = [
      { correct: true, timeMs: 4000 },
      { correct: false, timeMs: 8000 },
      { correct: true, timeMs: 3000 },
    ]
    expect(summarize(records, 'medium')).toEqual({ total: 3, correct: 2, score: 30, accuracy: 67, averageMs: 5000 })
  })

  it('handles an empty session', () => {
    expect(summarize([], 'easy')).toEqual({ total: 0, correct: 0, score: 0, accuracy: 0, averageMs: 0 })
  })
})

describe('formatClock', () => {
  it('formats minutes and seconds', () => {
    expect(formatClock(300000)).toBe('5:00')
    expect(formatClock(61001)).toBe('1:02')
    expect(formatClock(-5)).toBe('0:00')
  })
})

describe('best score', () => {
  it('keeps only the highest score per game and level', () => {
    const store = memoryStore()
    expect(saveBest('g', 'easy', 30, store)).toBe(true)
    expect(saveBest('g', 'easy', 20, store)).toBe(false)
    expect(getBest('g', 'easy', store)).toBe(30)
    expect(getBest('g', 'hard', store)).toBe(0)
  })

  it('survives a blocked storage', () => {
    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } }
    expect(getBest('g', 'easy', blocked)).toBe(0)
    expect(saveBest('g', 'easy', 10, blocked)).toBe(false)
  })
})

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { adBreak } from './adBreak.js'

const fakeWindow = (push) => ({ adsReady: true, adsbygoogle: { push } })

describe('adBreak', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('continues at once when full-screen ads are off or not loaded', () => {
    const push = vi.fn()
    const done = vi.fn()
    adBreak('next', done, { enabled: false, win: fakeWindow(push) })
    adBreak('next', done, { enabled: true, win: {} })
    expect(done).toHaveBeenCalledTimes(2)
    expect(push).not.toHaveBeenCalled()
  })

  it('waits for the ad to close before continuing, and ignores a second tap', () => {
    let placement
    const done = vi.fn()
    const win = fakeWindow((value) => (placement = value))
    adBreak('next', done, { enabled: true, win })
    placement.beforeAd()
    adBreak('next', done, { enabled: true, win })
    vi.advanceTimersByTime(60000)
    expect(done).not.toHaveBeenCalled()
    placement.adBreakDone()
    expect(done).toHaveBeenCalledTimes(1)
  })

  it('continues if Google never answers or throws', () => {
    const done = vi.fn()
    adBreak('browse', done, { enabled: true, win: fakeWindow(() => {}) })
    vi.advanceTimersByTime(1000)
    expect(done).toHaveBeenCalledTimes(1)
    adBreak('browse', done, { enabled: true, win: fakeWindow(() => { throw new Error('blocked') }) })
    expect(done).toHaveBeenCalledTimes(2)
  })
})

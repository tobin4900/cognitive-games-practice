import { ADSENSE_CLIENT, ADSENSE_FULLSCREEN } from './ads.js'

let pending = false

export function adBreak(type, done, options = {}) {
  const { enabled = Boolean(ADSENSE_CLIENT && ADSENSE_FULLSCREEN), win = globalThis.window, waitMs = 1000 } = options
  if (pending) return
  if (!enabled || !win?.adsReady) {
    done()
    return
  }
  pending = true
  let finished = false
  let timer = null
  const finish = () => {
    if (finished) return
    finished = true
    pending = false
    clearTimeout(timer)
    done()
  }
  timer = setTimeout(finish, waitMs)
  try {
    win.adsbygoogle.push({
      type,
      name: `after-game-${type}`,
      beforeAd: () => clearTimeout(timer),
      adBreakDone: finish,
    })
  } catch {
    finish()
  }
}

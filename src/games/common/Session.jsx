import { useCallback, useEffect, useRef, useState } from 'react'
import { hintFor } from '../hints.js'
import { runLength } from './progress.js'
import { LEVELS, TEST_DURATION_MS, formatClock, summarize } from './session.js'
import { createPicker } from './variety.js'

export default function Session({ game, levelId, mode, onFinish }) {
  const timed = mode === 'test'
  const [pick] = useState(() => createPicker(() => game.generate(levelId), game.variety))
  const [round, setRound] = useState(() => ({ number: 1, puzzle: pick() }))
  const [feedback, setFeedback] = useState(null)
  const [hint, setHint] = useState(null)
  const [remaining, setRemaining] = useState(TEST_DURATION_MS)
  const records = useRef([])
  const startedAt = useRef(performance.now())
  const deadline = useRef(Date.now() + TEST_DURATION_MS)
  const finished = useRef(false)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    onFinish(records.current)
  }, [onFinish])

  useEffect(() => {
    if (!timed) return undefined
    const timer = setInterval(() => {
      const left = deadline.current - Date.now()
      setRemaining(left)
      if (left <= 0) finish()
    }, 200)
    return () => clearInterval(timer)
  }, [timed, finish])

  const next = () => {
    const puzzle = pick()
    setRound((current) => ({ number: current.number + 1, puzzle }))
    setFeedback(null)
    setHint(null)
    startedAt.current = performance.now()
  }

  const submit = (answer) => {
    if (finished.current) return
    if (timed && Date.now() >= deadline.current) return finish()
    const earned = game.credit?.(round.puzzle, answer) ?? (game.check(round.puzzle, answer) ? 1 : 0)
    const record = {
      puzzle: round.puzzle,
      answer,
      correct: game.check(round.puzzle, answer),
      credit: hint ? earned / 2 : earned,
      timeMs: performance.now() - startedAt.current,
    }
    records.current = [...records.current, record]
    if (timed) next()
    else setFeedback(record)
  }

  const level = LEVELS.find((item) => item.id === levelId)
  const { Board, Review } = game
  const run = runLength(records.current)

  return (
    <section className="play" aria-label={`${game.name} in progress`}>
      <div className="status">
        <span className="badge">{level.label}{timed ? ' · Test' : ''}</span>
        <span className="badge" aria-label={`Question ${round.number}`}>Q{round.number}</span>
        {timed ? (
          <span className={`badge clock${remaining <= 30000 ? ' low' : ''}`}>{formatClock(remaining)}</span>
        ) : (
          <span className="badge score">{summarize(records.current, levelId).score} pts</span>
        )}
        {!timed && (
          <button type="button" className="finish hint" data-action disabled={Boolean(feedback) || Boolean(hint)} onClick={() => setHint(hintFor(game.slug, round.puzzle))}>
            Hint
          </button>
        )}
        <button type="button" className="finish" data-action aria-label={timed ? 'End test now' : 'Finish practice'} onClick={finish}>
          {timed ? 'End' : 'Finish'}
        </button>
      </div>
      {timed && (
        <div className="timebar" aria-hidden="true">
          <span className={remaining <= 30000 ? 'low' : ''} style={{ width: `${Math.max(0, (remaining / TEST_DURATION_MS) * 100)}%` }} />
        </div>
      )}
      {hint && !feedback && <p className="hint-text" role="status">{hint} <small>Half points.</small></p>}
      <Board key={round.number} puzzle={round.puzzle} disabled={Boolean(feedback)} timed={timed} onSubmit={submit} />
      {feedback && (
        <div className={`feedback ${feedback.correct ? 'good' : 'bad'}`} role="status">
          <strong>{feedback.correct ? 'Correct' : feedback.answer !== null ? 'Not quite' : 'Skipped'}</strong>
          {feedback.correct && run > 1 && <span className="combo">{run} in a row!</span>}
          {game.summary && <p>{game.summary(feedback)}</p>}
          <button type="button" className="button" autoFocus onClick={next}>
            Next question
          </button>
          {!feedback.correct && (
            <details>
              <summary>Show answer</summary>
              <Review {...feedback} />
            </details>
          )}
        </div>
      )}
    </section>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { LEVELS, TEST_DURATION_MS, formatClock } from './session.js'

export default function Session({ game, levelId, mode, onFinish }) {
  const timed = mode === 'test'
  const [round, setRound] = useState(() => ({ number: 1, puzzle: game.generate(levelId) }))
  const [feedback, setFeedback] = useState(null)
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
    setRound((current) => ({ number: current.number + 1, puzzle: game.generate(levelId) }))
    setFeedback(null)
    startedAt.current = performance.now()
  }

  const submit = (answer) => {
    if (finished.current) return
    if (timed && Date.now() >= deadline.current) return finish()
    const record = {
      puzzle: round.puzzle,
      answer,
      correct: game.check(round.puzzle, answer),
      credit: game.credit?.(round.puzzle, answer),
      timeMs: performance.now() - startedAt.current,
    }
    records.current = [...records.current, record]
    if (timed) next()
    else setFeedback(record)
  }

  const level = LEVELS.find((item) => item.id === levelId)
  const { Board, Review } = game

  return (
    <section className="play" aria-label={`${game.name} in progress`}>
      <div className="status">
        <span>{level.label} · {timed ? 'Test' : 'Practice'}</span>
        <span>Question {round.number}</span>
        {timed && <span className={`clock${remaining <= 30000 ? ' low' : ''}`}>{formatClock(remaining)}</span>}
      </div>
      <Board key={round.number} puzzle={round.puzzle} disabled={Boolean(feedback)} timed={timed} onSubmit={submit} />
      {feedback && (
        <div className={`feedback ${feedback.correct ? 'good' : 'bad'}`} role="status">
          <strong>{feedback.correct ? 'Correct' : feedback.answer ? 'Not quite' : 'Skipped'}</strong>
          {game.summary && <p>{game.summary(feedback)}</p>}
          {!feedback.correct && <Review {...feedback} />}
          <button type="button" className="button" autoFocus onClick={next}>
            Next question
          </button>
        </div>
      )}
      <button type="button" className="link-button" data-action onClick={finish}>
        {timed ? 'End test now' : 'Finish practice'}
      </button>
    </section>
  )
}

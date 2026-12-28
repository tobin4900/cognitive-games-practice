import { starsFor } from './progress.js'
import Stars from './Stars.jsx'
import { summarize } from './session.js'
import AdSlot from '../../site/AdSlot.jsx'

const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`

export default function Results({ game, levelId, mode, records, best, isNewBest, onRetry, onBack }) {
  const stats = summarize(records, levelId)
  const { Review } = game
  return (
    <section>
      <h2 className="section-title">Results</h2>
      <Stars count={starsFor(stats)} />
      {isNewBest && <p className="new-best">New best score!</p>}
      <dl className="stats">
        <div><dt>Score</dt><dd>{stats.score}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>Correct</dt><dd>{stats.correct} of {stats.total}</dd></div>
        <div><dt>Average time</dt><dd>{seconds(stats.averageMs)}</dd></div>
        {mode === 'test' && <div><dt>Best score</dt><dd>{best}</dd></div>}
      </dl>
      <div className="actions start">
        <button type="button" className="button" onClick={onRetry}>Play again</button>
        <button type="button" className="button ghost" onClick={onBack}>Change mode or level</button>
      </div>
      <h3>Answer review</h3>
      {records.length === 0 && <p>No questions were answered.</p>}
      <ol className="review">
        {records.map((record, index) => (
          <li key={index} className={record.correct ? 'good' : 'bad'}>
            <p className="review-head">
              <strong>Question {index + 1}: {record.correct ? 'Correct' : 'Wrong'}</strong>
              <span>{seconds(record.timeMs)}</span>
            </p>
            {game.summary && <p>{game.summary(record)}</p>}
            <Review {...record} />
          </li>
        ))}
      </ol>
      <AdSlot />
    </section>
  )
}

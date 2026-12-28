import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findGame } from '../../games/registry.js'
import { catalog } from '../../games/catalog.js'
import GameIcon from '../../games/common/GameIcon.jsx'
import { recordDay } from '../../games/common/progress.js'
import Session from '../../games/common/Session.jsx'
import Results from '../../games/common/Results.jsx'
import { LEVELS, summarize } from '../../games/common/session.js'
import { getBest, saveBest } from '../../games/common/storage.js'
import AdSlot from '../AdSlot.jsx'
import { TIPS } from '../seo.js'
import { adBreak } from '../adBreak.js'
import NotFound from './NotFound.jsx'

const MODES = [
  { id: 'practice', label: 'Practice', detail: 'No timer, check each answer' },
  { id: 'test', label: 'Test', detail: '5 minutes, review at the end' },
]

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      {options.map((option) => (
        <label key={option.id}>
          <input type="radio" name={name} checked={value === option.id} onChange={() => onChange(option.id)} />
          <span>
            <strong>{option.label}</strong>
            {option.detail && <small>{option.detail}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  )
}

function Game({ game }) {
  const [mode, setMode] = useState('practice')
  const [levelId, setLevelId] = useState('easy')
  const [screen, setScreen] = useState({ name: 'intro', run: 0 })

  const start = () => {
    setScreen(({ run }) => ({ name: 'playing', run: run + 1 }))
    window.scrollTo(0, 0)
  }

  const finish = (records) => {
    if (records.length) recordDay()
    const isNewBest = mode === 'test' && saveBest(game.slug, levelId, summarize(records, levelId).score)
    setScreen(({ run }) => ({ name: 'results', run, records, isNewBest }))
    window.scrollTo(0, 0)
  }

  const back = () => setScreen(({ run }) => ({ name: 'intro', run }))

  const levelOptions = LEVELS.map((level) => ({
    id: level.id,
    label: level.label,
    detail: `${level.points} points · best ${getBest(game.slug, level.id)}`,
  }))

  const { HowTo } = game

  return (
    <article style={{ '--tone': catalog.find((item) => item.slug === game.slug).tone }}>
      {screen.name !== 'playing' && <Link className="back" to="/">← All games</Link>}
      <div className="game-title">
        <span className="game-art"><GameIcon slug={game.slug} /></span>
        <h1>{game.name}</h1>
      </div>
      {screen.name === 'intro' && (
        <>
          <div className="card">
            <Choice legend="Mode" name="mode" options={MODES} value={mode} onChange={setMode} />
            <Choice legend="Level" name="level" options={levelOptions} value={levelId} onChange={setLevelId} />
            <button type="button" className="button wide" onClick={start}>Start</button>
          </div>
          <h2>How to play</h2>
          <HowTo />
          <h3>Scoring</h3>
          <p>{game.scoring ?? 'Each correct answer earns the points for its level. Wrong and skipped answers earn nothing.'} Practice mode has a Hint button; a hinted answer earns half. Best scores come from Test mode and are saved in this browser only.</p>
          <h2>Tips</h2>
          <ul>
            {TIPS[game.slug].map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <h2>More games</h2>
          <ul className="more-games">
            {catalog.filter((item) => item.slug !== game.slug).map((item) => (
              <li key={item.slug}><Link to={`/games/${item.slug}/`}>{item.name}</Link></li>
            ))}
          </ul>
          <AdSlot />
        </>
      )}
      {screen.name === 'playing' && <Session key={screen.run} game={game} levelId={levelId} mode={mode} onFinish={finish} />}
      {screen.name === 'results' && (
        <Results
          game={game}
          levelId={levelId}
          mode={mode}
          records={screen.records}
          best={getBest(game.slug, levelId)}
          isNewBest={screen.isNewBest}
          onRetry={() => adBreak('next', start)}
          onBack={() => adBreak('browse', back)}
        />
      )}
    </article>
  )
}

export default function GamePage() {
  const { slug } = useParams()
  const game = findGame(slug)
  return game ? <Game key={slug} game={game} /> : <NotFound />
}

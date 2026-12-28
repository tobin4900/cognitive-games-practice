import { Link } from 'react-router-dom'
import { catalog } from '../../games/catalog.js'
import GameIcon from '../../games/common/GameIcon.jsx'
import { getStreak } from '../../games/common/progress.js'
import { LEVELS } from '../../games/common/session.js'
import { getBest } from '../../games/common/storage.js'
import AdSlot from '../AdSlot.jsx'

const bestFor = (slug) => Math.max(...LEVELS.map((level) => getBest(slug, level.id)))

export default function Home() {
  const streak = getStreak()
  return (
    <>
      <section className="hero">
        <h1>Train your brain. <br />Beat your best.</h1>
        <p>Six quick games for game-based assessments. Free, no sign-up.</p>
        <ul className="chips">
          <li>Easy to Hard</li>
          <li>5-minute tests</li>
          <li className={streak ? 'hot' : ''}>{streak ? `${streak}-day streak` : 'Play today to start a streak'}</li>
        </ul>
      </section>
      <h2 className="section-title">Pick a game</h2>
      <ul className="games">
        {catalog.map((game) => {
          const best = bestFor(game.slug)
          return (
            <li key={game.slug}>
              <Link className="game-card" style={{ '--tone': game.tone }} to={`/games/${game.slug}`} aria-label={`Play ${game.name}`}>
                <span className="game-art"><GameIcon slug={game.slug} /></span>
                <span className="game-info">
                  <span className="skill">{game.skill}</span>
                  <strong>{game.name}</strong>
                  <span className="tagline">{game.tagline}</span>
                  <span className="game-foot">
                    <span>{best ? `Best ${best}` : 'No test score yet'}</span>
                    <span className="play-pill">Play</span>
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <AdSlot />
    </>
  )
}

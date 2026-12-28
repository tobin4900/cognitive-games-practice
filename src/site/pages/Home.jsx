import { useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../../games/catalog.js'
import GameIcon from '../../games/common/GameIcon.jsx'
import { getStreak } from '../../games/common/progress.js'
import { LEVELS } from '../../games/common/session.js'
import { getBest } from '../../games/common/storage.js'
import AdSlot from '../AdSlot.jsx'
import { FAQ } from '../seo.js'
import { canInstall, install, onInstallChange } from '../install.js'
import useVisitors from '../useVisitors.js'

const bestFor = (slug) => Math.max(...LEVELS.map((level) => getBest(slug, level.id)))

export default function Home() {
  const streak = getStreak()
  const { total, here } = useVisitors()
  const installable = useSyncExternalStore(onInstallChange, canInstall, () => false)
  return (
    <>
      <section className="hero">
        <h1>Train your brain. <br />Beat your best.</h1>
        <p>Free game-based aptitude practice with six quick games. No login, no sign-up, no payment.</p>
        <ul className="chips">
          {installable ? (
            <li className="install"><button type="button" onClick={install}>Install app</button></li>
          ) : (
            <li>Easy to Hard</li>
          )}
          <li>5-minute tests</li>
          <li className={streak ? 'hot' : ''}>{streak ? `${streak}-day streak` : 'Play today to start a streak'}</li>
          {total && <li>{total.toLocaleString('en-IN')} visitors</li>}
          {here && <li>{here.toLocaleString('en-IN')} here now</li>}
        </ul>
      </section>
      <h2 className="section-title">Pick a game</h2>
      <ul className="games">
        {catalog.map((game) => {
          const best = bestFor(game.slug)
          return (
            <li key={game.slug}>
              <Link className="game-card" style={{ '--tone': game.tone }} to={`/games/${game.slug}/`} aria-label={`Play ${game.name}`}>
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
      <section className="info">
        <h2>Placement test puzzle games for Cognizant and Capgemini preparation</h2>
        <p>Practise digit, grid, switch, motion, deductive and inductive challenges online. Start in Practice mode to learn each game, then try the 5-minute Test mode to build speed. Many students use these puzzle types to prepare for Cognizant, Capgemini and other placement assessments.</p>
        <h2>Common questions</h2>
        {FAQ.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <AdSlot />
    </>
  )
}

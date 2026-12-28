import { Link } from 'react-router-dom'
import { catalog } from '../../games/catalog.js'
import AdSlot from '../AdSlot.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Practise cognitive games, free</h1>
        <p>Short logic, memory and number puzzles for game-based assessments. No login, and everything runs in your browser.</p>
      </section>
      <ul className="games">
        {catalog.map((game) => (
          <li key={game.slug} className="card">
            <h2>{game.name}</h2>
            <p>{game.tagline}</p>
            <Link className="button" to={`/games/${game.slug}`} aria-label={`Play ${game.name}`}>Play</Link>
          </li>
        ))}
      </ul>
      <AdSlot />
    </>
  )
}

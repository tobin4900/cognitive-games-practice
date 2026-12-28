import AdSlot from '../AdSlot.jsx'
import { CONTACT_EMAIL } from '../config.js'

export default function Contact() {
  return (
    <article>
      <h1>Contact</h1>
      <p>Found a puzzle that looks wrong, or have a suggestion? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <p>Please include the game, the level and the question as you saw it.</p>
      <AdSlot />
    </article>
  )
}

import AdSlot from '../AdSlot.jsx'
import { SITE_NAME } from '../config.js'

export default function Privacy() {
  return (
    <article>
      <h1>Privacy</h1>
      <p>{SITE_NAME} has no accounts and no server that stores your answers.</p>
      <h2>What is stored</h2>
      <p>Your best score for each game and level is saved in your browser's local storage. It stays on your device. Clearing your browser's site data removes it.</p>
      <h2>Cookies, analytics and ads</h2>
      <p>This site currently sets no cookies and runs no analytics or advertising scripts. The boxes marked “Advertisement” are empty placeholders. This page will be updated before any advertising is added.</p>
      <h2>Hosting</h2>
      <p>The company that hosts these files may keep standard server logs, such as IP address and browser type.</p>
      <AdSlot />
    </article>
  )
}

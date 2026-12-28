import AdSlot from '../AdSlot.jsx'
import { SITE_NAME } from '../config.js'
import { ADSENSE_CLIENT } from '../ads.js'

export default function Privacy() {
  return (
    <article>
      <h1>Privacy</h1>
      <p>{SITE_NAME} has no accounts and no server that stores your answers.</p>
      <h2>What is stored</h2>
      <p>Your best score for each game and level, and your daily practice streak, are saved in your browser's local storage. It stays on your device. Clearing your browser's site data removes it.</p>
      <h2>Cookies, analytics and ads</h2>
      {ADSENSE_CLIENT ? (
        <>
          <p>This site shows ads from Google AdSense. Google and its partners may use cookies or similar identifiers to show and measure ads, including ads based on your visits to this and other websites. Apart from the visitor count below, this site runs no other analytics.</p>
          <p>
            You can turn off personalised ads in <a href="https://adssettings.google.com">Google Ads Settings</a> and read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.
          </p>
        </>
      ) : (
        <p>This site currently sets no cookies and runs no advertising scripts. The boxes marked “Advertisement” are empty placeholders. This page will be updated before any advertising is added.</p>
      )}
      <h2>Visitor count</h2>
      <p>To show how many people have visited and how many are here now, the site asks <a href="https://abacus.jasoncameron.dev">Abacus</a>, a free counting service, to add one the first time a browser opens the site, and once in each five-minute window while the site is open. After that it only reads the totals. Your browser remembers what it has already added. No name, score or answer is sent, though the service can see your IP address, as with any web request.</p>
      <h2>Hosting</h2>
      <p>The company that hosts these files may keep standard server logs, such as IP address and browser type.</p>
      <AdSlot />
    </article>
  )
}

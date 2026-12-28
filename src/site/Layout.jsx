import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { DISCLAIMER, SITE_NAME } from './config.js'
import { metaFor } from './routes.js'
import SideAd from './SideAd.jsx'
import { useCheckIn } from './useVisitors.js'

const links = [
  { to: '/', label: 'Games' },
  { to: '/about/', label: 'About' },
  { to: '/contact/', label: 'Contact' },
]

export default function Layout() {
  const { pathname } = useLocation()
  useCheckIn()

  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <header>
        <div className="bar">
          <Link className="brand" to="/">
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="28" height="28" />
            {SITE_NAME}
          </Link>
          <nav aria-label="Main">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <SideAd />
      <footer>
        <div className="container">
          <p>{DISCLAIMER}</p>
          <p><Link to="/about/">About</Link> · <Link to="/privacy/">Privacy</Link> · <Link to="/contact/">Contact</Link></p>
        </div>
      </footer>
    </div>
  )
}

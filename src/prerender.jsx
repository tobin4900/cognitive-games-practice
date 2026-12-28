import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes.jsx'

export { PAGES, SITE_URL, GOOGLE_VERIFICATION } from './site/seo.js'

export function render(path) {
  const base = import.meta.env.BASE_URL
  return renderToString(
    <StaticRouter basename={base} location={`${base}${path.slice(1)}`}>
      <AppRoutes />
    </StaticRouter>,
  )
}

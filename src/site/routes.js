import { PAGES } from './seo.js'
import { SITE_NAME } from './config.js'

export const staticRoutes = Object.keys(PAGES)
  .filter((path) => path !== '/')
  .map((path) => ({ path, ...PAGES[path] }))

export function metaFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return PAGES[clean] ?? { title: `Page not found | ${SITE_NAME}`, description: PAGES['/'].description }
}

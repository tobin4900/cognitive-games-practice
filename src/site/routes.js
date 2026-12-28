import { SITE_NAME } from './config.js'
import { catalog } from '../games/catalog.js'

export const staticRoutes = [
  { path: '/about', title: `About | ${SITE_NAME}` },
  { path: '/privacy', title: `Privacy | ${SITE_NAME}` },
  { path: '/contact', title: `Contact | ${SITE_NAME}` },
  ...catalog.map((game) => ({ path: `/games/${game.slug}`, title: `${game.name} | ${SITE_NAME}` })),
]

export const homeTitle = `${SITE_NAME}: Free Cognitive Games Practice`

export function titleFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return homeTitle
  return staticRoutes.find((route) => route.path === clean)?.title ?? `Page not found | ${SITE_NAME}`
}

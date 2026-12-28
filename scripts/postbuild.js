import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, PAGES, SITE_URL, GOOGLE_VERIFICATION } = await import(pathToFileURL(resolve('dist-ssr/prerender.js')).href)
const template = readFileSync('dist/index.html', 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const urlFor = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`)

function schema(path, { title, description }) {
  const isGame = path.startsWith('/games/')
  return {
    '@context': 'https://schema.org',
    '@type': isGame ? 'WebApplication' : path === '/' ? 'WebSite' : 'WebPage',
    name: title.split(' | ')[0],
    description,
    url: urlFor(path),
    ...(isGame && { applicationCategory: 'EducationalApplication', operatingSystem: 'Any', isAccessibleForFree: true }),
  }
}

function page(path, meta) {
  const { title, description } = meta
  const url = urlFor(path)
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="MindReps" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/share.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    GOOGLE_VERIFICATION && `<meta name="google-site-verification" content="${escape(GOOGLE_VERIFICATION)}" />`,
    `<script type="application/ld+json">${JSON.stringify(schema(path, meta))}</script>`,
  ].filter(Boolean)
  return template
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/<title>.*<\/title>/, () => head.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
}

for (const [path, meta] of Object.entries(PAGES)) {
  const folder = join('dist', path)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), page(path, meta))
}

writeFileSync('dist/404.html', template.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />'))

const urls = Object.keys(PAGES).map((path) => `  <url><loc>${urlFor(path)}</loc></url>`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

const skip = new Set(['404.html', 'sitemap.xml', 'share.png', '.nojekyll'])
const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && !skip.has(entry.name))
  .map((entry) => relative('dist', join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .sort()
const hash = createHash('sha256')
for (const file of files) hash.update(file).update(readFileSync(join('dist', file)))
const precache = files.map((file) => `./${file.replace(/(^|\/)index\.html$/, '$1')}`)
writeFileSync(
  'dist/sw.js',
  readFileSync('scripts/sw.template.js', 'utf8')
    .replace('__VERSION__', hash.digest('hex').slice(0, 12))
    .replace('__FILES__', () => JSON.stringify(precache)),
)

rmSync('dist-ssr', { recursive: true, force: true })

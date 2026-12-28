import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { staticRoutes } from '../src/site/routes.js'

const template = readFileSync('dist/index.html', 'utf8')

for (const route of staticRoutes) {
  const folder = join('dist', route.path)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), template.replace(/<title>.*<\/title>/, `<title>${route.title}</title>`))
}

writeFileSync('dist/404.html', template)

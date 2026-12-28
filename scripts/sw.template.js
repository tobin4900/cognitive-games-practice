const PREFIX = 'mindreps-'
const CACHE = `${PREFIX}__VERSION__`
const FILES = __FILES__

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

async function fromCache(request) {
  const cache = await caches.open(CACHE)
  return cache.match(request, { ignoreSearch: true, ignoreVary: true })
}

async function page(request) {
  try {
    return await fetch(request)
  } catch {
    const url = new URL(request.url)
    const folder = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`
    return (await fromCache(folder)) ?? (await fromCache('./')) ?? Response.error()
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') event.respondWith(page(request))
  else event.respondWith(fromCache(request).then((cached) => cached ?? fetch(request)))
})

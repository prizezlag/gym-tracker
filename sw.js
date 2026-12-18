// Offline support for the website version of the gym tracker. The app is one index.html file plus its
// icons; this keeps the last copy so the app opens at the gym without signal. Online it asks the network
// first (so a new version arrives on the next open), but uses the saved copy if the network takes more
// than 3 seconds or fails. Workouts themselves live in the browser's storage, not here.
const CACHE = 'gym-tracker-v1'
const FILES = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

const saved = (request) =>
  caches.match(request, { ignoreSearch: true }).then((hit) => hit || (request.mode === 'navigate' ? caches.match('./index.html') : undefined))

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  const network = fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone()
      caches.open(CACHE).then((cache) => cache.put(request, copy))
    }
    return response
  })
  const slow = new Promise((resolve) => setTimeout(resolve, 3000)).then(() => saved(request))
  event.respondWith(
    Promise.race([
      network.catch(() => saved(request)),
      slow.then((hit) => hit || network),
    ]).then((response) => response || network),
  )
})

const PREFIXE = 'couscous-'
const CACHE = PREFIXE + 'be5f5df767a3'
const FICHIERS = ["./","./icone-180.png","./icone-192.png","./icone-512.png","./icone.svg","./manifest.webmanifest","./assets/index-mFlRRoHu.js","./assets/jspdf-BDo9WWpc.js","./assets/Roboto-Bold-CseJUcri.ttf","./assets/Roboto-Regular-B2lpjKg0.ttf","./assets/index-CwE4cODR.css","./assets/sql-wasm-B-9ndiyM.wasm"]
const PRECACHE = new Set(FICHIERS.map((f) => new URL(f, self.registration.scope).href))
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k.startsWith(PREFIXE) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const url = new URL(e.request.url); url.search = ''; url.hash = ''
  const racine = self.registration.scope
  const page = e.request.mode === 'navigate' && (url.href === racine || url.href === racine + 'index.html')
  if (!page && !PRECACHE.has(url.href)) return
  e.respondWith(caches.open(CACHE).then((c) => c.match(page ? racine : url.href, { ignoreVary: true })).then((r) => r || fetch(e.request)))
})

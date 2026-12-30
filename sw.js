// The build fills in the version and the file list (see vite.config.ts).
const CACHE = 'loud-games-ffe2ae1a95ea'
const FILES = ["icon-192.png","icon-512.png","icon.svg","manifest.webmanifest","fourteen-down/hannah_film.bin","fourteen-down/hannah_film.json","fourteen-down/hannah_ink.bin","fourteen-down/hannah_ink.json","fourteen-down/hannah_news.bin","fourteen-down/hannah_news.json","fourteen-down/kitchen.bin","fourteen-down/kitchen.json","fourteen-down/otto_film.bin","fourteen-down/otto_film.json","fourteen-down/otto_ink.bin","fourteen-down/otto_ink.json","fourteen-down/otto_news.bin","fourteen-down/otto_news.json","march-of-ages/africa.bin","march-of-ages/africa.json","march-of-ages/amazons.bin","march-of-ages/amazons.json","march-of-ages/anahuac.bin","march-of-ages/anahuac.json","march-of-ages/cover.jpg","march-of-ages/dawn.bin","march-of-ages/dawn.json","march-of-ages/europe.bin","march-of-ages/europe.json","march-of-ages/giants.bin","march-of-ages/giants.json","march-of-ages/greece.bin","march-of-ages/greece.json","march-of-ages/icon-192.png","march-of-ages/icon-512.png","march-of-ages/icon.svg","march-of-ages/manifest.webmanifest","march-of-ages/mexico.bin","march-of-ages/mexico.json","march-of-ages/mexicogiants.bin","march-of-ages/mexicogiants.json","march-of-ages/monsters.bin","march-of-ages/monsters.json","march-of-ages/musket.bin","march-of-ages/musket.json","march-of-ages/musketgiants.bin","march-of-ages/musketgiants.json","march-of-ages/night.bin","march-of-ages/night.json","march-of-ages/others.bin","march-of-ages/others.json","march-of-ages/people.bin","march-of-ages/people.json","march-of-ages/persia.bin","march-of-ages/persia.json","march-of-ages/punic.bin","march-of-ages/punic.json","march-of-ages/punicgiants.bin","march-of-ages/punicgiants.json","march-of-ages/robotgiants.bin","march-of-ages/robotgiants.json","march-of-ages/robots.bin","march-of-ages/robots.json","march-of-ages/scenery.bin","march-of-ages/scenery.json","march-of-ages/silkroad.bin","march-of-ages/silkroad.json","march-of-ages/skies.bin","march-of-ages/skies.json","march-of-ages/steppe.bin","march-of-ages/steppe.json","march-of-ages/steppegiants.bin","march-of-ages/steppegiants.json","march-of-ages/stone.bin","march-of-ages/stone.json","march-of-ages/tomorrow.bin","march-of-ages/tomorrow.json","march-of-ages/wings.bin","march-of-ages/wings.json","march-of-ages/wingsgiants.bin","march-of-ages/wingsgiants.json","march-of-ages/world.bin","march-of-ages/world.json","assets/lilita-one-latin-400-normal-DJTEF1DC.woff2","assets/march-Br7mbeKR.css","assets/march-DCuY2Rv5.js","assets/offline-C20w--Br.js","assets/offline-CrbOR7tc.css","assets/shelf-CoVIZcr-.css","assets/shelf-kajDIojv.js","./","./march-of-ages/"]

// A new version waits until every open page of the old one is closed, so a page
// never loses the files it was built with. "reload" skips the browser's own
// cache, which could otherwise pair an old page with new files.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('loud-games-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', event => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return
  // Some servers send "Vary: Origin", which would hide stored files from script tags.
  const stored = key => caches.match(key, { ignoreVary: true, ignoreSearch: true })
  // The page itself comes from the network when there is one, so updates arrive.
  event.respondWith(
    request.mode === 'navigate'
      ? fetch(request, { cache: 'no-cache' }).catch(async () => (await stored(url.pathname.replace(/index\.html$/, ''))) ?? stored('./'))
      : stored(request).then(hit => hit ?? fetch(request)),
  )
})

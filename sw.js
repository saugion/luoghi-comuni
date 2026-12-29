// Service worker of the installed game. Network first, so the app is always as new as the site:
// the saved copy is used only when there is no connection. Only what has been played gets saved.
const CACHE = 'luoghi-comuni';
const GUSCIO = ['./', './three/three.module.min.js', './three/three.core.min.js', './manifest.webmanifest', './offline.json'];
const CARATTERI = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(GUSCIO)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !CARATTERI.includes(url.origin))) return;
  e.respondWith(reteOCopia(e));
});

async function reteOCopia(e) {
  // gift and challenge links differ only in the query: the page is one
  const chiave = e.request.mode === 'navigate' ? e.request.url.split('?')[0] : e.request;
  try {
    const risposta = await fetch(e.request);
    if (risposta.status === 200) {
      const copia = risposta.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(chiave, copia)).catch(() => {}));
    }
    return risposta;
  } catch (errore) {
    const salvata = await caches.match(chiave);
    if (salvata) return salvata;
    throw errore;
  }
}

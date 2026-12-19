/* Foxe Store — service worker
 * Strategy:
 *   - same-origin (HTML, JS, CSS, manifest): NETWORK-FIRST, cache fallback.
 *     This guarantees that after a new deploy on Render the visitor gets the
 *     new files on the very next load (no "stuck on old version" problem).
 *   - cross-origin (Google Fonts, product images): cache-first with a
 *     background refresh, so the store still opens offline.
 * Bump CACHE_VERSION whenever the shell files change in a breaking way.
 */
const CACHE_VERSION = 'foxestore-v2';
const CORE = [
  './', './index.html', './css/styles.css',
  './js/i18n.js', './js/data.js', './js/app.js', './js/pages.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_VERSION)
      .then(c => c.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // ---- Same-origin: network first, cache as offline fallback ----
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then(hit =>
            hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())
          )
        )
    );
    return;
  }

  // ---- Cross-origin: stale-while-revalidate ----
  e.respondWith(
    caches.match(req).then(hit => {
      const network = fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit || Response.error());
      return hit || network;
    })
  );
});

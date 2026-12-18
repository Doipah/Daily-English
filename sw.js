// ponytail: network-first, cache as offline fallback. Fresh code online, still works offline.
const CACHE = 'daily-english';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/core.js', 'js/course.js', 'js/pics.js', 'js/vocab.js', 'js/placement.js', 'js/bible.js', 'js/audio.js', 'manifest.webmanifest', 'icons/icon.svg'];

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  // audio/: left to the browser's own HTTP cache (media uses range requests, which don't cache cleanly here)
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin) || e.request.url.includes('/audio/')) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

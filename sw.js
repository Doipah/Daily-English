// ponytail: network-first, cache as offline fallback. Fresh code online, still works offline.
const CACHE = 'daily-english';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/core.js', 'js/course.js', 'js/pics.js', 'js/vocab.js', 'js/placement.js', 'js/bible.js', 'js/audio.js', 'manifest.webmanifest', 'icons/icon.svg'];

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  // ponytail: online, clips stream from the network untouched; offline, from the copies saved in the app ("ใช้ออฟไลน์").
  if (e.request.url.includes('/audio/')) { if (!navigator.onLine) e.respondWith(saved(e.request)); return; }
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

// A saved clip, cut to the byte range the media player asked for (Safari won't play a 200 to a range request).
async function saved(req) {
  const r = await caches.match(req.url, { cacheName: 'daily-english-audio' });
  const m = r && /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return r || Response.error();
  const buf = await r.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, buf.byteLength - 1);
  return new Response(buf.slice(from, to + 1), { status: 206, headers: {
    'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'content-length': String(to - from + 1), 'content-range': `bytes ${from}-${to}/${buf.byteLength}` } });
}

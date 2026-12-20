/* Dárky: appka funguje i bez signálu. Vždy se zkusí síť (kvůli novým verzím), při výpadku se vezme uložená kopie. */
const CACHE = 'darky-shell-v1';
const SHELL = ['./', 'darky.html', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await Promise.race([
        fetch(req),
        new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 5000))
      ]);
      /* Ukládá se bez parametrů, aby sdílené odkazy nezaplňovaly mezipaměť */
      if (res.ok) { const key = new URL(req.url); key.search = ''; cache.put(key.href, res.clone()); }
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') return (await cache.match('darky.html')) || Response.error();
      return Response.error();
    }
  })());
});

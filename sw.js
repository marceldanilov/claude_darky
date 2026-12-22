/* Dárky: appka funguje i bez signálu. Vždy se zkusí síť (kvůli novým verzím), při výpadku, chybě serveru
   nebo pomalém připojení se vezme uložená kopie. */
const PREFIX = 'darky-shell-', CACHE = PREFIX + 'v1', SLOW_MS = 5000;
const SHELL = ['./', 'darky.html', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

/* Doménu sdílí i jiné projekty na GitHub Pages, maže se proto jen vlastní starší mezipaměť */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  /* Sdílený text je v parametrech adresy: na server ani do mezipaměti nepatří, stránka si ho přečte sama */
  url.search = '';
  /* no-cache: ověřit u serveru, jinak by prohlížeč po nasazení ještě 10 minut vracel starou verzi */
  const net = fetch(url.href, { cache: 'no-cache', redirect: req.mode === 'navigate' ? 'manual' : 'follow' });
  /* Kopie se uloží, i když odpověď dorazí až po vypršení čekání */
  e.waitUntil(net.then(res => {
    if (!res.ok) return;
    const copy = res.clone();
    return caches.open(CACHE).then(c => c.put(url.href, copy));
  }).catch(() => { /* zůstane předchozí kopie */ }));
  e.respondWith((async () => {
    const cached = async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(url.href)) || (req.mode === 'navigate' ? cache.match('darky.html') : undefined);
    };
    let timer;
    const slow = new Promise(done => { timer = setTimeout(done, SLOW_MS); });
    try {
      const res = await Promise.race([net, slow]);
      if (res && (res.ok || res.type === 'opaqueredirect')) return res;
      return (await cached()) || await net;
    } catch (err) {
      return (await cached()) || Response.error();
    } finally { clearTimeout(timer); }
  })());
});

/* Uygulama dosyalarını telefonda saklar: içerik bir kez iner, sonraki açılışlar hızlıdır. Veri servisi çağrıları saklanmaz. */
const KASA = 'zumre-e0819f968d';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KASA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.js$/.test(u.pathname) && u.search.includes('v=')) {
    e.respondWith(caches.open(KASA).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  } else {
    e.respondWith(fetch(e.request).then(n => { if (n.ok) caches.open(KASA).then(c => c.put(e.request, n.clone())); return n; }).catch(() => caches.match(e.request)));
  }
});

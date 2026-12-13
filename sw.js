// İnternetsiz çalışma için basit önbellek. Siteyi güncelleyince sürüm numarasını artır.
const CACHE = 'butcem-v23';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Önce internetten dene (güncel sürüm gelsin), olmazsa önbellekten ver.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  // Kendi dosyalarımızda tarayıcı önbelleğini atla, GitHub'a her seferinde sor (güncelleme hemen gelsin)
  e.respondWith(
    (same ? fetch(e.request.url, {cache:'no-cache'}) : fetch(e.request))
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

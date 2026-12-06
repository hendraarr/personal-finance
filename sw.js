// v2: hanya menyimpan file aplikasi (HTML/manifest). Data order TIDAK pernah masuk cache.
const C = 'personal-finance-v13';
const FILES = ['./', './index.html', './manifest.json'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Google Apps Script, CDN, dan semua request non-GET langsung ke jaringan
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Network-first: update index.html langsung muncul; cache hanya cadangan saat offline
  e.respondWith(
    fetch(e.request)
      .then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

// Застосунок переїхав. Цей service worker лише чистить старий кеш і знімає себе,
// щоб встановлений на початковому екрані ярлик показав сторінку про переїзд.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((cs) => cs.forEach((c) => c.navigate(c.url).catch(() => {})))
  );
});

const CACHE_NAME = 'squish-sparkle-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        '/squish-sparkle-web/',
        '/squish-sparkle-web/index.html',
        '/squish-sparkle-web/manifest.json',
        '/squish-sparkle-web/icon-192.png',
        '/squish-sparkle-web/icon-512.png'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

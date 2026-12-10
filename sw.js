const CACHE_NAME = 'ariqsuvsarfi-v3';
const CACHE_URLS = [
  '/index.html',
  '/hajm.html',
  '/about.html',
  '/aloqa.html',
  '/login.html',
  '/terms.html',
  '/privacy.html',
  '/offline.html',
  '/manifest.json',
  '/icon-maskable-192.png',
  '/icon-maskable-512.png',
  '/favicon-32x32.png',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CACHE_URLS).catch(function () {
        // Agar ba'zi fayllar topilmasa ham, o'rnatishni to'xtatmaymiz
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (name) { return name !== CACHE_NAME; })
             .map(function (name) { return caches.delete(name); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // HTML sahifalar (navigatsiya so'rovlari) uchun — HAR DOIM avval tarmoqdan
  // (network-first) olamiz, shunda GitHub'ga yangi push qilingan o'zgarish
  // darhol ko'rinadi. Faqat internet bo'lmasa, keshdan ko'rsatamiz.
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then(function (response) {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(function () {
          return caches.match(event.request).then(function (cached) {
            return cached || caches.match('/offline.html');
          });
        })
    );
    return;
  }

  // Boshqa statik fayllar (rasm, manifest) uchun — kesh-first, fonda yangilash
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      const networkFetch = fetch(event.request)
        .then(function (response) {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(function () {
          return cached;
        });
      return cached || networkFetch;
    })
  );
});

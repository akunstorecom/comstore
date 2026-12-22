const CACHE_NAME = 'jakone-pwa-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './loading.html',
  './Login-dki.html',
  './manifest.json',
  './assets/css/style.css',
  './assets/js/app.js',
  './assets/images/logo-akOne-Mobile.png',
  './assets/images/loading-logo.jpeg',
  './assets/images/launchericon-192x192.png',
  './assets/images/launchericon-512x512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

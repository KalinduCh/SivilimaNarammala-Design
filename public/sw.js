
const CACHE_NAME = 'designpro-cache-v1';
const ASSETS = [
  '/',
  '/ceiling',
  '/panel-ceiling',
  '/wall-designer',
  '/cryptic-clear',
  '/globals.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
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

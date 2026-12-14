// Service Worker untuk caching offline saat di-host via HTTP/HTTPS (mis. GitHub Pages).
const CACHE_NAME = 'cpns-cat-pro-v7';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './study-guide.js',
  './app.js',
  './figural.js',
  './scratchpad.js',
  './interactive-lab.js',
  './icon.svg',
  './manifest.json',
  './data/bank.js',
  './data/materi.js',
  './data/twk-1.js',
  './data/twk-2.js',
  './data/twk-3.js',
  './data/twk-4.js',
  './data/twk-5.js',
  './data/twk-6.js',
  './data/tiu-verbal.js',
  './data/tiu-numerik.js',
  './data/tiu-figural.js',
  './data/tiu-paket5.js',
  './data/tiu-paket6.js',
  './data/tiu-paket7.js',
  './data/tiu-paket8.js',
  './data/tkp-1.js',
  './data/tkp-2.js',
  './data/tkp-3.js',
  './data/tkp-4.js',
  './data/tkp-5.js',
  './data/tkp-6.js',
  './data/tkp-7.js',
  './data/bank-10k.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

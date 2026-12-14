const CACHE_NAME = 'mykucing-cache-v2.3.1';
const APP_PREFIX = 'mykucing-cache-';
const CORE = [
  './',
  './index.html',
  './app.js?v=2.3.1',
  './manifest.json?v=2.3.1',
  './assets/mykucing-logo.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE.map(async path => {
      const request = new Request(new URL(path, self.registration.scope).href, { cache: 'reload' });
      const response = await fetch(request);
      if (!response.ok) throw new Error(`Precache failed: ${path} (${response.status})`);
      await cache.put(request, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    // Only remove older MyKucing caches. Other GitHub Pages apps may share this origin.
    await Promise.all(names.filter(name => name.startsWith(APP_PREFIX) && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const freshRequest = new Request(request, { cache: 'reload' });
        const response = await fetch(freshRequest);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match(new URL('./index.html', self.registration.scope).href));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return caches.match(new URL('./index.html', self.registration.scope).href);
    }
  })());
});

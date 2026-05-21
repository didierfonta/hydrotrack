const CACHE_NAME = 'hydrotrack-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css',
];

// Installation : mise en cache des ressources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(['/index.html', '/manifest.json']);
    })
  );
  self.skipWaiting();
});

// Activation : nettoyage des anciens caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch : offline-first pour les ressources locales
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Réseau d'abord pour les CDN externes
  if (url.origin !== location.origin) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache d'abord pour les ressources locales
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      });
    })
  );
});

// Notifications push (pour usage futur)
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'HydroTrack 💧';
  const options = {
    body: data.body || 'N\'oublie pas de boire de l\'eau !',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: 'hydration-reminder',
    renotify: true,
    vibrate: [200, 100, 200],
    actions: [
      { action: 'drink-250', title: '250 ml 🫙' },
      { action: 'drink-500', title: '500 ml 🍼' },
    ]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});

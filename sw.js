const CACHE_NAME = 'new-way-v13';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './robots.txt',
  './sitemap.xml',
  './assets/adel_avatar.png',
  './assets/favicon.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

// تثبيت عامل الخدمة وتخزين الأصول الأساسية
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// تنشيط عامل الخدمة وحذف الكاش القديم
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// التعامل مع الطلبات بذكاء (Network First لصفحات الويب، وCache First للملفات)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // استبعاد طلبات يوتيوب الخارجية من الكاش
  if (url.origin.includes('youtube.com') || url.origin.includes('googlevideo.com') || url.origin.includes('ytimg.com')) {
    return;
  }

  // 1. طلبات تصفح الويب (HTML): نبحث في الشبكة أولاً ثم الكاش أوفلاين
  if (e.request.mode === 'navigate' || e.request.destination === 'document') {
    e.respondWith(
      fetch(e.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(e.request) || caches.match('./index.html'))
    );
    return;
  }

  // 2. الملفات الثابتة (CSS, JS, Images): نبحث في الكاش أولاً للسرعة القصوى
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(e.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return networkResponse;
      });
    })
  );
});

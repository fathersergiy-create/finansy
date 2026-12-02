// Позволяет программе открываться без интернета.
// Сначала пробуем взять свежую версию с сайта, если сети нет — берём сохранённую.
// cache: 'no-cache' — всегда спрашивать сайт, не изменился ли файл
// (иначе телефон до 10 минут показывает старую версию из своей памяти).
const CACHE = 'finansy-v8';
const FILES = ['./', './index.html', './i18n.js', './app.js', './manifest.webmanifest', './icon-180.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;   // курсы валют и прочее — напрямую
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});

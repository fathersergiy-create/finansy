// Помощник, который хранит программу в памяти телефона.
// Программа всегда открывается сразу из памяти — не ждёт интернета.
// Новая версия скачивается только по кнопке «Проверить обновления»
// (Ещё → О программе): программа сама кладёт новые файлы в эту же память.
// Название CACHE больше не меняем — его знает и app.js.
const CACHE = 'finansy-app';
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
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;   // курсы валют и прочее — напрямую
  // проверка и скачивание обновления — всегда с сайта, мимо памяти
  if (url.searchParams.has('fresh') || req.cache === 'no-store' || req.cache === 'reload') return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }))
  );
});

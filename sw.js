// Keeps the app working with no signal. The network copy always wins when there is one, so updates arrive on the next open.
const CACHE = 'story-type-v3';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
// Saved one by one, so a font file that is not there does not stop the rest.
const FONTS = ['fonts/FolioBT-Book.ttf', 'fonts/Spectral-Light.ttf', 'fonts/Spectral-LightItalic.ttf'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(SHELL), ...FONTS.map(f => c.add(f).catch(() => {}))])));
});
self.addEventListener('activate', e => e.waitUntil(Promise.all([
  self.clients.claim(),
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
])));
const keep = (r, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return;
  // Font files and the photo decoder never change, so the saved copy is used first and the app opens without waiting on them.
  if (/\/(fonts|vendor)\//.test(url.pathname)) return e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res))));
  e.respondWith(fetch(r).then(res => keep(r, res)).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./'))));
});

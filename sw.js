const PREFIX = 'fx50fh-offline:' + self.registration.scope + ':';
const CACHE = PREFIX + '3cfc90fe6b767e0f';
const FILES = [
  "./",
  "assets/fx-50fh-ii-generated-transparent.png",
  "assets/fx-50fh-ii-generated-transparent.png?v=9206630d",
  "css/style.css",
  "css/style.css?v=studio-v9",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "index.html",
  "js/consts.js",
  "js/expr.js",
  "js/font.js",
  "js/format.js",
  "js/formulas.js",
  "js/keymap.js",
  "js/keymap.js?v=studio-v9",
  "js/lcd.js",
  "js/lcd.js?v=studio-v9",
  "js/machine.js",
  "js/machine.js?v=studio-v9",
  "js/main.js",
  "js/main.js?v=studio-v9",
  "js/program-catalog.generated.js",
  "js/program-catalog.generated.js?v=studio-v9",
  "js/program-codec.js",
  "js/program.js",
  "js/stats.js",
  "js/studio.js",
  "js/studio.js?v=studio-v9",
  "js/tokens.js",
  "manifest.webmanifest",
  "offline-register.js",
  "output/pdf/fx-50fh-ii-s5-program-library.pdf"
];
self.addEventListener('install', event => {
 event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map(path => new Request(new URL(path,self.registration.scope), {cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
 event.respondWith((async () => {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  if (req.mode === 'navigate') return (await cache.match(new URL('index.html',self.registration.scope))) || fetch(req);
  return fetch(req);
 })());
});
self.addEventListener('message', event => {
 if (event.data !== 'check-offline' || !event.ports[0]) return;
 event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const checks = await Promise.all(FILES.map(p=>cache.match(new URL(p,self.registration.scope))));
  event.ports[0].postMessage(checks.every(Boolean) ? 'offline-ready' : 'offline-incomplete');
 })());
});

const CACHE = 'meu-bjj-pwa-v5';
const ASSETS = ['./index.html','./skill-tree.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('meu-bjj-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));});
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if(req.mode === 'navigate') {
    event.respondWith(fetch(req).then(async res => {if(!res.ok) throw new Error('navigation unavailable'); const cache = await caches.open(CACHE); await cache.put('./index.html',res.clone()); return res;}).catch(() => caches.match('./index.html')));
    return;
  }
  if(ASSETS.some(asset => new URL(asset,self.registration.scope).href === req.url)) event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});

const CACHE = 'meu-bjj-pwa-v11';
const ASSETS = ['./index.html','./skill-tree.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('meu-bjj-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));});
self.addEventListener('fetch', event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const asset=ASSETS.find(a=>new URL(a,self.registration.scope).pathname===url.pathname);
 if(req.mode==='navigate'||asset==='./skill-tree.js'||asset==='./index.html'){
  const key=req.mode==='navigate'?'./index.html':asset;
  event.respondWith(fetch(req,{cache:'no-store'}).then(async res=>{if(!res.ok)throw new Error('Unavailable');const cache=await caches.open(CACHE);await cache.put(key,res.clone());return res;}).catch(()=>caches.match(key).then(hit=>hit||Response.error())));
 }else if(asset){event.respondWith(caches.match(asset).then(hit=>hit||fetch(req)));}
});

const CACHE='ck-v5';
const FILES=['./','./index.html','./manifest.json','./couple-192.png','./couple-512.png','./couple-maskable-512.png','./bg1.jpg','./bg2.jpg','./bg3.jpg','./bg4.jpg','./bg5.jpg','./bg6.jpg','./card1.jpg','./card2.jpg','./card3.jpg','./card4.jpg','./card5.jpg','./card6.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});

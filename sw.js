const APP='mushaf-app-v2';
const FILES=['./','index.html','manifest.json','tasmee3-192.png','tasmee3-512.png','https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/quran.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.url.endsWith('.mp3')){e.respondWith(caches.open('mushaf-audio').then(c=>c.match(r.url)).then(x=>x||fetch(r)));return}
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(APP).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'})));
});

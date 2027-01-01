// Simpan salinan aplikasi (bukan data Sheet) supaya bisa dibuka tanpa internet.
const CACHE='jurnal-v2';
const HOSTS=[self.location.host,'fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','ikon-192.png','ikon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||!HOSTS.includes(new URL(req.url).host))return;
  e.respondWith(fetch(req).then(res=>{
    if(res.ok||res.type==='opaque'){const salin=res.clone();caches.open(CACHE).then(c=>c.put(req,salin))}
    return res;
  }).catch(()=>caches.match(req,{ignoreSearch:req.mode==='navigate'}).then(r=>r||Response.error())));
});

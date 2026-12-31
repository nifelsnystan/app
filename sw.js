// Höj numret vid varje release.
const C='nn-pwa-v4';
const FILES=['./','index.html','jsQR.min.js','translations.js','yarn-chicken.html','manifest.json','icon.jpg','jspdf.umd.min.js','pdf.min.js','pdf.worker.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nn-pwa-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Nätet först, cachen när man är offline.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(res=>{
      if(res.ok&&!u.search){const kopia=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,kopia)));}
      return res;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error()))
  );
});

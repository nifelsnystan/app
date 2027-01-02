// Höj numret vid varje release.
/* === Filer att spara start === */
const C='nn-pwa-v7';
const FILES=['./','index.html','jsQR.min.js','translations.js','yarn-chicken.html','red-ut-harvan.html','tappad-maska.html','malmasken.html','forsta-snon.html','outyarn-angermanland.html','manifest.json','icon.jpg','privacy.html','jspdf.umd.min.js','pdf.min.js','pdf.worker.min.js'];
/* === Filer att spara slut === */
/* === Installera och städa start === */
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nn-pwa-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
/* === Installera och städa slut === */
/* === Hämta filer start === */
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
/* === Hämta filer slut === */

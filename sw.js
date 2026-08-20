const VERSION='v4.0.0';
const SHELL='yuri-shell-'+VERSION;
const MEDIA='yuri-media-'+VERSION;

// เบา ๆ: precache แค่ shell (ไม่กี่ KB) — ภาพ/เสียงค่อย cache ตอนใช้จริง
const SHELL_ASSETS=['./','./index.html','./style.css','./script.js','./manifest.webmanifest','./assets/icon-192.png','./assets/real-gift-order.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(SHELL_ASSETS)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k!==SHELL&&k!==MEDIA).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;

  // HTML / navigation = network-first → deploy ใหม่แล้วเห็นของใหม่ทันที
  if(req.mode==='navigate'||req.destination==='document'){
    e.respondWith(
      fetch(req).then(res=>{const copy=res.clone();caches.open(SHELL).then(c=>c.put('./index.html',copy));return res})
        .catch(()=>caches.match('./index.html').then(r=>r||caches.match('./')))
    );
    return;
  }

  // CSS / JS = network-first เพื่อให้ deploy เวอร์ชันใหม่เห็นทันทีบน iPhone/GitHub Pages
  if(req.destination==='style'||req.destination==='script'){
    e.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(SHELL).then(c=>c.put(req,copy));return res})
      .catch(()=>caches.match(req)));
    return;
  }

  // ภาพ/เสียง = cache-first แต่ cache ตอนโหลดจริง ไม่ดึงยกชุดตอน install
  e.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{
    if(res.ok&&res.type==='basic'){const copy=res.clone();caches.open(MEDIA).then(c=>c.put(req,copy))}
    return res;
  }).catch(()=>cached)));
});

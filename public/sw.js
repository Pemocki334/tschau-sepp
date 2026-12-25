// Bei jeder neuen Version die Zahl erhoehen.
const V='tschau-sepp-e146d2e5',FONTS='tschau-sepp-schriften';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
async function fonts(){const css=(await (await fetch('./')).text()).match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0].replace(/&amp;/g,'&');
  const c=await caches.open(FONTS),r=await fetch(css);if(!r.ok)return;await c.put(css,r.clone());
  const t=await r.text();for(const b of t.split('/*'))if(b.startsWith(' latin */'))for(const m of b.match(/https:[^)]+\.woff2?/g)||[])await c.add(m)}
self.addEventListener('install',e=>e.waitUntil((async()=>{await (await caches.open(V)).addAll(FILES);await fonts().catch(()=>{});await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==FONTS)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'&&u.origin===location.origin)return e.respondWith((async()=>{const c=await caches.open(V);
    try{const r=await Promise.race([fetch(q),new Promise((_,no)=>setTimeout(no,3000))]);if(r.ok&&!r.redirected)await c.put('./',r.clone());return r}catch{return (await c.match('./'))||fetch(q)}})());
  if(u.origin===location.origin)return e.respondWith(caches.match(q).then(r=>r||fetch(q)));
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(FONTS),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok)c.put(q.url,r.clone());return r})())});

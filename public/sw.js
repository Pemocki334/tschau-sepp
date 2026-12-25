// Die Version setzt build.js aus dem Inhalt der Seite.
const V='tschau-sepp-95477944',FONTS='tschau-sepp-schriften-2',KARTEN='tschau-sepp-karten-2';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const BILDER=[...Array(36).keys()].map(i=>`karten/${i}.jpg`).concat('karten/rueckseite.jpg',[0,1,2,3].map(i=>`karten/farbe-${i}.png`),['koebi','fridolin','hansueli','koenig'].map(n=>`karten/kopf-${n}.jpg`),
  ['titel.png','titel-klein.png','ruf-tschau.png','ruf-sepp.png','hand.png','hand-l.png','rahmen.png','spitze.png','leiste.jpg','gruenband.jpg','papier.jpg','vig-einst.png','vig-regeln.png','vig-liste.png'].concat(['spalier','lilien','streu','streifen','schloss'].map(n=>`tapete-${n}.jpg`)).map(n=>'bild/'+n));

async function fonts(){
  const css=(await (await fetch('./')).text()).match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0].replace(/&amp;/g,'&');
  const c=await caches.open(FONTS);if(await c.match(css))return;
  const r=await fetch(css);if(!r.ok)return;await c.put(css,r.clone());
  for(const b of (await r.text()).split('/*'))if(b.startsWith(' latin */'))for(const m of b.match(/https:[^)]+\.woff2?/g)||[])await c.add(m);
}
async function bilder(){const c=await caches.open(KARTEN);for(const x of BILDER)if(!await c.match(x))await c.add(x)}

self.addEventListener('install',e=>e.waitUntil((async()=>{
  await (await caches.open(V)).addAll(FILES);
  await bilder().catch(()=>{});await fonts().catch(()=>{});
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==V&&k!==FONTS&&k!==KARTEN)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url),hier=u.origin===location.origin;
  if(q.method!=='GET'||(hier&&u.pathname.startsWith('/api/')))return;
  // Seite: zuerst Netz, damit neue Versionen sofort ankommen; ohne Netz aus dem Speicher
  if(q.mode==='navigate'&&hier)return e.respondWith((async()=>{const c=await caches.open(V);
    try{const r=await Promise.race([fetch(q),new Promise((_,no)=>setTimeout(no,3000))]);if(r.ok&&!r.redirected)await c.put('./',r.clone());return r}
    catch(x){return (await c.match('./'))||fetch(q)}})());
  if(hier)return e.respondWith(caches.match(q).then(r=>r||fetch(q)));
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(FONTS),m=await c.match(q.url);if(m)return m;
    const r=await fetch(q);if(r.ok)c.put(q.url,r.clone());return r})());
});

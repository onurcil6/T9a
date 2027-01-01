const C="t9a-0da2a75640",V="0da2a75640",FILES=["manifest.webmanifest", "barlow-latin-400-normal.woff2", "barlow-latin-ext-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-ext-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-ext-600-normal.woff2", "barlow-condensed-latin-600-normal.woff2", "barlow-condensed-latin-ext-600-normal.woff2", "barlow-condensed-latin-700-normal.woff2", "barlow-condensed-latin-ext-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png"],PAGES=["./"];
const fresh=p=>fetch(p+"?v="+V+"-"+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r});
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(FILES),...PAGES.map(p=>fresh(p).then(r=>c.put(p,r)))])).then(()=>self.skipWaiting())));
/* replacing an older version: reload open windows so the new page shows at once */
self.addEventListener("activate",e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith("t9a-")&&x!==C);
await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
if(old.length)await Promise.all((await self.clients.matchAll({type:"window"})).map(w=>new Promise(k=>{const m=new MessageChannel(),t=setTimeout(()=>{w.navigate(w.url).catch(()=>{});k()},1500);m.port1.onmessage=()=>{clearTimeout(t);k()};w.postMessage({t9up:1},[m.port2])})))})()));
/* page: newest from the network, saved copy when offline or slow; other files: saved copy first */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
if(r.mode!=="navigate"){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
const p="./";
const net=fresh(p).then(res=>{const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(p,k)));return res});
const slow=new Promise((_,no)=>setTimeout(no,3000));
e.respondWith(Promise.race([net,slow]).catch(()=>caches.open(C).then(c=>c.match(p)).then(m=>m||net)))});
/* oyuncuya karşı: bildirim */
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(z){}e.waitUntil((async()=>{
await self.registration.showNotification(d.t||"9th Age",{body:d.x||"",icon:"icon-192.png",tag:d.tag||"t9a",renotify:true,data:{id:d.id||""}})})())});
self.addEventListener("notificationclick",e=>{e.notification.close();const id=e.notification.data&&e.notification.data.id||"";e.waitUntil((async()=>{
const w=(await self.clients.matchAll({type:"window",includeUncontrolled:true}))[0];if(w){await w.focus().catch(()=>{});w.postMessage({t9pvp:1,id});return}
await self.clients.openWindow("./#pvp"+(id?"="+id:""))})())});

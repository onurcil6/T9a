const C="t9a-5d6c68478f",FILES=["./", "manifest.webmanifest", "barlow-latin-400-normal.woff2", "barlow-latin-ext-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-ext-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-ext-600-normal.woff2", "barlow-condensed-latin-600-normal.woff2", "barlow-condensed-latin-ext-600-normal.woff2", "barlow-condensed-latin-700-normal.woff2", "barlow-condensed-latin-ext-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("t9a-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* open instantly from the phone; a new sw.js brings the next version */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(r.mode==="navigate"?"./":r)).then(m=>m||fetch(r)))});

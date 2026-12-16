// V3.0 Beta: cache only public static assets; never cache Firebase or match data.
const CACHE='perjokeran-v3-beta-static-1';
const base=new URL(self.registration.scope);
const assets=['offline.html','icon-192.png','icon-512.png','icon-maskable-512.png','manifest.webmanifest'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('perjokeran-v3-beta-static-')&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 if(req.mode==='navigate'&&(url.pathname===base.pathname||url.pathname===new URL('index.html',base).pathname)){
   e.respondWith(fetch(req,{cache:'no-store'}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(new URL('offline.html',base).href)||Response.error();}));return;
 }
 if(assets.includes(url.href))e.respondWith(caches.open(CACHE).then(async c=>await c.match(req)||fetch(req)));
});

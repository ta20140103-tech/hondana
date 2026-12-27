/* わたしの本棚：つながるときは必ず最新版を開き、つながらないときは保存した版を開く */
const C="hondana-20261227-6",A=["./","manifest.webmanifest?v=2","icon-180.png?v=2","icon-512.png?v=2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(new Request(u,{cache:"reload"}))))))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!=C&&!k.startsWith("ocr"))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
 if(r.mode=="navigate"){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match("./");const net=fetch(r.url,{cache:"no-cache"}).then(async x=>{if(x.ok)await c.put("./",x.clone());return x});
   if(!old)return net;try{return await Promise.race([net,new Promise((_,n)=>setTimeout(()=>n(Error("slow")),6000))])}catch{net.catch(()=>{});return old}})());return}
 if(/\.(png|webmanifest)$/.test(u.pathname))e.respondWith(fetch(r).catch(async()=>(await caches.match(r))||Response.error()))});

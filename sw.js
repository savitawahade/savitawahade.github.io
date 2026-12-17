const C='keylog-v28',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('/')){e.respondWith(fetch(r.url,{cache:'no-store'}).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(r,c));return n;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(r,c));return n;})));});

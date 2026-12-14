const C='keylog-v2',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Pages: network first, so updates arrive; cache when offline. Everything else: cache first.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
if(q.mode==='navigate'){e.respondWith(fetch(q).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put('index.html',c));return n;}).catch(()=>caches.match('index.html')));return;}
e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(q,c));return n;})));});

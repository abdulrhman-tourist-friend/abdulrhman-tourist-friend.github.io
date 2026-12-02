const C='sayyah-v12';
const F=['./','./index.html','./manifest.webmanifest','./money.js','./greet.js','./food.js','./food2.js','./drinks.js','./hg.js','./hgui.js','./tpui.js','./tp1.js','./tp2.js','./tp3.js','./ati1.js','./ati2.js','./ati3.js','./qa-core.js','./qa1.js','./qa2.js','./qa3.js','./qa4.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});

const C='sayyah-v121';
const F=['./','./index.html','./manifest.webmanifest','./install.html','./gate.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
const fresh=q.mode==='navigate'||/\.html?$/.test(u.pathname)||u.pathname.endsWith('/')||/\/(gate|nav|sw)\.js$/.test(u.pathname)||u.pathname.endsWith('.webmanifest');
const keep=!u.searchParams.has('t');
e.respondWith((fresh?fetch(q,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok&&keep){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});

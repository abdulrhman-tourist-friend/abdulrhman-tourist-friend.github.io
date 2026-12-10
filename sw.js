/* صاحبي المصري: كاش بسيط يخلي التطبيق يفتح من غير نت */
var C='mef-v1';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(
  caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==C&&k.indexOf('mef-')===0)return caches.delete(k)}))}).then(function(){return self.clients.claim()})
)});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u;
  try{u=new URL(r.url)}catch(x){return}
  if(u.origin!==location.origin)return;
  var isDoc=(r.mode==='navigate')||/\.html$/i.test(u.pathname);
  if(isDoc){
    e.respondWith(fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)}).catch(function(){})}
      return res;
    }).catch(function(){
      return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./app.html',{ignoreSearch:true})});
    }));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){
    if(m)return m;
    return fetch(r).then(function(res){
      if(res&&res.ok&&res.type==='basic'){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)}).catch(function(){})}
      return res;
    });
  }));
});

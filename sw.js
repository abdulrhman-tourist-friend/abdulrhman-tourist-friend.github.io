/* صاحبي المصري: كاش بسيط يخلي التطبيق يفتح من غير نت */
var C='mef-v13';
var PRE=["/gxq.js?v=20261208p", "app-bundle5.js?v=20261208q", "apple-touch-icon.png", "deeplink.js?v=20261208p", "enfix.js?v=20261209g", "hr.js?v=20261208p", "hr2.js?v=20261208p", "langfill.js?v=20261208p", "m2hrbtn.js?v=20261208p", "manifest.webmanifest", "menuorder.js?v=20261208p", "phx-anime.js?v=20261211a", "phx_blink.png?v=20261209h", "phx_laugh.png?v=20261209h", "phx_normal.png?v=20261209h", "phx_talk.png?v=20261209h", "phx_think.png?v=20261209h", "phx_wave.png?v=20261210e", "phx_wave_a.png?v=20261210e", "phx_wave_b.png?v=20261210e", "t8.js?v=20261208p", "app.html", "gps.js?v=4", "about.js?v=20261210i", "street.html?v=29", "index.html", "places.geojson", "siteinfo.json", "gov.geojson", "cty.geojson", "maplibre-gl.js", "maplibre-gl.css", "rtl-text.js"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(PRE.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))
  }).then(function(){return self.skipWaiting()}));
});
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
    e.respondWith(fetch(new Request(r,{cache:'no-store'})).then(function(res){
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

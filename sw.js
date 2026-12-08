/* self-destruct: this service worker removes itself and its caches */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(
  self.registration.unregister().then(function(){return caches.keys()}).then(function(k){
    return Promise.all(k.map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()})
)});
self.addEventListener('fetch',function(e){});

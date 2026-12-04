/* Self-updating app. Detects a new version, installs it in the background, then applies it:
   automatically when the app is opened or comes back to the foreground, or with one tap on the banner. */
(function(){var s=document.createElement('style');s.textContent='#upd{bottom:64px!important;top:auto!important;inset-inline:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%);width:max-content;max-width:94vw;box-sizing:border-box;padding:6px 12px!important;font-size:12.5px!important;line-height:1.4;border-radius:18px!important;gap:8px!important}#upd[hidden]{display:none!important}#updt{white-space:normal;text-align:center}#updb{padding:4px 10px!important;font-size:12.5px!important;flex:none}#updb:empty{display:none!important}#updv{width:54px;height:54px;border-radius:14px;object-fit:cover;flex:0 0 auto;display:block;background:#0f1a30}body.h4on #upd:not([hidden]){display:flex!important;bottom:150px!important}';document.head.appendChild(s)})();
(function(){var u=document.getElementById('upd');if(!u||u.getAttribute('data-mascot'))return;u.setAttribute('data-mascot','1');
function fb(){if(!v.parentNode)return;var i=document.createElement('img');i.id='updv';i.alt='';i.src='icon-512.png';v.parentNode.replaceChild(i,v)}
var v=document.createElement('video');v.id='updv';v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.setAttribute('preload','auto');v.setAttribute('aria-hidden','true');
var a=document.createElement('source');a.type='video/webm';a.src='upd-mascot.webm';
var b=document.createElement('source');b.type='video/mp4';b.src='upd-mascot.mp4';
v.appendChild(a);v.appendChild(b);
v.addEventListener('error',fb,true);
u.insertBefore(v,u.firstChild);
setTimeout(function(){if(v.parentNode&&v.readyState===0)fb()},4000);
try{v.play().catch(function(){})}catch(e){}
try{new MutationObserver(function(){try{if(u.hidden){v.pause()}else{v.play().catch(function(){})}}catch(e){}}).observe(u,{attributes:true,attributeFilter:['hidden']})}catch(e){}
})();
(function(){
var V=window.APPV,pending=null,applying=false,lastCheck=0,hiddenAt=0;
var CR={ar:'تحديث من المطور عبد الرحمن هاني: فيه نسخة جديدة جاهزة 🎉',en:'Update from developer Abdelrahman Hani: a new version is ready 🎉'};
var BT={ar:'حدّث دلوقتي',en:'Update now'},WT={ar:'جاري التحديث... تحديث من المطور عبد الرحمن هاني',en:'Updating... Update from developer Abdelrahman Hani'},DN={ar:'تحديث من المطور عبد الرحمن هاني: التطبيق اتحدّث لآخر نسخة 🎉',en:'Update from developer Abdelrahman Hani: the app is now on the latest version 🎉'},mode='';
function lang(){try{return typeof L!=='undefined'&&L==='en'?'en':'ar'}catch(e){return 'ar'}}
function banner(txt,btn,hide){var u=document.getElementById('upd'),t=document.getElementById('updt'),b=document.getElementById('updb');if(!u||!t||!b)return;t.textContent=txt;b.textContent=btn;b.disabled=!!hide;u.hidden=false}
function show(){mode='';var l=lang();banner(CR[l],BT[l],false);
 try{clearTimeout(window.__updT);window.__updT=setTimeout(function(){var u=document.getElementById('upd');if(u&&!applying&&mode===''){u.hidden=true}},8000)}catch(e){}
 try{if(window.BELL&&window.BELL.add)window.BELL.add('upd-'+pending,{ar:'تحديث جديد 🎉',en:'New update 🎉'},{ar:CR.ar,en:CR.en},null)}catch(e){}}
function regUpdate(){if(!('serviceWorker' in navigator))return Promise.resolve(null);
 return navigator.serviceWorker.getRegistration().then(function(r){if(!r)return null;return r.update().then(function(){return r}).catch(function(){return r})}).catch(function(){return null})}
function apply(){if(applying)return;applying=true;var l=lang();banner(WT[l],'',true);
 try{sessionStorage.setItem('updTry',pending||'1')}catch(e){}
 var done=false;function go(){if(done)return;done=true;
  setTimeout(function(){location.reload()},2500)}
 if('serviceWorker' in navigator){navigator.serviceWorker.addEventListener('controllerchange',function(){setTimeout(go,150)});
  regUpdate().then(function(r){if(r&&r.waiting)r.waiting.postMessage('skip');setTimeout(go,9000)})}else go()}
function check(force,auto){var now=Date.now();if(!force&&now-lastCheck<60000)return;lastCheck=now;
 fetch('version.json?v='+now,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
  if(!j||!j.v||j.v===V){var u=document.getElementById('upd');if(u&&!applying&&mode!=='done')u.hidden=true;return}
  pending=j.v;show();
  var tried=null;try{tried=sessionStorage.getItem('updTry')}catch(e){}
  regUpdate();
  if(auto&&tried!==pending)apply()}).catch(function(){})}
document.getElementById('updb')&&(document.getElementById('updb').onclick=function(){if(mode==='done'){var u=document.getElementById('upd');if(u)u.hidden=true;mode='';return}apply()});
(function(){var seen=null;try{seen=localStorage.getItem('seenV');localStorage.setItem('seenV',V)}catch(e){}
 if(seen&&seen!==V){var go2=function(){if(applying||pending)return;mode='done';var l=lang();banner(DN[l],'✓',false);try{if(window.BELL&&window.BELL.add)window.BELL.add('upd-done-'+V,{ar:'تحديث جديد 🎉',en:'New update 🎉'},{ar:DN.ar,en:DN.en},null)}catch(e){}setTimeout(function(){if(mode==='done'){var u=document.getElementById('upd');if(u)u.hidden=true;mode=''}},5000)};addEventListener('load',function(){setTimeout(go2,800)})}})();
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){})}catch(e){}}
addEventListener('load',function(){setTimeout(function(){check(true,true)},1500)});
document.addEventListener('visibilitychange',function(){if(document.hidden){hiddenAt=Date.now();return}
 var away=hiddenAt?Date.now()-hiddenAt:0;check(true,away>10000)});
setInterval(function(){if(!document.hidden)check(false,false)},30*60000);
window.UPD={check:function(){check(true,false)},apply:apply};
})();

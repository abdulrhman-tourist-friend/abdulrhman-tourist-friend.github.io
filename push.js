/* ===== OneSignal web push: friendly pre-prompt, then the browser prompt ===== */
(function(){
var APP='8d91dac6-1b81-437d-b1e8-782a7ec1e6d8',DK='pushdismiss',CR_AR='تحديث من المطور عبد الرحمن هاني',CR_EN='Update from developer Abdelrahman Hani';
function ar(){return typeof L!=='undefined'&&L==='ar'}
var ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
if(!('serviceWorker' in navigator)||!('Notification' in window)||!window.isSecureContext)return;
if(ios&&!standalone)return;
var OS=null,ready=false;
window.OneSignalDeferred=window.OneSignalDeferred||[];
window.OneSignalDeferred.push(async function(O){
 try{
  await O.init({appId:APP,serviceWorkerPath:'push/onesignal/OneSignalSDKWorker.js',serviceWorkerParam:{scope:'/push/onesignal/'},allowLocalhostAsSecureOrigin:false,notifyButton:{enable:false},promptOptions:{}});
  OS=O;ready=true;window.PUSHDBG={os:function(){return OS}};
  O.Notifications.addEventListener('foregroundWillDisplay',function(e){try{var n=e.notification||{},t=n.title||'',b=n.body||'';
   if(window.BELL&&(t||b)){var cr=/عبد الرحمن هاني|Abdelrahman Hani/.test(t+' '+b);
    window.BELL.add('push'+(n.notificationId||Date.now()),{ar:cr?t:CR_AR+(t?': '+t:''),en:cr?t:CR_EN+(t?': '+t:'')},{ar:b,en:b})}}catch(x){}});
  O.Notifications.addEventListener('click',function(e){try{var n=e.notification||{},t=n.title||'',b=n.body||'';
   if(window.BELL&&(t||b)){var cr=/عبد الرحمن هاني|Abdelrahman Hani/.test(t+' '+b);
    window.BELL.add('push'+(n.notificationId||Date.now()),{ar:cr?t:CR_AR+(t?': '+t:''),en:cr?t:CR_EN+(t?': '+t:'')},{ar:b,en:b})}}catch(x){}});
  O.Notifications.addEventListener('permissionChange',function(){hide()});
  schedule();
 }catch(e){try{console.log('push init failed')}catch(x){}}
});
var s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;s.onerror=function(){};document.head.appendChild(s);
var box=null;
function hide(){if(box){box.remove();box=null}}
function dismissed(){try{var t=+localStorage.getItem(DK)||0;return t&&Date.now()-t<7*86400000}catch(e){return false}}
function show(){
 if(box||!ready||dismissed())return;
 if(Notification.permission!=='default')return;
 try{if(OS.User.PushSubscription.optedIn)return}catch(e){}
 box=document.createElement('div');box.id='pushask';box.setAttribute('role','dialog');
 var st=document.createElement('style');st.textContent='#pushask{position:fixed;left:12px;right:12px;bottom:72px;z-index:70;background:#fffaf0;border:2px solid #c9b27a;border-radius:16px;padding:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);color:#14213d;font-size:15px;line-height:1.6;text-align:start}#pushask p{margin:0 0 10px}#pushask button{font:inherit;border-radius:999px;padding:8px 16px;margin-inline-end:8px;cursor:pointer;border:1px solid #8b5e00}#pushask .y{background:#8b5e00;color:#fff}#pushask .n{background:#fff;color:#8b5e00}';
 box.appendChild(st);
 var p=document.createElement('p');p.textContent=ar()?'🔔 تحب توصلك إشعارات لما أضيف حاجات جديدة في صاحبي المصري؟ هتوصلك من المطور عبد الرحمن هاني، ومش هنكتر عليك.':'🔔 Want a heads up when I add new things to My Egyptian Friend? They come from the developer, Abdelrahman Hani, and not too often.';
 var y=document.createElement('button');y.type='button';y.className='y';y.textContent=ar()?'أيوه، فعّلها':'Yes, turn them on';
 var n=document.createElement('button');n.type='button';n.className='n';n.textContent=ar()?'مش دلوقتي':'Not now';
 y.onclick=function(){hide();try{OS.Notifications.requestPermission()}catch(e){}};
 n.onclick=function(){try{localStorage.setItem(DK,String(Date.now()))}catch(e){}hide()};
 box.append(p,y,n);document.body.appendChild(box);
}
function schedule(){
 var opens=0;try{opens=(JSON.parse(localStorage.getItem('bellmeta')||'{}').opens)||0}catch(e){}
 setTimeout(show,opens>=2?25000:120000);
}
window.PUSH={ask:function(){try{localStorage.removeItem(DK)}catch(e){}show()},state:function(){return {ready:ready,perm:Notification.permission}}};
})();

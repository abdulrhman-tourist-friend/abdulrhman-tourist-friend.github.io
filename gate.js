/*gate*/(function(){try{
var L=location,ls=localStorage,ss=sessionStorage,ua=navigator.userAgent||'';
if(/[?&]dev=abdo-dev-2468(&|$)/.test(L.search))ls.setItem('sayyah_dev','1');
if(/[?&]dev=off(&|$)/.test(L.search))ls.removeItem('sayyah_dev');
/* maintenance mode: single flag. MAINT_ON=false brings the app back for everyone */
var MAINT_ON=true;
var ALLOW_PUSH=['3218251c-277f-45f8-9ac9-3a7f07b09b21'];
if(MAINT_ON&&ls.getItem('sayyah_dev')!=='1'){
document.documentElement.classList.add('mnt');
var st=document.createElement('style');
st.textContent='html.mnt body>*:not(#mntx){display:none!important}html.mnt,html.mnt body{background:#081430}';
(document.head||document.documentElement).appendChild(st);
var mk=function(){try{if(!document.body||document.getElementById('mntx'))return;var d=document.createElement('div');d.id='mntx';
d.setAttribute('style','position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;background:radial-gradient(1100px 700px at 50% -8%,#1d3160 0,#0b1a3a 62%,#081430 100%) fixed;color:#f4ead0;font-family:inherit');
d.innerHTML='<div style="font-size:60px;line-height:1">\u{1F6E0}\uFE0F</div><div style="font-size:26px;font-weight:800;color:#f4c95d;margin:14px 0 4px">صاحبي المصري</div><div dir="rtl" style="font-size:20px;font-weight:700;margin:10px 0 4px">التطبيق بيتجدد 🔨</div><div dir="rtl" style="font-size:16px;color:#e8d9a8;max-width:320px;line-height:1.9">بنجهزلك تجربة أحلى بكثير. هنرجعلكم قريب جدا، مستنيينك!</div><div dir="ltr" style="font-size:13px;color:#9aa7c7;margin-top:16px;max-width:320px;line-height:1.7">My Egyptian Friend is getting a fresh new look. Back very soon!</div>';
document.body.appendChild(d)}catch(e){}};
if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk);
var un=function(){try{ls.setItem('sayyah_dev','1');location.reload()}catch(e){}};
try{window.OneSignalDeferred=window.OneSignalDeferred||[];window.OneSignalDeferred.push(function(O){try{if(O&&O.User&&O.User.PushSubscription&&ALLOW_PUSH.indexOf(O.User.PushSubscription.id)>-1)un()}catch(e){}})}catch(e){}
var t0=Date.now();var iv=setInterval(function(){try{var O=window.OneSignal;if(O&&O.User&&O.User.PushSubscription&&ALLOW_PUSH.indexOf(O.User.PushSubscription.id)>-1){clearInterval(iv);un()}}catch(e){}if(Date.now()-t0>20000)clearInterval(iv)},700);
return;
}
var mm=function(s){try{return matchMedia(s).matches}catch(e){return false}};
var tw=/^android-app:\/\//.test(document.referrer);
if(tw)ss.setItem('sayyah_twa','1');
var ok=mm('(display-mode: standalone)')||mm('(display-mode: fullscreen)')||mm('(display-mode: minimal-ui)')||navigator.standalone===true||tw||ss.getItem('sayyah_twa')==='1'||/; wv\)/.test(ua)||!!window.Capacitor||ls.getItem('sayyah_dev')==='1';
if(ok)return;
window.stop();L.replace('install.html');
}catch(e){}})();

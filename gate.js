/*gate*/(function(){try{
var L=location,ls=localStorage,ss=sessionStorage,ua=navigator.userAgent||'';
if(/[?&]dev=abdo-dev-2468(&|$)/.test(L.search))ls.setItem('sayyah_dev','1');
if(/[?&]dev=off(&|$)/.test(L.search))ls.removeItem('sayyah_dev');
var mm=function(s){try{return matchMedia(s).matches}catch(e){return false}};
var tw=/^android-app:\/\//.test(document.referrer);
if(tw)ss.setItem('sayyah_twa','1');
var ok=mm('(display-mode: standalone)')||mm('(display-mode: fullscreen)')||mm('(display-mode: minimal-ui)')||navigator.standalone===true||tw||ss.getItem('sayyah_twa')==='1'||/; wv\)/.test(ua)||!!window.Capacitor||ls.getItem('sayyah_dev')==='1';
if(ok)return;
window.stop();L.replace('install.html');
}catch(e){}})();

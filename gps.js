/* الموقع: كارت في الإعدادات فيه مفتاح تشغيل وإيقاف للموقع */
(function(){
var KEY='mefLoc';
function ar(){return !(typeof L!=='undefined'&&L&&String(L).slice(0,2)==='en')}
function st(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function setSt(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function send(cmd){var f=document.getElementById('m2sfr');if(f&&f.contentWindow){try{f.contentWindow.postMessage({mefLocCmd:cmd},'*')}catch(e){}}}
var wid=null;
function watch(){
 if(wid!=null||!navigator.geolocation)return;
 try{wid=navigator.geolocation.watchPosition(function(){},function(){},{enableHighAccuracy:true,maximumAge:20000,timeout:20000})}catch(e){}
}
function unwatch(){if(wid!=null&&navigator.geolocation){try{navigator.geolocation.clearWatch(wid)}catch(e){}}wid=null}
function paint(){
 var on=st()==='1',a=ar();
 var b=document.getElementById('gpsb'),s=document.getElementById('gpss'),w=document.getElementById('gpssw');
 if(b)b.textContent=a?'الموقع (GPS)':'Location (GPS)';
 if(s)s.textContent=a?(on?'مفعل':'مطفي'):(on?'On':'Off');
 if(w){if(on)w.classList.add('on');else w.classList.remove('on')}
}
function on(){setSt('1');paint();watch();send('on')}
function off(){setSt('0');paint();unwatch();send('off')}
function toggle(){
 if(st()==='1'){off();return}
 if(!navigator.geolocation){off();return}
 navigator.geolocation.getCurrentPosition(function(){on()},function(e){
  if(e&&e.code===1){off()}else{on()}
 },{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
}
function build(){
 var box=document.getElementById('m2set');if(!box)return;
 if(document.getElementById('gpsr'))return;
 var rows=[].slice.call(box.querySelectorAll('.m2r')),anchor=null;
 rows.forEach(function(r){
  var b=r.querySelector('.tx b');if(!b)return;
  var v=b.textContent.trim();
  if(v==='الصوت'||v==='Sound'||v==='Audio')anchor=r;
 });
 var row=document.createElement('div');
 row.className='m2r';row.id='gpsr';row.style.cursor='pointer';
 row.innerHTML='<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:22px;height:22px;display:block"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"></path><circle cx="12" cy="10" r="2.6"></circle></svg></div><div class="tx"><b id="gpsb"></b><span id="gpss"></span></div><div class="m2sw" id="gpssw"><i></i></div>';
 row.onclick=toggle;
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(row,anchor.nextSibling);
 else box.appendChild(row);
 paint();
}
window.addEventListener('message',function(e){
 var d=e.data||{};
 if(d.mefLoc==='on'){setSt('1');paint()}
 else if(d.mefLoc==='denied'){setSt('0');paint()}
});
document.addEventListener('langchange',paint);
function tick(){build();paint()}
tick();setInterval(tick,1500);
window.__gps={toggle:toggle,paint:paint,st:st,off:off};
})();

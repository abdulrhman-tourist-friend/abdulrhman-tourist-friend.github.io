/* الموقع: كارت في الإعدادات فيه مفتاح تشغيل وإيقاف للموقع + رسالة واضحة لو المتصفح قافل الإذن */
(function(){
var KEY='mefLoc';
function ar(){return !(typeof L!=='undefined'&&L&&String(L).slice(0,2)==='en')}
function st(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function setSt(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function send(cmd){var f=document.getElementById('m2sfr');if(f&&f.contentWindow){try{f.contentWindow.postMessage({mefLocCmd:cmd},'*')}catch(e){}}}
var wid=null,gen=0,pending=false;
function watch(){
 if(wid!=null||!navigator.geolocation)return;
 try{wid=navigator.geolocation.watchPosition(function(){},function(){},{enableHighAccuracy:true,maximumAge:20000,timeout:20000})}catch(e){}
}
function unwatch(){if(wid!=null&&navigator.geolocation){try{navigator.geolocation.clearWatch(wid)}catch(e){}}wid=null}
function msg(txt){
 var m=document.getElementById('gpsmsg');
 if(!m){
  var css=document.createElement('style');
  css.textContent='#gpsmsg{position:fixed;left:50%;transform:translateX(-50%);bottom:96px;max-width:86vw;background:#14213d;color:#fffaf0;padding:12px 16px;border-radius:14px;font:600 14px/1.75 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;z-index:2147482400;box-shadow:0 10px 28px rgba(0,0,0,.35);display:none;text-align:start}'
  +'#gpsmsg.on{display:block}';
  document.head.appendChild(css);
  m=document.createElement('div');m.id='gpsmsg';m.setAttribute('role','alert');
  document.body.appendChild(m);
  m.addEventListener('click',function(){m.classList.remove('on')});
 }
 m.textContent=txt;m.classList.add('on');
 clearTimeout(m._t);m._t=setTimeout(function(){m.classList.remove('on')},11000);
}
function blocked(){msg(ar()?'الموقع مقفول من إعدادات المتصفح، افتح إعدادات الموقع في المتصفح واسمح للموقع':'Location is blocked in your browser settings. Open the site settings in your browser and allow location.')}
function nofix(){msg(ar()?'مش قادرين نحدد مكانك دلوقتي، جرب تاني بعد شوية':'We could not get your location right now. Try again in a moment.')}
function done(){msg(ar()?'تم تفعيل الموقع، هتلاقي النقطة الزرقا على الخريطة':'Location is on. You will see the blue dot on the map.')}
function paint(){
 var on=st()==='1',a=ar();
 var b=document.getElementById('gpsb'),s=document.getElementById('gpss'),w=document.getElementById('gpssw');
 if(b)b.textContent=a?'الموقع (GPS)':'Location (GPS)';
 if(s){
  var v;
  if(pending)v=a?'بيحدد الموقع...':'Locating...';
  else if(on)v=a?'مفعل':'On';
  else v=a?'مطفي':'Off';
  s.textContent=v;
 }
 if(w){if(on&&!pending)w.classList.add('on');else w.classList.remove('on')}
}
function on(){setSt('1');pending=false;paint();watch();send('on')}
function off(){gen++;pending=false;setSt('0');paint();unwatch();send('off')}
function toggle(){
 if(pending){off();return}
 if(st()==='1'){off();return}
 if(!navigator.geolocation){off();blocked();return}
 pending=true;paint();
 var g=++gen;
 navigator.geolocation.getCurrentPosition(function(){
  if(g!==gen)return;
  on();done();
 },function(e){
  if(g!==gen)return;
  pending=false;
  var c=e&&e.code;
  if(c===1){off();blocked()}
  else{off();nofix()}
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
 row.className='m2r';row.id='gpsr';row.style.cursor='pointer';row.setAttribute('role','button');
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
window.__gps={toggle:toggle,paint:paint,st:st,off:off,msg:msg,isPending:function(){return pending}};
})();

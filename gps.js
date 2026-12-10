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
function ensure(){
 var m=document.getElementById('gpsmsg');
 if(m)return m;
 var css=document.createElement('style');
 css.textContent='#gpsmsg{position:fixed;left:50%;transform:translateX(-50%);bottom:96px;width:min(86vw,420px);background:#14213d;color:#fffaf0;padding:14px 16px;border-radius:16px;font:600 14px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;z-index:2147482400;box-shadow:0 12px 30px rgba(0,0,0,.45);display:none;text-align:start;border:1px solid rgba(201,150,43,.55)}'
 +'#gpsmsg.on{display:block}'
 +'#gpsmsg .gt{font:800 15px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:#ffe08a;margin:0 0 6px}'
 +'#gpsmsg .gx{font:600 13.5px/1.8 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:#f4ecd8;margin:0 0 10px}'
 +'#gpsmsg button{display:block;width:100%;min-height:46px;border:0;border-radius:12px;background:#c9962b;color:#14213d;font:800 15px/1.5 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;cursor:pointer}'
 +'#gpsmsg button:active{filter:brightness(.94)}'
 +'#gpsmsg .gy{font:600 12px/1.8 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:#cdbf9a;margin:9px 0 0}';
 document.head.appendChild(css);
 m=document.createElement('div');m.id='gpsmsg';m.setAttribute('role','alert');
 document.body.appendChild(m);
 return m;
}
function hide(){var m=document.getElementById('gpsmsg');if(m)m.classList.remove('on')}
function note(txt){
 var m=ensure();
 m.innerHTML='<div class="gx">'+txt+'</div>';
 m.classList.add('on');
 clearTimeout(m._t);m._t=setTimeout(hide,9000);
}
function openSettings(){
 try{
  var ua=navigator.userAgent||'';
  var url='';
  if(/Android/i.test(ua))url='intent://settings/content/location#Intent;package=com.android.chrome;scheme=chrome;end';
  if(url){
   var a=document.createElement('a');a.href=url;a.style.display='none';
   document.body.appendChild(a);a.click();
   setTimeout(function(){try{a.parentNode.removeChild(a)}catch(e){}},1500);
  }
 }catch(e){}
}
function blocked(){
 var a=ar();
 var m=ensure();
 m.innerHTML='<div class="gt">'+(a?'الموقع مقفول':'Location is blocked')+'</div>'
  +'<div class="gx">'+(a?'المتصفح قافل إذن الموقع للتطبيق، محتاج تسمحله مرة واحدة عشان النقطة الزرقا تشتغل.':'Your browser is blocking location for this app. Allow it once so the blue dot works.')+'</div>'
  +'<button type="button" id="gpsopen">'+(a?'افتح إعدادات الموقع':'Open location settings')+'</button>'
  +'<div class="gy">'+(a?'أو من علامة القفل جنب عنوان الموقع: إعدادات الموقع ← السماح':'Or tap the lock icon next to the address: Site settings, then Allow')+'</div>';
 m.classList.add('on');
 var b=document.getElementById('gpsopen');
 if(b)b.onclick=openSettings;
}
function nofix(){note(ar()?'مش قادرين نحدد مكانك دلوقتي، جرب تاني بعد شوية':'We could not get your location right now. Try again in a moment.')}
function done(){note(ar()?'تم تفعيل الموقع، هتلاقي النقطة الزرقا على الخريطة':'Location is on. You will see the blue dot on the map.')}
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
window.__gps={toggle:toggle,paint:paint,st:st,off:off,isPending:function(){return pending}};
})();

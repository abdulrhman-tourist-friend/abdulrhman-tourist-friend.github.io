/* عن التطبيق: كارت في القائمة وشاشة بهوية التطبيق الغامقة والذهبي */
(function(){
var VER='20261211a';
var built=false;
function ar(){return !(typeof L!=='undefined'&&L&&String(L).slice(0,2)==='en')}
var T={
 ar:{title:'عن التطبيق',name:'صاحبي المصري',sub:'دليلك السياحي في مصر',
  desc:'تعرف منه على الأماكن الأثرية، وتخطط يومك، وتسأل أي حاجة عن السياحة في مصر.',
  dev:'Developer',devName:'Abdulrhman Hani',devRole:'مطور التطبيق',
  wa:'تواصل مع المطور على واتساب',ver:'الإصدار ',
  copy:'© 2026 عبد الرحمن هاني · جميع الحقوق محفوظة',card:'ℹ️ عن التطبيق'},
 en:{title:'About',name:'My Egyptian Friend',sub:'Your tour guide in Egypt',
  desc:'Find ancient sites, plan your day, and ask anything about travelling in Egypt.',
  dev:'Developer',devName:'Abdulrhman Hani',devRole:'App developer',
  wa:'Message the developer on WhatsApp',ver:'Version ',
  copy:'© 2026 Abdulrhman Hani · All rights reserved',card:'ℹ️ About'}
};
function t(){return ar()?T.ar:T.en}
function txt(){
 try{
  var d=t();
  function set(id,v){var e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v}
  set('abtb',d.card);set('abtptt',d.title);set('abtname',d.name);set('abtsub',d.sub);
  set('abtdesc',d.desc);set('abtdevl',d.dev);set('abtdevn',d.devName);set('abtdevr',d.devRole);
  set('abtwat',d.wa);set('abtver',d.ver+VER);set('abtcp',d.copy);
 }catch(e){}
}
function open(){try{txt();document.getElementById('abtp').classList.add('on')}catch(e){}}
function build(){
 if(built)return;
 var tools=document.getElementById('tools');
 if(!tools)return;
 if(!document.getElementById('abtp')){
  var css=document.createElement('style');
  css.textContent=
  '#abtp{position:fixed;inset:0;z-index:2147483300;background:#0b1a3a;display:none;flex-direction:column;color:#fffaf0}'+
  '#abtp.on{display:flex}'+
  '#abtpt{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#14213d;color:#ffe08a;padding:12px 16px;font:700 18px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;border-bottom:1px solid rgba(201,150,43,.45)}'+
  '#abtpt button{background:none;border:0;color:#ffe08a;font-size:20px;line-height:1;cursor:pointer;padding:6px}'+
  '#abtpb{flex:1;overflow-y:auto;padding:22px 16px 100px;background:linear-gradient(180deg,#0b1a3a 0%,#14305f 60%,#c9962b 170%)}'+
  '#abtpb .abw{max-width:560px;margin:0 auto;text-align:center}'+
  '#abtpb .ablogo{width:96px;height:96px;border-radius:24px;border:2px solid #c9962b;box-shadow:0 10px 26px rgba(0,0,0,.45);margin:4px auto 14px;display:block;background:#14213d}'+
  '#abtpb .abn{font:800 30px/1.3 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#ffe08a;margin:0 0 6px;letter-spacing:.2px}'+
  '#abtpb .abs{font:600 15px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#e8d9ae;margin:0 0 18px}'+
  '#abtpb .abc{background:rgba(255,255,255,.06);border:1px solid rgba(201,150,43,.4);border-radius:16px;padding:14px 16px;margin:0 0 14px;font:400 15px/1.85 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#f4ecd8;text-align:start}'+
  '#abtpb .abdev{background:rgba(201,150,43,.12);border:1px solid rgba(201,150,43,.6)}'+
  '#abtpb .abl{display:block;font:700 12.5px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#c9962b;margin:0 0 6px;letter-spacing:.6px}'+
  '#abtpb .abv{display:block;font:800 24px/1.35 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#fffaf0;margin:0 0 2px}'+
  '#abtpb .abvr{display:block;font:600 13.5px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#e8d9ae}'+
  '#abtpb a.abwa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;border-radius:16px;background:#25d366;color:#08331b;text-decoration:none;font:800 16px/1.5 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;margin:6px 0 0;box-shadow:0 8px 20px rgba(0,0,0,.35)}'+
  '#abtpb a.abwa:active{filter:brightness(.94)}'+
  '#abtpb a.abwa svg{flex:0 0 auto}'+
  '#abtpb .abft{margin:24px 0 0;font:600 12px/1.9 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#cdbf9a}'+
  '#abtpb .abft span{display:block}';
  document.head.appendChild(css);
  var p=document.createElement('div');
  p.id='abtp';p.setAttribute('role','dialog');
  p.innerHTML='<div id="abtpt"><span id="abtptt"></span><button id="abtpx" type="button" aria-label="close">\u2715</button></div>'+
  '<div id="abtpb"><div class="abw">'+
  '<img class="ablogo" src="icon-192.png" alt="">'+
  '<p class="abn" id="abtname"></p><p class="abs" id="abtsub"></p>'+
  '<div class="abc" id="abtdesc"></div>'+
  '<div class="abc abdev"><span class="abl" id="abtdevl"></span><span class="abv" id="abtdevn"></span><span class="abvr" id="abtdevr"></span></div>'+
  '<a class="abwa" id="abtwa" href="https://wa.me/201271806069" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="#ffffff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg><span id="abtwat"></span></a>'+
  '<div class="abft"><span id="abtver"></span><span id="abtcp"></span></div>'+
  '</div></div>';
  document.body.appendChild(p);
  document.getElementById('abtpx').onclick=function(){p.classList.remove('on')};
  document.addEventListener('keydown',function(e){if(e.key==='Escape')p.classList.remove('on')});
  p.addEventListener('click',function(e){if(e.target===p)p.classList.remove('on')});
 }
 if(!document.getElementById('abtb')){
  var btn=document.createElement('button');
  btn.id='abtb';btn.type='button';
  var shb=document.getElementById('shb');
  if(shb&&shb.parentElement===tools)tools.insertBefore(btn,shb);else tools.appendChild(btn);
  btn.onclick=open;
 }
 built=true;
 txt();
 wire();
}
function wire(){
 try{
  var rows=[].slice.call(document.querySelectorAll('#m2set .m2r'));
  for(var i=0;i<rows.length;i++){
   var r=rows[i];var b=r.querySelector('.tx b');if(!b)continue;
   var v=b.textContent.trim();
   if((v==='عن التطبيق'||v==='About')&&!r.getAttribute('data-abt')){
    r.setAttribute('data-abt','1');r.style.cursor='pointer';
    r.onclick=open;
   }
  }
 }catch(e){}
}
function later(){build();wire();setInterval(function(){build();wire()},1500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
document.addEventListener('langchange',function(){txt()});
})();

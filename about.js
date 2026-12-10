/* عن التطبيق: كارت في القائمة + شاشة فيها اسم التطبيق والمطور وزرار واتساب */
(function(){
var built=false;
function ar(){return !(typeof L!=='undefined'&&L&&String(L).slice(0,2)==='en')}
function txt(){try{
 var a=ar();
 function set(id,v){var e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v}
 set('abtb',a?'\u2139\uFE0F عن التطبيق':'\u2139\uFE0F About');
 set('abtptt',a?'عن التطبيق':'About');
 set('abtname',a?'صاحبي المصري':'My Egyptian Friend');
 set('abtsub',a?'دليلك السياحي في مصر':'Your tour guide in Egypt');
 set('abtdesc',a?'تعرف منه على الأماكن الأثرية، وتخطط يومك، وتسأل أي حاجة عن السياحة في مصر.':'Find ancient sites, plan your day, and ask anything about travelling in Egypt.');
 set('abtdevl',a?'المطور':'Developer');
 set('abtwat',a?'تواصل مع المطور على واتساب':'Message the developer on WhatsApp');
}catch(e){}}
function boot(){try{
 if(built)return;
 var tools=document.getElementById('tools');
 if(!tools)return;
 if(!document.getElementById('abtp')){
  var css=document.createElement('style');
  css.textContent='#abtp{position:fixed;inset:0;z-index:2147482000;background:#fffaf0;display:none;flex-direction:column}'+
  '#abtp.on{display:flex}'+
  '#abtpt{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#14213d;color:#ffe08a;padding:10px 16px;font:700 18px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif}'+
  '#abtpt button{background:none;border:0;color:#ffe08a;font-size:20px;line-height:1;cursor:pointer;padding:6px}'+
  '#abtpb{flex:1;overflow-y:auto;padding:18px 16px 28px}'+
  '#abtpb .abw{max-width:560px;margin:0 auto}'+
  '#abtpb .abn{font:800 24px/1.4 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#14213d;margin:0 0 4px}'+
  '#abtpb .abs{font:600 15px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#6b6250;margin:0 0 16px}'+
  '#abtpb .abc{background:#fff;border:1px solid #e6d3a3;border-radius:14px;padding:14px 16px;margin:0 0 12px;font:400 15px/1.8 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#2b2b2b}'+
  '#abtpb .abl{display:block;font:700 13px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#8a7a52;margin:0 0 4px}'+
  '#abtpb .abv{font:800 17px/1.6 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;color:#14213d}'+
  '#abtpb a.abwa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;border-radius:14px;background:#25d366;color:#08331b;text-decoration:none;font:800 16px/1.5 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;margin:4px 0 0}'+'#abtpb a.abwa svg{flex:0 0 auto}'+
  '#abtpb a.abwa:active{filter:brightness(.95)}';
  document.head.appendChild(css);
  var p=document.createElement('div');
  p.id='abtp';p.setAttribute('role','dialog');
  p.innerHTML='<div id="abtpt"><span id="abtptt"></span><button id="abtpx" type="button" aria-label="close">\u2715</button></div>'+
  '<div id="abtpb"><div class="abw">'+
  '<p class="abn" id="abtname"></p><p class="abs" id="abtsub"></p>'+
  '<div class="abc" id="abtdesc"></div>'+
  '<div class="abc"><span class="abl" id="abtdevl"></span><span class="abv">عبد الرحمن هاني</span></div>'+
  '<a class="abwa" id="abtwa" href="https://wa.me/201271806069" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="#ffffff" d="M12 3C6.9 3 3 6.4 3 10.6c0 2.3 1.2 4.4 3.2 5.8-.1 1.3-.6 2.6-1.4 3.7 1.6-.2 3.1-.8 4.4-1.7 1 .3 1.9.4 2.8.4 5.1 0 9-3.4 9-7.6S17.1 3 12 3z"/></svg><span id="abtwat"></span></a>'+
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
  btn.onclick=function(){txt();document.getElementById('abtp').classList.add('on')};
 }
 built=true;
 txt();
 wire();
}catch(e){}}
function wire(){
 try{
  var rows=[].slice.call(document.querySelectorAll("#m2set .m2r"));
  for(var i=0;i<rows.length;i++){
   var r=rows[i];var b=r.querySelector(".tx b");if(!b)continue;
   var v=b.textContent.trim();
   if((v==="عن التطبيق"||v==="About")&&!r.getAttribute("data-abt")){
    r.setAttribute("data-abt","1");r.style.cursor="pointer";
    r.onclick=function(){try{txt();document.getElementById("abtp").classList.add("on")}catch(e){}};
   }
  }
 }catch(e){}
}
function later(){boot();wire();setInterval(function(){boot();wire()},1500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
document.addEventListener('langchange',function(){built=false;boot()});
})();

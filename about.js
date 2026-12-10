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
  '<a class="abwa" id="abtwa" href="https://wa.me/201271806069" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="#ffffff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg><span id="abtwat"></span></a>'+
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

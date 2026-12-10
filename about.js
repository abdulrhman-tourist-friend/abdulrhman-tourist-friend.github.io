/* «عن التطبيق»: كارت في القائمة + شاشة فيها اسم التطبيق والمطور وزرار واتساب */
(function(){try{
var tools=document.getElementById('tools');
if(!tools||document.getElementById('abtb'))return;
function ar(){return !(typeof L!=='undefined'&&L&&String(L).slice(0,2)==='en')}
var css=document.createElement('style');
css.textContent='#abtp{position:fixed;inset:0;z-index:41;background:#fffaf0;display:none;flex-direction:column}'+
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
'#abtpb a.abwa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;border-radius:14px;background:#25d366;color:#08331b;text-decoration:none;font:800 16px/1.5 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;margin:4px 0 0}'+
'#abtpb a.abwa:active{filter:brightness(.95)}';
document.head.appendChild(css);

var btn=document.createElement('button');
btn.id='abtb';btn.type='button';
tools.insertBefore(btn,document.getElementById('shb')||null);

var p=document.createElement('div');
p.id='abtp';p.setAttribute('role','dialog');
p.innerHTML='<div id="abtpt"><span id="abtptt"></span><button id="abtpx" type="button">\u2715</button></div><div id="abtpb"><div class="abw">'+
'<p class="abn" id="abtname"></p><p class="abs" id="abtsub"></p>'+
'<div class="abc" id="abtdesc"></div>'+
'<div class="abc"><span class="abl" id="abtdevl"></span><span class="abv">\u0639\u0628\u062f \u0627\u0644\u0631\u062d\u0645\u0646 \u0647\u0627\u0646\u064a</span></div>'+
'<a class="abwa" id="abtwa" href="https://wa.me/201271806069" target="_blank" rel="noopener"><span>\uD83D\uDCAC</span><span id="abtwat"></span></a>'+
'</div></div>';
document.body.appendChild(p);

function txt(){
 var a=ar();
 btn.textContent=a?'\u2139\uFE0F \u0639\u0646 \u0627\u0644\u062a\u0637\u0628\u064a\u0642':'\u2139\uFE0F About';
 document.getElementById('abtptt').textContent=a?'\u0639\u0646 \u0627\u0644\u062a\u0637\u0628\u064a\u0642':'About';
 document.getElementById('abtname').textContent=a?'\u0635\u0627\u062d\u0628\u064a \u0627\u0644\u0645\u0635\u0631\u064a':'My Egyptian Friend';
 document.getElementById('abtsub').textContent=a?'\u062f\u0644\u064a\u0644\u0643 \u0627\u0644\u0633\u064a\u0627\u062d\u064a \u0641\u064a \u0645\u0635\u0631':"Your tour guide in Egypt";
 document.getElementById('abtdesc').textContent=a?'\u062a\u0639\u0631\u0641 \u0645\u0646\u0647 \u0639\u0644\u0649 \u0627\u0644\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0623\u062b\u0631\u064a\u0629\u060c \u0648\u062a\u062e\u0637\u0637 \u064a\u0648\u0645\u0643\u060c \u0648\u062a\u0633\u0623\u0644 \u0623\u064a \u062d\u0627\u062c\u0629 \u0639\u0646 \u0627\u0644\u0633\u064a\u0627\u062d\u0629 \u0641\u064a \u0645\u0635\u0631.':"Find ancient sites, plan your day, and ask anything about travelling in Egypt.";
 document.getElementById('abtdevl').textContent=a?'\u0627\u0644\u0645\u0637\u0648\u0631':"Developer";
 document.getElementById('abtwat').textContent=a?'\u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u0637\u0648\u0631 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628':'Message the developer on WhatsApp';
}
function open(){txt();p.classList.add('on')}
function close(){p.classList.remove('on')}
btn.onclick=open;
document.getElementById('abtpx').onclick=close;
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.addEventListener('langchange',txt);
document.addEventListener('click',function(e){if(e.target===p)close()});
txt();
}catch(e){}})();

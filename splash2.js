/* splash: simple navy screen with the app icon, the name and a thin progress line. No poster image. */
(function(){try{
var css=document.createElement('style');
css.textContent=[
'#splash{padding:24px;background:linear-gradient(180deg,#0b1a3a 0%,#14305f 70%,#0b1a3a 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}',
'#splash.hidden{display:none}',
'#splash .m2sicon{width:104px;height:104px;border-radius:24px;box-shadow:0 10px 28px rgba(0,0,0,.4);margin-bottom:8px;display:block}',
'#splash .m2sar{font-size:30px;font-weight:800;color:#f4e3b3;line-height:1.2}',
'#splash .m2sen{font-size:15px;color:#d9c48a;letter-spacing:.3px}',
'#splash .m2sbar{width:150px;height:3px;border-radius:3px;background:rgba(244,227,179,.22);overflow:hidden;margin-top:18px}',
'#splash .m2sbar i{display:block;height:100%;width:40%;border-radius:3px;background:#d9b264;animation:m2sl 1.3s ease-in-out infinite}',
'@keyframes m2sl{0%{margin-left:-40%}100%{margin-left:100%}}',
'#splash #pick{position:static;margin-top:26px;display:flex;gap:12px;justify-content:center;opacity:1;animation:none}',
'#splash #pick button{min-height:44px;padding:0 26px;border:2px solid #c8962b;border-radius:24px;background:#0b1a3a;color:#ffe08a;font:inherit;font-size:17px;font-weight:700;cursor:pointer}'
].join('');
document.head.appendChild(css);
function apply(){var s=document.getElementById('splash');if(!s)return false;
var pick=document.getElementById('pick');
var first=false;try{first=!localStorage.getItem('lang')}catch(e){}
s.innerHTML='';
var ic=new Image();ic.className='m2sicon';ic.alt='';ic.src='icon-192.png';s.appendChild(ic);
var a=document.createElement('div');a.className='m2sar';a.textContent='\u0635\u0627\u062d\u0628\u064a \u0627\u0644\u0645\u0635\u0631\u064a';s.appendChild(a);
var e=document.createElement('div');e.className='m2sen';e.textContent='My Egyptian Friend';s.appendChild(e);
var b=document.createElement('div');b.className='m2sbar';b.innerHTML='<i></i>';s.appendChild(b);
if(pick&&first)s.appendChild(pick);
return true}
var n=0,t=setInterval(function(){try{if(apply()||++n>75)clearInterval(t);else return;clearInterval(t)}catch(e){clearInterval(t)}},50);
}catch(e){}})();

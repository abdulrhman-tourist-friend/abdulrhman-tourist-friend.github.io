/* splash rebuilt to Abdo's mockup: art in a centered phone-ratio box, language pick kept functional */
(function(){try{
var css=document.createElement('style');
css.textContent=[
'#splash{padding:0;background:#081430;gap:0;display:block}',
'#splashbox{position:absolute;inset:0;margin:auto;width:min(100vw,calc(100vh*0.556));height:min(100vh,calc(100vw*1.799))}',
'#splashart{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}',
'#splash #pick{position:absolute;left:0;right:0;bottom:6.5%;margin:0;z-index:2;opacity:1;animation:none}',
'#splash #pick button{min-height:44px;padding:0 26px;border:2px solid #c8962b;border-radius:24px;background:rgba(8,20,48,.85);color:#ffe08a;font:inherit;font-size:17px;font-weight:700;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.45)}'
].join('');
document.head.appendChild(css);
function apply(){var s=document.getElementById('splash');if(!s||!window.SPLASH_ART)return false;
var pick=document.getElementById('pick');
s.innerHTML='';
var box=document.createElement('div');box.id='splashbox';
var img=new Image();img.id='splashart';img.alt='';img.src=window.SPLASH_ART;
box.appendChild(img);
if(pick)box.appendChild(pick);
s.appendChild(box);return true}
var n=0,t=setInterval(function(){try{if(apply()||++n>75)clearInterval(t)}catch(e){clearInterval(t)}},200);
}catch(e){}})();

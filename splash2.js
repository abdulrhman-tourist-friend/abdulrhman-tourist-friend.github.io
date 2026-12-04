/* splash rebuilt to Abdo's mockup: full-bleed art, language pick kept functional */
(function(){try{
var css=document.createElement('style');
css.textContent=[
'#splash{padding:0;background:#081430;gap:0}',
'#splashart{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}',
'#splash #pick{position:absolute;left:0;right:0;bottom:13.5%;margin:0;z-index:2;opacity:1;animation:none}',
'#splash #pick button{min-height:44px;padding:0 26px;border:2px solid #c8962b;border-radius:24px;background:rgba(8,20,48,.82);color:#ffe08a;font:inherit;font-size:17px;font-weight:700;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.4)}'
].join('');
document.head.appendChild(css);
var s=document.getElementById('splash');if(!s||!window.SPLASH_ART)return;
var pick=document.getElementById('pick');
s.innerHTML='';
var img=new Image();img.id='splashart';img.alt='';img.src=window.SPLASH_ART;
s.appendChild(img);
if(pick)s.appendChild(pick);
}catch(e){}})();

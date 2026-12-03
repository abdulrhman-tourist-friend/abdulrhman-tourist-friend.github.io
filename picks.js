/* ===== Top picks: restaurants, hotels and beaches per governorate (sourced, conservative) ===== */
(function(){
if(!window.PICKS)return;
var css=document.createElement('style');
css.textContent='#pkb{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#b5651d;color:#fff;font:inherit;cursor:pointer}#pk{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#pk[hidden]{display:none}#pktop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#14213d;color:#ffe08a;font-size:18px}#pkx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,224,138,.15);color:#ffe08a;font-size:20px;cursor:pointer}#pkbody{flex:1;overflow:auto;padding:14px;max-width:820px;width:100%;margin:0 auto}#pkch{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}#pkch button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid #c9b27a;background:#fff;color:#14213d;font:inherit;cursor:pointer}#pkch button.on{background:#14213d;color:#ffe08a}.pkn{background:#fff4e5;border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:14px;color:#7a4a00}.pkh{margin:14px 0 6px;font-size:17px;color:#14213d}.pkc{background:#fff;border:1px solid #e6d3a3;border-radius:14px;margin:0 0 8px;padding:10px 14px}.pkc .nm{font-weight:700;color:#14213d;font-size:16px}.pkc .ar2{color:#4a5568;font-size:13px}.pkc p{margin:6px 0 0;font-size:15px}.pkc .bdg{display:inline-block;font-size:12px;border-radius:10px;padding:2px 8px;margin:4px 6px 0 0;background:#eef2ff;color:#34406b}.pkc .mid{background:#fff4e5;color:#7a4a00}.pkc a{color:#14213d;font-size:14px}';
document.head.appendChild(css);
var pn=document.createElement('div');pn.id='pk';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="pktop"><strong id="pkt"></strong><button id="pkx" type="button" aria-label="close">✕</button></div><div id="pkbody"></div>';
document.body.appendChild(pn);if(typeof mo!=='undefined')mo.observe(pn,{attributes:true,attributeFilter:['hidden']});
var bt=document.createElement('button');bt.id='pkb';bt.type='button';document.getElementById('tools').appendChild(bt);
function ar(){return L==='ar'}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var TY=[['food','🍽️ مطاعم وقهاوي','🍽️ Restaurants & cafes'],['hotel','🏨 فنادق','🏨 Hotels'],['beach','🏖️ شواطئ','🏖️ Beaches']];
var cur=0;
function build(){var a=ar(),b=document.getElementById('pkbody');b.textContent='';
 document.getElementById('pkt').textContent=a?'⭐ أماكن مميزة':'⭐ Top picks';
 b.appendChild(mk('div','pkn',a?'دي ترشيحات معروفة من مصادر فتحناها فعلاً، مش ترتيب "الأحسن". الأسعار والمواعيد والحالة بتتغير، فاتأكد قبل ما تروح. أي حاجة عليها "مش مؤكد" معناها المصدر ضعيف.':'These are well-known places from sources we actually opened, not a "best of" ranking. Prices, hours and conditions change, so check before you go. Anything marked "not sure" has thin sourcing.'));
 var ch=mk('div');ch.id='pkch';window.PICKS.forEach(function(g,i){var x=mk('button',i===cur?'on':'',a?g.t_ar.replace('ترشيحات ',''):g.t_en.replace(' picks',''));x.type='button';x.onclick=function(){cur=i;build();b.scrollTop=0};ch.appendChild(x)});b.appendChild(ch);
 var g=window.PICKS[cur];
 TY.forEach(function(t){var its=g.items.filter(function(i){return i.type===t[0]});if(!its.length)return;
  b.appendChild(mk('h3','pkh',a?t[1]:t[2]));
  its.forEach(function(i){var d=mk('div','pkc');d.appendChild(mk('div','nm',a?i.name_ar:i.name_en));d.appendChild(mk('div','ar2',(a?i.name_en:i.name_ar)+' · '+(a?i.area_ar:i.area_en)));
   d.appendChild(mk('p',null,a?i.why_ar:i.why_en));
   if(!i.sure)d.appendChild(mk('span','bdg mid',a?'مش مؤكد':'Not sure'));
   if(i.src){var l=mk('a',null,a?'المصدر':'Source');l.href=i.src;l.target='_blank';l.rel='noopener';d.appendChild(l)}
   b.appendChild(d)})});
}
bt.onclick=function(){document.body.classList.remove('drawer');build();pn.hidden=false;document.getElementById('pkbody').scrollTop=0};
document.getElementById('pkx').onclick=function(){pn.hidden=true};
function lab(){bt.textContent=ar()?'⭐ أماكن مميزة':'⭐ Top picks'}lab();
var _rp=render;render=function(){_rp.apply(this,arguments);lab();if(!pn.hidden)build()};
})();

/* Top picks tab (rendered inside the "places and fun" panel by guides.js) */
(function(){
if(!window.PICKS)return;
window.FUN=window.FUN||{};
var cur=0;
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var TY=[['food','🍽️ مطاعم وقهاوي','🍽️ Restaurants & cafes'],['hotel','🏨 فنادق','🏨 Hotels'],['beach','🏖️ شواطئ','🏖️ Beaches']];
window.FUN.picks={o:1,label:['⭐ أماكن مميزة','⭐ Top picks'],render:function(b,a,redraw){
 b.appendChild(mk('div','gpn',a?'دي ترشيحات معروفة من مصادر فتحناها فعلاً، مش ترتيب "الأحسن". الأسعار والمواعيد والحالة بتتغير، فاتأكد قبل ما تروح. أي حاجة عليها "مش مؤكد" معناها المصدر ضعيف.':'These are well-known places from sources we actually opened, not a "best of" ranking. Prices, hours and conditions change, so check before you go. Anything marked "not sure" has thin sourcing.'));
 var ch=mk('div','gpch');window.PICKS.forEach(function(g,i){var x=mk('button',i===cur?'on':'',a?g.t_ar.replace('ترشيحات ',''):g.t_en.replace(' picks',''));x.type='button';x.onclick=function(){cur=i;redraw()};ch.appendChild(x)});b.appendChild(ch);
 var g=window.PICKS[cur];
 TY.forEach(function(t){var its=g.items.filter(function(i){return i.type===t[0]});if(!its.length)return;
  b.appendChild(mk('h3','gph',a?t[1]:t[2]));
  its.forEach(function(i){var d=mk('div','gpc');d.appendChild(mk('div','nm',a?i.name_ar:i.name_en));d.appendChild(mk('small',null,(a?i.name_en:i.name_ar)+' · '+(a?i.area_ar:i.area_en)));
   d.appendChild(mk('p',null,a?i.why_ar:i.why_en));
   if(!i.sure)d.appendChild(mk('span','bdg mid',a?'مش مؤكد':'Not sure'));
   if(i.src){var l=mk('a',null,a?'المصدر':'Source');l.href=i.src;l.target='_blank';l.rel='noopener';d.appendChild(l)}
   b.appendChild(d)})})}};
})();

/* "Islam in Egypt" panel: prayer times (moved here) and, when its data arrives, the history timeline */
(function(){try{
var pr=document.getElementById('pr'),body=document.getElementById('prbody'),prt=document.getElementById('prt'),prb=document.getElementById('prb');
if(!pr||!body||!prt||!prb)return;
function ar(){return typeof L!=='undefined'&&L==='ar'}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var css=document.createElement('style');
css.textContent='#isltabs{display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px 0}#isltabs button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid #c9b27a;background:#fff;color:#14213d;font:inherit;cursor:pointer}#isltabs button.on{background:#14213d;color:#ffe08a}#islbody{flex:1;overflow:auto;padding:14px;max-width:760px;width:100%;margin:0 auto}#islbody[hidden]{display:none}.isc{background:#fff;border:1px solid #e6d3a3;border-radius:14px;margin:0 0 8px;padding:10px 14px}.isc .nm{font-weight:700;color:#14213d;font-size:16px}.isc .bdg{display:inline-block;font-size:12px;border-radius:10px;padding:2px 8px;margin:4px 6px 0 0;background:#eef2ff;color:#34406b}.isc .mid{background:#fff4e5;color:#7a4a00}.isc p{margin:6px 0 0;font-size:15px}.isc a{color:#14213d;font-size:14px;margin-inline-end:12px}.isn{background:#fff4e5;border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:14px;color:#7a4a00}';
document.head.appendChild(css);
var tabs=mk('div');tabs.id='isltabs';var ib=mk('div');ib.id='islbody';ib.hidden=true;
pr.insertBefore(tabs,body);pr.appendChild(ib);
var tab='pray';
function dat(k){var d=k==='christ'?window.CHRIST:window.ISLAM;return d&&d.length?d:null}
function hasHist(){return !!(dat('hist')||dat('christ'))}
function title(){var t=ar()?'🕌 الديانات في مصر':'🕌 Religions in Egypt';if(prt.textContent!==t)prt.textContent=t}
function hist(k){var a=ar(),D=dat(k);ib.textContent='';
 ib.appendChild(mk('div','isn',a?(k==='christ'?'خط زمني مختصر لتاريخ المسيحية في مصر. التواريخ والتفاصيل من المصادر المكتوبة تحت كل عصر.':'خط زمني مختصر لتاريخ الإسلام في مصر من الفتح لحد النهارده. التواريخ والتفاصيل من المصادر المكتوبة تحت كل عصر.'):(k==='christ'?'A short timeline of Christianity in Egypt. Dates and details come from the sources listed under each era.':'A short timeline of Islam in Egypt from the conquest to today. Dates and details come from the sources listed under each era.')));
 D.forEach(function(e){var d=mk('div','isc');d.appendChild(mk('div','nm',a?(e.era_ar||e.title_ar||e.name_ar):(e.era_en||e.title_en||e.name_en)));
  var yr=(a?e.years:(e.years_en||e.years))||e.period||e.year;if(yr)d.appendChild(mk('span','bdg',String(yr)));if(e.sure===false)d.appendChild(mk('span','bdg mid',a?'مش مؤكد':'Not sure'));
  var tt=a?e.title_ar:e.title_en;if(tt)d.appendChild(mk('p',null,tt));var tx=a?(e.body_ar||e.what_ar||e.text_ar):(e.body_en||e.what_en||e.text_en);if(tx)d.appendChild(mk('p',null,tx));
  ((e.src||'').match(/https?:\/\/[^\s,]+/g)||[]).forEach(function(u,i){var l=mk('a',null,(a?'المصدر ':'Source ')+(i+1));l.href=u;l.target='_blank';l.rel='noopener';d.appendChild(l)});
  ib.appendChild(d)})}
function show(){var h=hasHist(),a=ar();tabs.textContent='';tabs.style.display=h?'':'none';
 if(h){[['pray','🕌 مواقيت الصلاة','🕌 Prayer times'],['hist','📜 تاريخ الإسلام في مصر','📜 Islam in Egypt: history'],['christ','⛪ تاريخ المسيحية في مصر','⛪ Christianity in Egypt: history']].filter(function(c){return c[0]==='pray'||dat(c[0])}).forEach(function(c){var b=mk('button',c[0]===tab?'on':'',a?c[1]:c[2]);b.type='button';b.onclick=function(){tab=c[0];show()};tabs.appendChild(b)})}
 else tab='pray';
 body.style.display=tab==='pray'?'':'none';ib.hidden=tab==='pray';if(tab!=='pray')hist(tab);title()}
new MutationObserver(function(){title()}).observe(prt,{childList:true,characterData:true,subtree:true});
prb.addEventListener('click',function(){tab='pray';show()});
var _ri=render;render=function(){_ri.apply(this,arguments);prb.textContent=ar()?'🕌 الديانات في مصر':'🕌 Religions in Egypt';title();if(!pr.hidden)show()};
prb.textContent=ar()?'🕌 الديانات في مصر':'🕌 Religions in Egypt';
}catch(e){}})();
/* menu order and small section headings */
(function(){try{
var t=document.getElementById('tools');if(!t)return;
var gb=[].slice.call(t.querySelectorAll('.gbtn'));
function B(id){return document.getElementById(id)}
var G=[
 [['🚨 أساسيات','🚨 Essentials'],['emb','phb','cub','hib','shb']],
 [['🕌 الديانات في مصر','🕌 Religions in Egypt'],['prb']],
 [['🛂 قبل ما تسافر','🛂 Before you travel'],['vsb','g0','g1','apb','sfb']],
 [['🗺 خطط وزور','🗺 Plan and explore'],['itb','plb','atb','g2','mapb']],
 [['🚕 تنقل','🚕 Getting around'],['tpb','tvb']],
 [['🍽 أكل وشرب','🍽 Food and drink'],['fdb','drb']],
 [['🏛️ ثقافة وتاريخ','🏛️ Culture and history'],['trb','hxb','hgb']],
 [['🎲 تسلية','🎲 Fun'],['qzb','rfb','gfb']]];
function R(k){if(!k)return null;var m=/^g(\d)$/.exec(k);return m?t.querySelectorAll('.gbtn')[+m[1]]||null:B(k)}
var oldtg=[].slice.call(t.querySelectorAll('.tg'));
var stc=B('stc');
var heads=[];
G.forEach(function(g){var h=document.createElement('div');h.className='tg';h.setAttribute('data-ar',g[0][0]);h.setAttribute('data-en',g[0][1]);heads.push(h)});
function seq(){var o=[];G.forEach(function(g,i){o.push(heads[i]);g[1].forEach(function(k){var b=R(k);if(b)o.push(b)})});
 [].slice.call(t.children).forEach(function(c){if(o.indexOf(c)<0&&c!==stc)o.push(c)});if(stc)o.push(stc);return o}
function ok(){var o=seq(),c=[].slice.call(t.children);if(o.length!==c.length)return false;for(var i=0;i<o.length;i++)if(o[i]!==c[i])return false;return true}
var busy=false;
function place(){if(busy||ok())return;busy=true;var a=typeof L!=='undefined'&&L==='ar';
 heads.forEach(function(h,i){h.textContent=G[i][0][a?0:1]});
 oldtg.forEach(function(d){d.style.display='none'});
 seq().forEach(function(c){t.appendChild(c)});busy=false}
place();
var _rm=render;render=function(){_rm.apply(this,arguments);var a=typeof L!=='undefined'&&L==='ar';heads.forEach(function(h,i){h.textContent=G[i][0][a?0:1]});place();setTimeout(place,0)};
new MutationObserver(function(){place()}).observe(t,{childList:true});
setTimeout(place,1500);setTimeout(place,4000);
}catch(e){}})();

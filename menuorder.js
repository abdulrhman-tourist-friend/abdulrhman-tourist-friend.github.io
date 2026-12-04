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
window.RELOPEN=function(k){prb.click();tab=k;show()};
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
 [['🕌 الديانات في مصر','🕌 Religions in Egypt'],['isb','pyb','chb']],
 [['🛂 قبل ما تسافر','🛂 Before you travel'],['apb','vsb','sfb']],
 [['🗺 خطط وزور','🗺 Plan and explore'],['itb','plb','atb','gvb','g2','mapb']],
 [['🚕 تنقل','🚕 Getting around'],['tpb','tvb']],
 [['🍽 أكل وشرب','🍽 Food and drink'],['fnb','fdb','drb']],
 [['🏛️ ثقافة وتاريخ','🏛️ Culture and history'],['trb','hxb','hgb']],
 [['🎲 تسلية','🎲 Fun'],['qzb','rfb']],
 [['ℹ️ المعلومات المهمة','ℹ️ Important info'],['g0','g1','gfb']]];
function R(k){if(!k)return null;var m=/^g(\d)$/.exec(k);return m?gb[+m[1]]||null:B(k)}
var oldtg=[].slice.call(t.querySelectorAll('.tg'));
var REL=[['isb','hist','🕌 الإسلام','🕌 Islam','#2a6f97'],['pyb','pray','🕐 مواقيت الصلاة','🕐 Prayer times','#2f6f6b'],['chb','christ','⛪ المسيحية','⛪ Christianity','#7a5a2a']];
var rst=document.createElement('style');rst.textContent='#prb{display:none!important}'+REL.map(function(r){return '#'+r[0]+'{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:'+r[4]+';color:#fff;font:inherit;cursor:pointer}'}).join('');document.head.appendChild(rst);
REL.forEach(function(r){var b=document.createElement('button');b.id=r[0];b.type='button';b.onclick=function(){document.body.classList.remove('drawer');if(window.RELOPEN)window.RELOPEN(r[1])};t.appendChild(b)});
function relab(){var a=typeof L!=='undefined'&&L==='ar';REL.forEach(function(r){var b=B(r[0]);if(b)b.textContent=a?r[2]:r[3]})}
relab();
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
var _rm=render;render=function(){_rm.apply(this,arguments);relab();var a=typeof L!=='undefined'&&L==='ar';heads.forEach(function(h,i){h.textContent=G[i][0][a?0:1]});place();setTimeout(place,0)};
new MutationObserver(function(){place()}).observe(t,{childList:true});
setTimeout(place,1500);setTimeout(place,4000);
}catch(e){}})();

/* Governorate guide: chip per governorate, a card per place. A governorate = one data file + one line in GOV. */
(function(){try{
var t=document.getElementById('tools');if(!t)return;
/* [slug, Arabic name, English name]. Data file: places-<slug>.js sets window.PLACES_<SLUG> (upper case, - becomes _). */
var GOV=[['cairo','القاهرة','Cairo'],['giza','الجيزة','Giza'],['alex','الإسكندرية','Alexandria'],['luxor','الأقصر','Luxor'],['aswan','أسوان','Aswan'],['redsea','البحر الأحمر','Red Sea'],['ssinai','جنوب سيناء','South Sinai'],['nsinai','شمال سيناء','North Sinai'],['suez','السويس','Suez'],['ismailia','الإسماعيلية','Ismailia'],['portsaid','بورسعيد','Port Said'],['fayoum','الفيوم','Fayoum'],['matrouh','مطروح','Matrouh'],['minya','المنيا','Minya'],['asyut','أسيوط','Asyut'],['sohag','سوهاج','Sohag'],['qena','قنا','Qena'],['newvalley','الوادي الجديد','New Valley'],['benisuef','بني سويف','Beni Suef'],['qalyubia','القليوبية','Qalyubia'],['menoufia','المنوفية','Menoufia'],['gharbia','الغربية','Gharbia'],['dakahlia','الدقهلية','Dakahlia'],['sharqia','الشرقية','Sharqia'],['damietta','دمياط','Damietta'],['kafrelsheikh','كفر الشيخ','Kafr El Sheikh'],['beheira','البحيرة','Beheira']];
/* data files: places-<slug>.js, unless a slug is listed in BUNDLE (several governorates in one file) */
var BUNDLE={};['giza','fayoum','matrouh','suez','ismailia','portsaid','qena','sohag','minya','newvalley','asyut','benisuef','nsinai'].forEach(function(s){BUNDLE[s]='places-b2.js'});
['sharqia','gharbia','dakahlia','beheira','damietta','qalyubia','menoufia','kafrelsheikh'].forEach(function(s){BUNDLE[s]='places-b3.js'});
var VARN={kafrelsheikh:'PLACES_KAFRSH'};
function ar(){return typeof L!=='undefined'&&L==='ar'}
function mk(tg,c,x){var e=document.createElement(tg);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var css=document.createElement('style');
css.textContent='#gv{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#gv[hidden]{display:none}#gvtop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#14213d;color:#ffe08a;font-size:18px}#gvx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,224,138,.15);color:#ffe08a;font-size:20px;cursor:pointer}#gvchips{display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px 0}#gvchips button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid #c9b27a;background:#fff;color:#14213d;font:inherit;cursor:pointer}#gvchips button.on{background:#14213d;color:#ffe08a}#gvbody{flex:1;overflow:auto;padding:14px;max-width:760px;width:100%;margin:0 auto}.gvc{background:#fff;border:1px solid #e6d3a3;border-radius:14px;margin:0 0 10px;padding:12px 14px;color:#14213d}.gvc .nm{font-weight:700;font-size:17px}.gvc .ar{font-size:13px;opacity:.75;margin:2px 0 6px}.gvc p{margin:6px 0 0;font-size:15px;line-height:1.7}.gvc .bdg{display:inline-block;font-size:12px;border-radius:10px;padding:2px 8px;margin-inline-start:6px;background:#fff4e5;color:#7a4a00}.gvc a{color:#14213d;font-size:14px}.gvn{background:#fff4e5;border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:14px;color:#7a4a00}';
document.head.appendChild(css);
var pan=mk('div');pan.id='gv';pan.hidden=true;pan.setAttribute('role','dialog');
var top=mk('div');top.id='gvtop';var ttl=mk('strong');ttl.id='gvt';var x=mk('button','',"✕");x.id='gvx';x.type='button';x.setAttribute('aria-label','close');top.append(ttl,x);
var chips=mk('div');chips.id='gvchips';var body=mk('div');body.id='gvbody';pan.append(top,chips,body);document.body.appendChild(pan);
var btn=mk('button');btn.id='gvb';btn.type='button';
/* copy the look of a sibling menu button */
var sib=document.getElementById('atb')||document.getElementById('itb');if(sib){btn.className=sib.className;btn.style.cssText=sib.style.cssText}else btn.style.cssText='';
btn.style.background='#6b4e16';btn.style.color='#fff';
t.appendChild(btn);
var cur=GOV[0]&&GOV[0][0],loading={};
function vname(s){return VARN[s]||('PLACES_'+s.toUpperCase().replace(/-/g,'_'))}
function data(s){var d=window[vname(s)];return d&&d.length?d:null}
function load(s,cb){if(data(s))return cb();if(loading[s])return;loading[s]=1;var sc=document.createElement('script');sc.src=BUNDLE[s]||('places-'+s+'.js');sc.onload=function(){loading[s]=0;cb()};sc.onerror=function(){loading[s]=0;body.textContent='';body.appendChild(mk('div','gvn',ar()?'مش قادر أحمّل الدليل دلوقتي. جرب تاني بعد شوية.':'Could not load the guide right now. Try again in a bit.'))};document.head.appendChild(sc)}
function row(card,ic,lab,v){if(v)card.appendChild(mk('p',null,ic+' '+lab+': '+v))}
function draw(){var a=ar();ttl.textContent=a?'🗺️ دليل المحافظات':'🗺️ Governorate guide';chips.textContent='';
 GOV.forEach(function(g){var b=mk('button',g[0]===cur?'on':'',a?g[1]:g[2]);b.type='button';b.onclick=function(){cur=g[0];draw()};chips.appendChild(b)});
 body.textContent='';var d=data(cur);if(!d){body.appendChild(mk('div','gvn',a?'بحمّل الدليل...':'Loading the guide...'));load(cur,function(){if(!pan.hidden)draw()});return}
 var g=GOV.filter(function(z){return z[0]===cur})[0];
 body.appendChild(mk('div','gvn',a?('أماكن '+g[1]+' اللي تستاهل الزيارة. الأسعار لو مكتوبة بتاريخها، راجعها قبل ما تروح، وأي معلومة مش مؤكدة عليها علامة.'):('Places in '+g[2]+' worth a visit. Prices carry the date they were checked, so confirm before you go; anything unconfirmed is marked.')));
 d.forEach(function(p){var c=mk('div','gvc');var nm=mk('div','nm',a?p.n.ar:p.n.en);if(p.sure===false)nm.appendChild(mk('span','bdg',a?'مش مؤكد':'Not sure'));c.appendChild(nm);
  if(p.area)c.appendChild(mk('div','ar',a?p.area.ar:p.area.en));
  if(p.what)c.appendChild(mk('p',null,a?p.what.ar:p.what.en));
  if(p.time)row(c,'⏱️',a?'الوقت اللي محتاجه':'Time needed',a?p.time.ar:p.time.en);
  if(p.best)row(c,'🌅',a?'أحسن وقت':'Best time',a?p.best.ar:p.best.en);
  if(p.tip)row(c,'💡',a?'نصيحة':'Tip',a?p.tip.ar:p.tip.en);
  if(p.cost)row(c,'💰',a?'التكلفة':'Cost',a?p.cost.ar:p.cost.en);
  var m=(p.src||'').match(/https?:\/\/[^\s,]+/g)||[];if(m.length){var s=mk('p');m.forEach(function(u,i){var l=mk('a',null,(a?'المصدر ':'Source ')+(i+1));l.href=u;l.target='_blank';l.rel='noopener';s.appendChild(l);s.appendChild(document.createTextNode('  '))});c.appendChild(s)}
  body.appendChild(c)});
 body.scrollTop=0}
function lab(){btn.textContent='🗺️ '+(ar()?'دليل المحافظات':'Governorate guide')}
btn.onclick=function(){document.body.classList.remove('drawer');pan.hidden=false;draw()};
x.onclick=function(){pan.hidden=true};
var _rg=render;render=function(){_rg.apply(this,arguments);lab();if(!pan.hidden)draw()};
lab();
}catch(e){}})();

/* food panel loader */
(function(){try{var q=document.createElement('script');q.src='foodpanel.js';var q3=document.createElement('script');q3.src='micfix.js';document.head.appendChild(q3);var q4=document.createElement('script');q4.src='speechfix.js';document.head.appendChild(q4);var q2=document.createElement('script');q2.src='qafood.js';document.head.appendChild(q2);q.onload=function(){try{if(typeof render==='function')render()}catch(e){}};document.head.appendChild(q)}catch(e){}})();

/* pill style for the two buttons that rendered plain */
(function(){try{var c=document.createElement('style');c.textContent='#tools #plb,#tools #gvb{min-height:44px;padding:0 16px;border:0;border-radius:22px;color:#fff;font:inherit;font-size:16px;cursor:pointer}#tools #plb{background:#2f6f6b}#tools #gvb{background:#6b4e16}';document.head.appendChild(c)}catch(e){}})();

/* profile + card album game */
(function(){try{function ld(s,cb){var e=document.createElement('script');e.src=s;if(cb)e.onload=cb;document.head.appendChild(e)}
ld('profile.js');ld('qz4.js');ld('pushid.js');ld('nopick.js');ld('theme1.js');ld('splashart.js');ld('homeart.js');ld('splash2.js');ld('home2.js');0}catch(e){}})();

/* ===== random fact button ===== */
(function(){
var css=document.createElement('style');
css.textContent='#rfb{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#8a4b08;color:#fff;font:inherit;cursor:pointer}#rf{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#rf[hidden]{display:none}#rftop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#8a4b08;color:#fff;font-size:18px}#rfx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}#rfbody{flex:1;overflow:auto;padding:18px;max-width:700px;width:100%;margin:0 auto;box-sizing:border-box}.rfc{background:#fff;border:1px solid #e6d3a3;border-radius:16px;padding:18px;margin:0 0 14px}.rfc h3{margin:0 0 10px;font-size:17px;color:#8a4b08}.rfc p{margin:0 0 10px;font-size:18px;line-height:1.7}.rfc .rfs{font-size:12px;color:#555}.rfa{display:flex;flex-wrap:wrap;gap:8px}.rfa button{min-height:46px;padding:0 18px;border:0;border-radius:23px;font:inherit;cursor:pointer}#rfn{background:#8a4b08;color:#fff}#rfm{background:#fff;color:#14213d;border:1px solid #c9962b}';
document.head.appendChild(css);
var pn=document.createElement('div');pn.id='rf';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="rftop"><strong id="rft"></strong><button id="rfx" type="button" aria-label="close">✕</button></div><div id="rfbody"></div>';
document.body.appendChild(pn);if(typeof mo!=='undefined')mo.observe(pn,{attributes:true,attributeFilter:['hidden']});
var bt=document.createElement('button');bt.id='rfb';bt.type='button';
var anchor=document.getElementById('hib');anchor.parentNode.insertBefore(bt,anchor.nextSibling);
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var PRICE=/جنيه|EGP|\$|دولار|USD|€|يورو|£|حوالي \d+ ?(ج|LE)/i;
var SKIP=/سفارة|قنصلية|سفارات|embass|consulat|diplomatic|مطار|airport|emerg|طوارئ|شرطة السياحة|tourist police|ap-|g-ap|visa|فيزا|تأشيرة/i;var BAD=/CDC|تأمين|أدوية|تحسباً|اشتري|قارن|محلات|البنوك|مستشف|دكاترة|ممنوع|تحذير|سفارة|insurance|medic|compare|shops|banks|hospital/i;var BADT=/تأمين|أدوية|تعبت|سوق|العطور|الأجازات|سيناء وجبل|تذكار|احتيال|نصب|scam|insurance|souvenir|market|الحر|التدخين|اشتري|اعرف البردي|هدايا|heat|smoking/i;var CONT=/^(و|ف|كمان|برضه|بس |لكن|also|and |but |however)/i;var deck=[],cur=null;
function facts(){var out=[];for(var i=0;i<T.length;i++){var e=T[i];if(!e||!e.card||!e.a||!e.hq||!e.a.ar||!e.a.en||e._fz)continue;if(PRICE.test(e.a.ar)||PRICE.test(e.a.en))continue;if(!/^(h|hx|r|f|u|s|x28)-/.test(e.id))continue;if(BADT.test(e.hq.ar+' '+e.hq.en))continue;if(SKIP.test(e.hq.ar+' '+e.hq.en+' '+e.id))continue;
 var ba=e.a.ar.split('\n').filter(function(l){return l.charAt(0)==='•'}),be=e.a.en.split('\n').filter(function(l){return l.charAt(0)==='•'});
 if(!ba.length||ba.length!==be.length)continue;
 var pool=[];for(var j=0;j<ba.length;j++){var x=ba[j].replace(/^•\s*/,''),y=be[j].replace(/^•\s*/,'');if(x.length<45||y.length<45||CONT.test(x)||CONT.test(y)||/\d{4}\)?$/.test('')||j>1||BAD.test(x)||BAD.test(y))continue;pool.push({e:e,ar:x,en:y})}if(pool.length)out.push(pool[Math.floor(Math.random()*pool.length)])}
 return out}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function next(){if(!deck.length)deck=shuffle(facts());cur=deck.pop()||null}
function build(){var ar=L==='ar',b=document.getElementById('rfbody');b.innerHTML='';
 document.getElementById('rft').textContent='🎲 '+(ar?'معلومة عشوائية':'Random fact');
 if(!cur)next();
 if(!cur){b.appendChild(mk('p','fnote',ar?'مفيش معلومات جاهزة دلوقتي.':'No facts ready right now.'));return}
 var c=mk('div','rfc'),e=cur.e;c.appendChild(mk('h3',null,(ar?e.hq.ar:e.hq.en)));c.appendChild(mk('p',null,ar?cur.ar:cur.en));
 if(e.src&&e.src.href){var s=mk('div','rfs');s.appendChild(document.createTextNode((ar?'المصدر: ':'Source: ')));var a=mk('a',null,e.src.label||new URL(e.src.href).hostname);a.href=e.src.href;a.target='_blank';a.rel='noopener';s.appendChild(a);c.appendChild(s)}
 b.appendChild(c);
 var r=mk('div','rfa'),n=mk('button',null,'🎲 '+(ar?'معلومة تانية':'Another fact'));n.id='rfn';n.type='button';n.onclick=function(){next();build()};
 var m=mk('button',null,ar?'عايز أعرف أكتر عن الموضوع ده':'Tell me more about this');m.id='rfm';m.type='button';
 m.onclick=function(){pn.hidden=true;var q=document.getElementById('q'),sd=document.getElementById('send');if(q&&sd){q.value=ar?e.hq.ar:e.hq.en;sd.click()}};
 r.appendChild(n);r.appendChild(m);b.appendChild(r);
 b.appendChild(mk('p','fnote',ar?'المعلومة دي بتتاخد من اللي عندي في التطبيق، وده المصدر تحتها. لو في حاجة مش مؤكدة 100% هتلاقيها متعلّمة في الإجابة الكاملة.':'This fact comes from what is in the app, and the source is under it. Anything not 100% certain is marked in the full answer.'))}
bt.onclick=function(){document.body.classList.remove('drawer');cur=null;build();pn.hidden=false;document.getElementById('rfbody').scrollTop=0};
document.getElementById('rfx').onclick=function(){pn.hidden=true};
function lab(){bt.textContent='🎲 '+(L==='ar'?'معلومة عشوائية':'Random fact')}
lab();
var _rrf=render;render=function(){_rrf.apply(this,arguments);lab();if(!pn.hidden)build()};
window.RFcount=function(){return facts().length};
})();

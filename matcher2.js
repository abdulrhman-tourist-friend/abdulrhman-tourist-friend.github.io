/* Matcher v2: relevance layer on top of the existing finders. Loads LAST (after fuzzy.js).
   1) general / meta questions (about Egypt, about the app) go to proper overview cards
   2) every answer is checked against the question with a phrase-aware, weighted coverage score
   3) a clearly better card is swapped in; a weak match is declined with helpful topic suggestions */
(function(){
if(typeof T==='undefined'||typeof window.find!=='function'||!window.QAtoks||!window.QAadd)return;
var toks=window.QAtoks,prev=window.find;
window.__find0=prev;

/* ---- overview card about Egypt (kept to basic, well documented facts) ---- */
window.QAadd([{id:'x49-egypt',kind:'card',card:1,
 hq:{ar:'احكيلي عن مصر بشكل عام',en:'Tell me about Egypt in general'},
 a:{ar:'بص يا صاحبي،\n• مصر في شمال شرق أفريقيا، وسينا كمان جزء منها في آسيا.\n• عاصمتها القاهرة، واللغة الرسمية العربية.\n• نهر النيل بيعدي فيها، وعلى سواحلها البحر المتوسط والبحر الأحمر.\n• أشهر حاجة فيها أهرامات الجيزة، ومعاها الأقصر وأسوان والإسكندرية وغيرهم.\n• أنا هنا أساعدك في: الأماكن السياحية والبرامج الجاهزة، الأكل، المواصلات، العبارات المصرية، الطوارئ والسفارات، والتاريخ.\n• قولي تحب تبدأ بإيه، مثلاً: "أحسن وقت أزور فيه مصر" أو "أكلات مصرية".',
    en:'Here\'s the deal:\n• Egypt is in the northeast of Africa, and the Sinai Peninsula is a part of it in Asia.\n• The capital is Cairo and the official language is Arabic.\n• The Nile runs through it, and it has coasts on the Mediterranean and the Red Sea.\n• Its most famous sight is the Giza Pyramids, with Luxor, Aswan, Alexandria and many more.\n• I can help with: places to visit and ready itineraries, food, transport, Egyptian phrases, emergency numbers and embassies, and history.\n• Tell me where you want to start, for example: "best time to visit Egypt" or "Egyptian food".'},
 k:['ايه هي مصر','احكيلي عن مصر','كلمني عن مصر','عن مصر بشكل عام','معلومات عن مصر','نبذة عن مصر','حاجة عن مصر','tell me about egypt','about egypt','egypt overview','egypt in general','general information about egypt','what is egypt','introduce egypt','egypt facts'],
 src:{label:'Wikipedia: Egypt',href:'https://en.wikipedia.org/wiki/Egypt'}}]);

/* ---- word weights ---- */
function T1(w){var r=toks(w);return r.length?r[0]:w}
var FILL={},GEN={};
('تحب تعرف تعرفه تعرفوا اللي اللى صاحي صاحبي يا قولي قوللي احكيلي كلمني عايز اعرف عاوز عاوزه ممكن لو ده دي دا هي هو ايه إيه know tell me give show say hey please talk want like love رايك رأيك رايكم اعمل اعملي opinion think thoughts').split(' ').forEach(function(w){FILL[T1(w)]=1});
('مصر مصري مصرى egypt egyptian بلد بلدنا country معلومات معلومه information info').split(' ').forEach(function(w){GEN[T1(w)]=1});
var EG={};('مصر مصري مصرى egypt egyptian بلد بلدنا country').split(' ').forEach(function(w){EG[T1(w)]=1});

/* ---- index over all entries ---- */
var IDX=null,N=0,DF={};
function sim(a,b){if(a===b)return 1;if(a.length<4||b.length<4)return 0;
 if(Math.abs(a.length-b.length)<=3&&(a.indexOf(b)>-1||b.indexOf(a)>-1))return 0.85;
 if(Math.abs(a.length-b.length)>1)return 0;var d=0,i=0;
 /* one-edit tolerance (typos) for longer words */
 if(a.length<5)return 0;var m=Math.max(a.length,b.length),p=[],c,j;for(j=0;j<=b.length;j++)p[j]=j;
 for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));p=c}
 return p[b.length]<=1?0.8:0}
function keysOf(e){var r=(e.k||[]).slice();if(e.hq){r.push(e.hq.ar||'');r.push(e.hq.en||'')}if(e.q){r.push(e.q.ar||'');r.push(e.q.en||'')}return r}
function build(){DF={};N=0;var ents=[];
 for(var i=0;i<T.length;i++){var e=T[i];if(!e||!e.a||e.kind==='hello')continue;var ks=[],seen={},uni={};
  keysOf(e).forEach(function(s){if(!s)return;var t=toks(String(s)).filter(function(w){return w.length>=2});if(!t.length)return;var key=t.join(' ');if(seen[key])return;seen[key]=1;ks.push(t);t.forEach(function(w){uni[w]=1})});
  Object.keys(uni).forEach(function(w){DF[w]=(DF[w]||0)+1});ents.push({e:e,ks:ks});N++}
 IDX={ents:ents,n:T.length,by:{}};ents.forEach(function(x){if(x.e.id)IDX.by[x.e.id]=x})}
function idf(w){return Math.log((N+1)/((DF[w]||0)+0.5))}
function wt(w){return FILL[w]?0.1:GEN[w]?0.35:Math.max(0.6,idf(w))}
function qinfo(q){var qt=toks(q).filter(function(w){return w.length>=2||/[0-9]/.test(w)});var tot=0,ws=qt.map(function(w){var x=wt(w);tot+=x;return x});
 if(!IDX||IDX.n!==T.length)build();
 var sm=qt.map(function(w){var m={};for(var v in DF){var s=sim(w,v);if(s>=0.8)m[v]=s}if(!m[w])m[w]=1;return m});
 return{qt:qt,ws:ws,tot:tot,sm:sm}}
function scoreEntry(x,qi){var best=0,bm=0,bl=0,nq=qi.qt.length;
 for(var i=0;i<x.ks.length;i++){var K=x.ks[i],m=0,km=0,L=K.length,hit=[];
  var lh=0;for(var a=0;a<nq;a++){var b=0,M=qi.sm[a];for(var j=0;j<L;j++){var s=M[K[j]];if(s>b)b=s}if(b>0){m+=qi.ws[a]*b;}else if(qi.ws[a]>=3)lh+=qi.ws[a]}
  for(var j2=0;j2<L;j2++){for(var a2=0;a2<nq;a2++){if(qi.sm[a2][K[j2]]){km++;break}}}
  var qc=qi.tot?m/qi.tot:0,kc=km/L,sc=qc*(0.55+0.45*kc);
  if(sc>best){best=sc;bm=m;bl=lh}}
 return{s:best,m:bm,lh:bl}}
function rerank(qi){if(!IDX||IDX.n!==T.length)build();var top=null,ts=0,tm=0;
 for(var i=0;i<IDX.ents.length;i++){var x=IDX.ents[i],r=scoreEntry(x,qi);if(r.s>ts){ts=r.s;top=x.e;tm=r.m}}
 return{e:top,s:ts,m:tm}}
function scoreOf(e,qi){if(!IDX||IDX.n!==T.length)build();var id=e&&e.id,x=id&&IDX.by[id];return x?scoreEntry(x,qi):{s:0,m:0,lh:0}}
function plain(e){if(!e||!e._fz)return e;return(IDX&&IDX.by[e.id]&&IDX.by[e.id].e)||e}

/* ---- meta questions ---- */
var xAbout=null;function getAbout(){if(!xAbout)for(var i=0;i<T.length;i++)if(T[i].id==='x-about'){xAbout=T[i];break}return xAbout}
var egy=null;function getEgy(){if(!egy)for(var i=0;i<T.length;i++)if(T[i].id==='x49-egypt'){egy=T[i];break}return egy}
function meta(q,qi){
 var left=qi.qt.filter(function(w){return !FILL[w]&&!GEN[w]}),hasEg=qi.qt.some(function(w){return EG[w]});
 var nq=norm(q);
 if(hasEg&&!left.length&&qi.qt.length&&!/(^| )(فين|وين|where|when|امتى|امته|how|ازاي|كام|بكام|why|ليه|who|مين|which|انهي|اي)( |$)/.test(nq))return getEgy();
 if(/(^| )(ال)?(تطبيق|app|application)( |$)/.test(nq)&&left.length<=2&&/(ايه|what|بيعمل|do|about|ده|this|how|ازاي)/.test(nq))return getAbout();
 return null}

/* ---- graceful decline ---- */
var DEC={a:{ar:'مش لاقي إجابة مؤكدة للسؤال ده عندي يا صاحبي، وما أحبش أرد عليك بحاجة مش مظبوطة. 🙏\nجرب تكتب سؤالك بكلمات تانية، أو اختار موضوع من دول:\n• 🏛️ أماكن سياحية: "مواعيد الأهرامات"\n• 🍽️ أكل: "أكلات مصرية مشهورة"\n• 🚕 مواصلات: "التاكسي في القاهرة"\n• 🗣️ عبارات: "ازاي أقول شكراً بالمصري"\n• 🚨 طوارئ: "رقم الإسعاف"\n• 🗺️ برامج جاهزة: "يومين في القاهرة"',
 en:'I do not have a confirmed answer to that, my friend, and I would rather not give you something that is not right. 🙏\nTry rewording your question, or pick a topic:\n• 🏛️ Places: "Giza Pyramids opening hours"\n• 🍽️ Food: "famous Egyptian food"\n• 🚕 Transport: "taxi in Cairo"\n• 🗣️ Phrases: "how do I say thank you in Egyptian Arabic"\n• 🚨 Emergency: "ambulance number"\n• 🗺️ Ready itineraries: "two days in Cairo"'}};
function decline(){var h=null;for(var i=0;i<T.length;i++)if(T[i].kind==='hello'){h=T[i];break}
 var o={};if(h)for(var k in h)o[k]=h[k];o.id='x49-decline';o.kind='hello';o.a=DEC.a;o.src=null;o._decl=1;return o}
window.__decline=decline;window.__dbg=function(q){var qi=qinfo(q),r0=prev(q);return JSON.stringify({qt:qi.qt,ws:qi.ws.map(function(x){return +x.toFixed(1)}),r0:r0&&r0.id,s0:scoreOf(r0,qi).s,c:(function(c){return{id:c.e&&c.e.id,s:c.s,m:c.m}})(rerank(qi))})};

/* ---- main ---- */
var OK=0.6,KEEP=0.25,FZ=0.45;
var FOR={};('france french paris london england uk britain british germany german berlin italy italian rome spain madrid usa america american canada china japan tokyo india russia turkey istanbul dubai saudi uae qatar kuwait iraq syria lebanon jordan israel palestine sudan libya morocco tunisia algeria greece brazil mexico australia فرنسا باريس لندن انجلترا بريطانيا المانيا برلين ايطاليا روما اسبانيا امريكا كندا الصين اليابان الهند روسيا تركيا اسطنبول دبي السعوديه الامارات قطر الكويت العراق سوريا لبنان الاردن فلسطين السودان ليبيا المغرب تونس الجزائر اليونان').split(' ').forEach(function(w){FOR[T1(w)]=1});
function foreignMiss(r0,qi){var x=r0&&r0.id&&IDX.by[r0.id];if(!x)return false;for(var a=0;a<qi.qt.length;a++){if(!FOR[qi.qt[a]])continue;var found=false;for(var i=0;i<x.ks.length&&!found;i++)for(var j=0;j<x.ks[i].length;j++)if(x.ks[i][j]===qi.qt[a]){found=true;break}if(!found)return true}return false}
window.find=function(q){
 var r0=prev(q);
 try{
  if(!IDX||IDX.n!==T.length)build();
  var qi=qinfo(q);if(!qi.qt.length)return r0;
  var m=meta(q,qi);if(m)return m;
  var o0=r0&&r0.kind!=='hello'?scoreOf(r0,qi):{s:0,m:0,lh:0},s0=o0.s,fz=r0&&r0._fz;
  var c=rerank(qi);
  if(r0&&r0.kind==='hello'&&!fz)return r0;
  if(!fz&&s0>=0.5)return r0;
  if(c.e&&c.s>=OK&&c.m>=1.2&&c.s>=s0+0.2)return c.e;
  if(!fz&&s0>=KEEP&&!foreignMiss(r0,qi))return r0;
  if(fz&&s0>=FZ&&!foreignMiss(r0,qi))return r0;
  return decline();
 }catch(err){return r0}};
})();

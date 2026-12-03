/* Fuzzy Q&A layer. Loads AFTER all qa files. Exact matcher first; when it finds nothing, return the nearest entry (never a dead end). */
(function(){
if(typeof T==='undefined'||typeof find==='undefined'||!window.QAtoks)return;
if(window.QAadd)QAadd([
{id:'fz-activities',kind:'card',card:1,hq:{ar:'الأنشطة السياحية في مصر',en:'Tourist activities in Egypt'},
a:{ar:'بص يا صاحبي،\n• زيارة الآثار: الأهرامات وأبو الهول في الجيزة، ومعابد الأقصر وأسوان، وأبو سمبل في الجنوب.\n• الغطس والسنوركل في البحر الأحمر وسيناء: الغردقة وشرم الشيخ ودهب ومرسى علم، ومن أحسن أماكن الغطس في العالم.\n• الصحرا والواحات: واحة سيوة مكان رائع بعيد قرب حدود ليبيا.\n• ولو بتحب البحر والتاريخ مع بعض، إسكندرية فيها آثار وكورنيش وكوم الشقافة.\n• ومعلومة: بعض أماكن الغطس بره منطقة شرم الشيخ بتحتاج تأشيرة سياحية خاصة، اتأكد من مركز الغطس قبل ما تحجز.',
en:'Here is the deal:\n• Visit the ancient sites: the Pyramids and Sphinx at Giza, the temples of Luxor and Aswan, and Abu Simbel in the far south.\n• Diving and snorkeling on the Red Sea and Sinai coasts: Hurghada, Sharm El Sheikh, Dahab and Marsa Alam, among the best diving in the world.\n• Desert and oases: Siwa Oasis is a stunning remote spot near the Libyan border.\n• Alexandria mixes history and sea, with ancient sites, the Corniche and Kom El Shoqafa.\n• Note: diving outside the Sharm El Sheikh area can need a tourist visa, so check with the dive center before booking.'},
k:['انشطه سياحيه','الانشطه السياحيه','نشاط سياحي','انشطه في مصر','اعمل في مصر','اعمله في مصر','حاجات اعملها في مصر','ماذا افعل في مصر','tourist activities','activities in egypt','things to do in egypt','what to do in egypt','what can i do in egypt','activities'],
src:{label:'Wikivoyage: Egypt',href:'https://en.wikivoyage.org/wiki/Egypt'}},
{id:'fz-kom-shoqafa',kind:'card',card:1,hq:{ar:'سراديب كوم الشقافة',en:'Catacombs of Kom El Shoqafa'},
a:{ar:'بص يا صاحبي،\n• كوم الشقافة (يعني "تل الشقف") مقابر أثرية تحت الأرض في إسكندرية.\n• اتحفرت في الصخر في القرن التاني الميلادي واستخدمت للدفن لحد القرن الرابع.\n• فيها تلات مستويات، ونزلة سلم دايري بيودي للمقابر.\n• بتجمع بين الطراز المصري القديم والإغريقي والروماني، يعني تمثال بوضع فرعوني بس بملابس رومانية.\n• اتكشفت سنة 1900 لما حمار وقع في فتحة المدخل.\n• اتسمّت كده لأن الزوار زمان كانوا بيكسروا الأواني اللي بيجيبوا فيها الأكل والنبيذ، فاتجمع تل من الشقف.',
en:'Here is the deal:\n• Kom El Shoqafa (meaning "Mound of Shards") is an underground burial site in Alexandria.\n• It was cut into the rock in the 2nd century CE and used for burials until the 4th century.\n• It has three levels and a spiral staircase leading down to the tombs.\n• It mixes ancient Egyptian, Greek and Roman styles, for example figures posed like Egyptian statues but wearing Roman clothes.\n• It was rediscovered in 1900 when a donkey fell into the access shaft.\n• It got its name because visitors used to break the jars they brought food and wine in, leaving a mound of shards.'},
k:['كوم الشقافه','كوم الشقافة','سراديب كوم الشقافه','سراديب كوم الشقافة','مقابر كوم الشقافة','كوم الشقاقة','كوم الشوقافة','kom el shoqafa','kom el shokafa','kom el shuqafa','kom ash shuqafa','catacombs of alexandria','alexandria catacombs','catacombs','سراديب اسكندريه','سراديب الاسكندرية'],
src:{label:'Wikipedia: Catacombs of Kom El Shoqafa',href:'https://en.wikipedia.org/wiki/Catacombs_of_Kom_El_Shoqafa'}}]);

var toks=window.QAtoks;
var IDX=null,N=0;
function lev(a,b){var m=a.length,n=b.length;if(!m)return n;if(!n)return m;var p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var c=[i];for(j=1;j<=n;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1))}p=c}return p[n]}
function sim(a,b){if(a===b)return 1;if(a.length<3||b.length<3)return 0;var m=Math.max(a.length,b.length);
 if(a.length>=4&&b.length>=4&&(a.indexOf(b)>-1||b.indexOf(a)>-1))return 0.85;
 if(Math.abs(a.length-b.length)>2)return 0;var s=1-lev(a,b)/m;return s>=0.72?s:0}
function texts(e){var r=(e.k||[]).slice();if(e.hq){r.push(e.hq.ar||'');r.push(e.hq.en||'')}if(e.q){r.push(e.q.ar||'');r.push(e.q.en||'')}return r}
function build(){var vocab={},ents=[];N=0;
 for(var i=0;i<T.length;i++){var e=T[i];if(!e||!e.a||e.kind==='hello')continue;var set={};texts(e).forEach(function(s){if(!s)return;toks(String(s)).forEach(function(w){if(w.length>=2)set[w]=1})});
  var arr=Object.keys(set);arr.forEach(function(w){vocab[w]=(vocab[w]||0)+1});ents.push({e:e,t:set});N++}
 IDX={vocab:vocab,ents:ents,n:T.length}}
function idf(df){return Math.log((N+1)/(df+0.5))}
function nearest(q){if(!IDX||IDX.n!==T.length)build();var qt=toks(q).filter(function(w){return w.length>=2});if(!qt.length)return null;
 var V=IDX.vocab,vk=Object.keys(V),mm=[],tot=0;
 qt.forEach(function(w){var m={},best=0;vk.forEach(function(v){var s=sim(w,v);if(s>0){m[v]=s;if(s>best)best=s}});
  var wi=idf(V[w]||1);tot+=wi;mm.push({m:m,wi:wi})});
 var top=null,ts=0;
 IDX.ents.forEach(function(x){var sc=0;mm.forEach(function(q){var b=0;for(var v in q.m){if(x.t[v]&&q.m[v]>b)b=q.m[v]}sc+=b*q.wi});if(sc>ts){ts=sc;top=x.e}});
 return {e:top,cov:tot?ts/tot:0}}
var PRE={ar:'مش متأكد إني فهمت سؤالك بالظبط يا صاحبي، بس ده أقرب حاجة عندي:',en:'I am not 100% sure I got your question, my friend, but this is the closest thing I have:'};
var PRE0={ar:'مش متأكد إني فهمت سؤالك بالظبط، جرب تكتبه بكلمات تانية. وده اللي أقدر أساعدك فيه:',en:'I am not sure I got your question. Try rewording it. Here is what I can help with:'};
function wrap(e,pre){var a={};['ar','en'].forEach(function(l){a[l]=pre[l]+'\n\n'+e.a[l]});var o={};for(var k in e)o[k]=e[k];o.a=a;o._fz=1;return o}
var prev=window.find;
window.find=function(q){var r=prev(q);if(r)return r;
 try{var n=nearest(q);if(n&&n.e&&n.cov>=0.5)return wrap(n.e,PRE);
  var h=null;for(var i=0;i<T.length;i++){if(T[i].kind==='hello'){h=T[i];break}}
  if(h)return wrap(h,PRE0);
  if(n&&n.e)return wrap(n.e,PRE)}catch(e){}
 return null};
window.QAfuzzy=nearest;
})();

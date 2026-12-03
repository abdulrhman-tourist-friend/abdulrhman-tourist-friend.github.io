/* Topic hubs: a single category word ("places", "الأكل") shows a tappable menu of real questions.
   Vague words and weak one-word guesses show the decline menu with the same kind of chips. Loads after matcher2.js. */
(function(){
if(typeof T==='undefined'||typeof window.find!=='function'||!window.QAtoks||typeof window.add!=='function')return;
var prev=window.find,toks=window.QAtoks;
var H={
 places:{w:'اماكن مكان اماكن سياحيه سياحه سياحة المزارات مزارات places sights attractions tourism sightseeing',
  t:{ar:'الأماكن السياحية',en:'places to visit'},
  q:{ar:['مواعيد الأهرامات','المتحف المصري الكبير','معبد الكرنك','وادي الملوك','قلعة قايتباي'],en:['Giza Pyramids','Grand Egyptian Museum','Karnak Temple','Valley of the Kings','Citadel of Qaitbay']}},
 food:{w:'اكل اكلات الاكل طعام مطاعم food eating restaurants dishes cuisine',
  t:{ar:'الأكل',en:'food'},
  q:{ar:['كشري إيه هو','أكلات مصرية مشهورة','هل أكل الشارع آمن','ايه هو كبدة اسكندراني','ايه هو فول وطعمية'],en:['What is koshari','famous Egyptian food','Is street food safe','What is Alexandrian liver','What is ful and taamiya']}},
 transport:{w:'مواصلات المواصلات transport transportation transit',
  t:{ar:'المواصلات',en:'transport'},
  q:{ar:['التاكسي في القاهرة','أوبر وكريم شغالين في مصر','من مطار القاهرة لوسط البلد إزاي','قطر النوم للأقصر وأسوان','مترو القاهرة'],en:['taxi in Cairo','Do Uber and Careem work in Egypt','airport to downtown Cairo','sleeper train to Luxor and Aswan','Cairo metro']}},
 phrases:{w:'عبارات جمل لغه لغة كلمات phrases language arabic words phrasebook',
  t:{ar:'العبارات المصرية',en:'Egyptian phrases'},
  q:{ar:['ازاي اقول شكرا بالمصري','فين الحمام','ازاي اقول مع السلامة بالمصري','ازاي اقول بكام ده بالمصري'],en:['how do I say thank you in Egyptian Arabic','where is the toilet in Egyptian Arabic','how do I say goodbye in Egyptian Arabic','how do I say how much is this in Egyptian Arabic']}},
 emergency:{w:'طوارئ طوارىء الطوارئ emergency emergencies',
  t:{ar:'الطوارئ',en:'emergencies'},
  q:{ar:['رقم الإسعاف','رقم الشرطة','شرطة السياحة','اعمل ايه لو اتسرقت','لو تعبت في مصر'],en:['ambulance number','police number','tourist police','what to do if I am robbed','what if I get sick in Egypt']}},
 embassies:{w:'سفارات سفاره سفارة embassy embassies consulate consulates',
  t:{ar:'السفارات',en:'embassies'},
  q:{ar:['فين السفارات','رقم السفارة الامريكية','سفارة بريطانيا في القاهرة','سفارة فرنسا في القاهرة'],en:['where are the embassies','UK embassy in Cairo','French embassy in Cairo']}},
 history:{w:'تاريخ history',
  t:{ar:'التاريخ',en:'history'},
  q:{ar:['الفراعنة','مين بنى الاهرامات','ترتيب العصور الفرعونية'],en:['the pharaohs','who built the pyramids','history of Egypt']}},
 weather:{w:'جو الجو طقس weather climate temperature',
  t:{ar:'الجو',en:'the weather'},
  q:{ar:['الجو في مصر عامل إزاي','أحسن وقت أزور فيه مصر','هل الجو حر في اغسطس'],en:['What is the weather like in Egypt','best time to visit Egypt','is it hot in August']}},
 money:{w:'فلوس نقود عمله العمله money currency cash',
  t:{ar:'الفلوس',en:'money'},
  q:{ar:['أغير فلوسي فين','الأسعار عموماً في مصر','البقشيش'],en:['where to exchange money','prices in Egypt','tipping in Egypt']}},
 safety:{w:'امان الامان safety safe',
  t:{ar:'الأمان',en:'safety'},
  q:{ar:['هل مصر أمان للسياح','هل مصر امنة للستات','فين شرطة السياحة'],en:['Is Egypt safe for tourists','is Egypt safe for women','tourist police']}},
 itin:{w:'برامج itineraries itinerary plans',
  t:{ar:'البرامج الجاهزة',en:'ready itineraries'},
  q:{ar:['يومين في القاهرة','يوم في الإسكندرية','الأقصر في يومين','الأهرامات وسقارة في يوم'],en:['two days in Cairo','one day in Alexandria','two days in Luxor','Giza and Saqqara in one day']}}
};
var MAP={};
function nk(s){s=String(s);if(typeof norm==='function')return norm(s);return s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function clean(q){return nk(q).replace(/[^a-z0-9\u0600-\u06FF ]/g,' ').replace(/\s+/g,' ').trim().replace(/^ال/,'')}
Object.keys(H).forEach(function(k){H[k].w.split(' ').forEach(function(w){var c=clean(w);if(c)MAP[c]=k})});
if(window.QAkw){QAkw({'x48-itin':['يومين في القاهرة','يوم في الاسكندريه','يوم في الإسكندرية','الاقصر في يومين','يومين في الاقصر','يوم في اسوان','الاهرامات وسقاره في يوم','برنامج يوم في القاهرة','برنامج سياحي','جدول رحلة','two days in cairo','one day in alexandria','two days in luxor','one day in aswan','giza and saqqara in one day','sample itinerary','trip plan']})}
var P={ar:'أكيد يا صاحبي! دي أمثلة لحاجات تقدر تعرفها عن ',en:'Sure, my friend! Here are some things you can find out about '};
function hubEntry(k){var h=H[k];return{id:'hub-'+k,kind:'card',card:1,hq:{ar:h.t.ar,en:h.t.en},
 a:{ar:P.ar+h.t.ar+'. دوس على سؤال، أو اكتب سؤالك بنفسك:',en:P.en+h.t.en+'. Tap a question, or type your own:'},src:null,_hub:h.q}}
var GENERIC={ar:['مواعيد الأهرامات','أكلات مصرية مشهورة','التاكسي في القاهرة','رقم الإسعاف','يومين في القاهرة','أحسن وقت أزور فيه مصر'],en:['Giza Pyramids','famous Egyptian food','taxi in Cairo','ambulance number','two days in Cairo','best time to visit Egypt']};
function VAGUE(q){var t=toks(q);return !t.length||t.length===1}
window.find=function(q){
 var c=clean(q);
 if(MAP[c])return hubEntry(MAP[c]);
 var r=prev(q);
 try{
  if(r&&r._decl){r._hub=GENERIC;return r}
  var t=toks(q);
  if(r&&r._fz&&(!t.length||t.length===1)){var d=window.__decline?window.__decline():null;if(d){d._hub=GENERIC;return d}}
  if(!t.length&&r&&r.kind==='hello'){var d2=window.__decline?window.__decline():null;if(d2&&!/^\s*(hi|hey|hello)/i.test(q)){d2._hub=GENERIC;return d2}}
 }catch(e){}
 return r};
/* chips under the bot bubble */
var oadd=window.add;
var css=document.createElement('style');css.textContent='.hubc{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.hubc button{min-height:44px;padding:8px 14px;border:1px solid #e6d3a3;border-radius:22px;background:#fff;color:#14213d;font:inherit;cursor:pointer;text-align:start}';document.head.appendChild(css);
window.add=function(cls,text,t,type){var r=oadd.apply(this,arguments);
 try{if(cls==='bot'&&t&&t._hub){var list=t._hub,L2=(typeof L!=='undefined'?L:'ar'),qs=Array.isArray(list)?list:(list[L2]||list.ar);
  var bs=document.querySelectorAll('#chat .msg.bot .bub'),b=bs[bs.length-1];
  if(b&&qs&&qs.length){var box=document.createElement('div');box.className='hubc';qs.forEach(function(q){var bt=document.createElement('button');bt.type='button';bt.textContent=q;bt.onclick=function(){if(typeof ask==='function')ask(q)};box.appendChild(bt)});b.appendChild(box);b.scrollIntoView({block:'nearest'})}}}catch(e){}
 return r};
})();

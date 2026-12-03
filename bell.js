/* ===== in-app notification bell (local only) ===== */
(function(){
var KEY='nots',SEEN='bellmeta';
function ar(){return L==='ar'}
function ld(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function sv(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,50)))}catch(e){}}
function meta(){try{return JSON.parse(localStorage.getItem(SEEN)||'{}')}catch(e){return{}}}
function svm(m){try{localStorage.setItem(SEEN,JSON.stringify(m))}catch(e){}}
var css=document.createElement('style');
css.textContent='#bellb{position:fixed;bottom:14px;inset-inline-start:68px;width:46px;height:46px;border-radius:50%;border:1px solid #c9b27a;background:#14213d;color:#ffe08a;font-size:22px;line-height:1;cursor:pointer;z-index:60;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.3)}#bellb i{position:absolute;top:-4px;inset-inline-end:-4px;min-width:20px;height:20px;border-radius:10px;background:#c62828;color:#fff;font:700 12px/20px system-ui,sans-serif;text-align:center;padding:0 5px;font-style:normal}#bellb i[hidden]{display:none}#bell{position:fixed;inset:0;z-index:50;background:#fffaf0;display:flex;flex-direction:column}#bell[hidden]{display:none}#belltop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#8a4b08;color:#fff;font-size:18px}#bellx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}#bellbody{flex:1;overflow:auto;padding:14px 18px 80px;max-width:700px;width:100%;margin:0 auto;box-sizing:border-box}.bn{background:#fff;border:1px solid #e6d3a3;border-radius:14px;padding:14px;margin:0 0 10px;cursor:default}.bn.un{border-color:#c9962b;box-shadow:0 0 0 2px rgba(201,150,43,.25)}.bn h3{margin:0 0 6px;font-size:17px;color:#8a4b08}.bn p{margin:0 0 8px;font-size:16px;line-height:1.6}.bn small{color:#555}.bn button{min-height:44px;padding:0 18px;border:0;border-radius:22px;background:#8a4b08;color:#fff;font:inherit;cursor:pointer;margin-top:4px}.bna{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.bna button{min-height:44px;padding:0 16px;border-radius:22px;background:#fff;color:#14213d;border:1px solid #c9962b;font:inherit;cursor:pointer;margin:0}.bne{text-align:center;color:#555;padding:30px 0;font-size:17px}';
document.head.appendChild(css);
var pn=document.createElement('div');pn.id='bell';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="belltop"><strong id="bellt"></strong><button id="bellx" type="button"></button></div><div id="bellbody"></div>';
document.body.appendChild(pn);if(typeof mo!=='undefined')mo.observe(pn,{attributes:true,attributeFilter:['hidden']});
var bt=document.createElement('button');bt.id='bellb';bt.type='button';bt.innerHTML='🔔<i hidden></i>';document.body.appendChild(bt);
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ago(ts){var m=Math.floor((Date.now()-ts)/60000);if(m<1)return ar()?'دلوقتي':'Just now';if(m<60)return ar()?'من '+m+' دقيقة':m+' min ago';var h=Math.floor(m/60);if(h<24)return ar()?'من '+h+' ساعة':h+' h ago';var d=Math.floor(h/24);return ar()?'من '+d+' يوم':d+' d ago'}
function badge(){var n=ld().filter(function(x){return !x.r}).length,i=bt.querySelector('i');i.hidden=!n;i.textContent=n>9?'9+':n;bt.setAttribute('aria-label',(ar()?'الإشعارات':'Notifications')+(n?' ('+n+')':''))}
function act(a){pn.hidden=true;var id=a==='quiz'?'qzb':a==='fact'?'rfb':null;var b=id&&document.getElementById(id);if(b)setTimeout(function(){b.click()},50)}
function draw(){var l=ld(),b=document.getElementById('bellbody');b.textContent='';
 document.getElementById('bellt').textContent='🔔 '+(ar()?'الإشعارات':'Notifications');document.getElementById('bellx').setAttribute('aria-label',ar()?'قفل':'close');document.getElementById('bellx').textContent='✕';
 if(!l.length){b.appendChild(mk('div','bne',ar()?'مفيش إشعارات لسه. هبعتلك هنا أي جديد 😊':'No notifications yet. I will drop anything new here 😊'));return}
 var bar=mk('div','bna');var r=mk('button',null,ar()?'علّم الكل متقري':'Mark all read');r.type='button';r.onclick=function(){var a=ld();a.forEach(function(x){x.r=1});sv(a);draw();badge()};var c=mk('button',null,ar()?'امسح الكل':'Clear all');c.type='button';c.onclick=function(){sv([]);draw();badge()};bar.appendChild(r);bar.appendChild(c);b.appendChild(bar);
 l.forEach(function(n){var d=mk('div','bn'+(n.r?'':' un'));d.appendChild(mk('h3',null,(ar()?n.t.ar:n.t.en)));d.appendChild(mk('p',null,(ar()?n.b.ar:n.b.en)));d.appendChild(mk('small',null,ago(n.ts)));
  if(n.a){var g=mk('button',null,ar()?n.a.l.ar:n.a.l.en);g.type='button';g.onclick=function(){act(n.a.k)};d.appendChild(document.createElement('br'));d.appendChild(g)}
  b.appendChild(d)})}
function open(){var a=ld();a.forEach(function(x){x.r=1});sv(a);document.body.classList.remove('drawer');draw();pn.hidden=false;badge()}
function add(id,t,b,a){var l=ld();if(l.some(function(x){return x.id===id}))return false;l.unshift({id:id,t:t,b:b,a:a||null,ts:Date.now(),r:0});sv(l);badge();if(!pn.hidden){var l2=ld();l2[0].r=1;sv(l2);draw();badge()}return true}
bt.onclick=open;document.getElementById('bellx').onclick=function(){pn.hidden=true;badge()};
window.BELL={add:add,open:open};
/* local reminders: simple and honest, no tracking off the phone */
var m=meta(),now=Date.now();m.opens=(m.opens||0)+1;var last=m.last||0;m.last=now;
add('welcome',{ar:'أهلاً بيك في صاحبي المصري 👋',en:'Welcome to My Egyptian Friend 👋'},{ar:'هنا هتلاقي أي جديد. جرب تدوس على القايمة وشوف الأماكن والأكل والتاريخ.',en:'New things will show up here. Open the menu and look around: places, food and history.'});
if(m.opens>=2)add('quiz1',{ar:'🏺 تحدي التاريخ جاهز',en:'🏺 The history quiz is ready'},{ar:'100 مستوى وصاحبك الفرعون بيرقص لما تجاوب صح. تعالى جرب نفسك!',en:'100 levels, and the pharaoh dances when you get it right. Come test yourself!'},{k:'quiz',l:{ar:'العب دلوقتي',en:'Play now'}});
if(last&&now-last>3*86400000){var wk=Math.floor(now/86400000);add('back'+wk,{ar:'وحشتنا! 🌴',en:'We missed you! 🌴'},{ar:'من وقت طويل مشفناكش. تحب تتعلم حاجة جديدة عن التاريخ؟ جرب معلومة عشوائية.',en:'It has been a while. Want to learn something new about Egyptian history? Try a random fact.'},{k:'fact',l:{ar:'معلومة عشوائية',en:'Random fact'}})}
svm(m);badge();
var _rb=render;render=function(){_rb.apply(this,arguments);badge();if(!pn.hidden)draw()};
if(typeof QAadd==='function'){QAadd([{"id":"x47-bell","kind":"card","card":1,"hq":{"ar":"إيه هو زرار الجرس؟","en":"What is the bell button?"},"a":{"ar":"بص يا صاحبي،\n• الجرس 🔔 تحت على الشمال جنب زرار الوضع الليلي.\n• بيجمع أي إشعارات جديدة جوه التطبيق، زي تحدي التاريخ أو معلومة جديدة.\n• الرقم الأحمر بيقولك كام إشعار لسه ما قريتهوش.\n• الإشعارات بتتحفظ على موبايلك بس ومش بتتبعت لأي حد.","en":"Here's the deal:\n• The bell 🔔 is at the bottom corner next to the dark mode button.\n• It collects new notifications inside the app, like the history quiz or a new fact.\n• The red number shows how many you have not read yet.\n• Notifications are stored on your phone only and never sent to anyone."},"k":["الجرس","الاشعارات","زرار الاشعارات","اشعارات التطبيق","notifications","bell button","notification bell","where are my notifications"],"src":{"label":"My Egyptian Friend","href":"https://abdulrhman-tourist-friend.github.io/"}}])}
})();

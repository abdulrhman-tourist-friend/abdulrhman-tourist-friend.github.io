/* ===== pharaoh moods: laugh, think, wow, dance, walk ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)');
var css=document.createElement('style');
css.textContent=[
'.av{overflow:visible}',
'.av .brow{transition:transform .2s}',
'.av .tq{opacity:0;font-size:34px;transition:opacity .2s}',
'.av.think .tq,#gchar.think .tq{opacity:1;animation:tqf 1s ease-in-out infinite}',
'.av.think #rarm,#gchar.think #rarm{animation:none;transform:rotate(-70deg)}',
'.av.think .eye circle,#gchar.think .eye circle{transform:translate(3px,-4px)}',
'.av.think .brow,#gchar.think .brow{transform:translateY(-4px)}',
'.av.think #ghead,#gchar.think #ghead{animation:none;transform:rotate(-5deg)}',
'.av.laugh .eye,#gchar.laugh .eye{animation:none;transform:scaleY(.3)}',
'.av.laugh #msm,#gchar.laugh #msm{opacity:0}',
'.av.laugh #mop,#gchar.laugh #mop{opacity:1;transform:scale(1.5,1.15);animation:lgm .22s ease-in-out infinite}',
'.av.laugh #ghead,#gchar.laugh #ghead{animation:lgh .28s ease-in-out infinite}',
'.av.laugh #gbody,#gchar.laugh #gbody{animation:lgb .28s ease-in-out infinite}',
'.av.wow .eye,#gchar.wow .eye{animation:none;transform:scale(1.25,1.45)}',
'.av.wow .brow,#gchar.wow .brow{transform:translateY(-7px)}',
'.av.wow #msm,#gchar.wow #msm{opacity:0}',
'.av.wow #mop,#gchar.wow #mop{opacity:1;animation:none;transform:scale(.8,1.5)}',
'.av.wow #gbody,#gchar.wow #gbody{animation:wowj .5s ease-out 1}',
'.av.wow #rarm,#gchar.wow #rarm{animation:none;transform:rotate(18deg)}',
'.av.dance #gbody,#gchar.dance #gbody{animation:dnb .5s ease-in-out infinite}',
'.av.dance #ghead,#gchar.dance #ghead{animation:dnh .5s ease-in-out infinite}',
'.av.dance #rarm,#gchar.dance #rarm{animation:dnr .5s ease-in-out infinite}',
'.av.dance #larm,#gchar.dance #larm{transform-origin:58px 164px;animation:dnl .5s ease-in-out infinite}',
'.av.dance #msm,#gchar.dance #msm{opacity:0}',
'.av.dance #mop,#gchar.dance #mop{opacity:1;animation:none;transform:scale(1.4,.9)}',
'.av.walk{animation:wki var(--wd,.9s) ease-out both}',
'.av.walk #gbody{animation:wks .3s ease-in-out infinite}',
'.av.walk #rarm,.av.point #rarm{animation:none;transform:rotate(-26deg)}',
'.av.point #ghead{animation:none;transform:rotate(6deg)}',
'@keyframes tqf{50%{transform:translateY(-5px)}}',
'@keyframes lgm{50%{transform:scale(1.5,.6)}}',
'@keyframes lgh{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}',
'@keyframes lgb{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes wowj{0%{transform:translateY(0)}40%{transform:translateY(-14px)}100%{transform:translateY(0)}}',
'@keyframes dnb{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-10px) rotate(3deg)}}',
'@keyframes dnh{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}',
'@keyframes dnr{0%,100%{transform:rotate(-40deg)}50%{transform:rotate(25deg)}}',
'@keyframes dnl{0%,100%{transform:rotate(150deg)}50%{transform:rotate(95deg)}}',
'@keyframes wki{0%{transform:translateX(var(--wx,60px))}20%{transform:translate(calc(var(--wx,60px)*.8),-4px)}40%{transform:translate(calc(var(--wx,60px)*.6),0)}60%{transform:translate(calc(var(--wx,60px)*.4),-4px)}80%{transform:translate(calc(var(--wx,60px)*.2),0)}100%{transform:none}}',
'@keyframes wks{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) translateY(-3px)}}',
'@media (prefers-reduced-motion:reduce){.av.walk,.av.walk #gbody,.av.laugh *,.av.wow *,.av.dance *{animation:none!important}}'
].join('\n');
document.head.appendChild(css);
/* give the character template extra parts: brows class and a thought mark */
function prep(){var g=document.getElementById('gchar');if(!g||g.dataset.p2)return;g.dataset.p2='1';
 g.querySelectorAll('#ghead path').forEach(function(p){var d=p.getAttribute('d')||'';if(d.indexOf('M76 77')===0)p.setAttribute('class','brow')});
 var head=g.querySelector('#ghead');if(head){var t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','tq');t.setAttribute('x','142');t.setAttribute('y','34');t.textContent='💭';head.appendChild(t)}}
prep();
var timers=new WeakMap();
var MOODS=['laugh','think','wow','dance','walk','point'];
function mood(el,name,ms){if(!el||RM.matches)return;var old=timers.get(el);if(old)clearTimeout(old);MOODS.forEach(function(m){if(m!==name)el.classList.remove(m)});el.classList.add(name);
 if(ms)timers.set(el,setTimeout(function(){el.classList.remove(name);timers.delete(el)},ms))}
function walkIn(el){if(!el||RM.matches)return;var dir=getComputedStyle(document.documentElement).direction==='rtl'?1:-1;el.style.setProperty('--wx',(dir*70)+'px');el.classList.add('walk');setTimeout(function(){el.classList.remove('walk');el.classList.add('point');setTimeout(function(){el.classList.remove('point')},2600)},1000)}
window.PHX={mood:mood,walkIn:walkIn,prep:prep};
var LAUGH=/هه+ه|ههه|haha|lol|😂|🤣|نكت[ةه]|نكته|joke|funny|مضحك|هزار/i;
var WOW=/معقول|بجد\s*؟|ايه ده|إيه ده|wow|really\?|seriously|no way|مش معقول|يا نهار|incredible|amazing|مذهل|عجيب/i;
var PLACE=/فين|وين|مكان|اروح|أروح|زيارة|أزور|ازور|where|location|how do i get|visit|go to|situated|located/i;
var lastQ='';
var _ask=window.ask;
if(typeof _ask==='function'){window.ask=function(x){lastQ=String(x||'');return _ask.apply(this,arguments)}}
var _add=window.add;
window.add=function(cls,text,t,type){var r=_add.apply(this,arguments);
 try{if(cls==='bot'&&type===true){var avs=document.querySelectorAll('#chat .msg.bot .av'),av=avs[avs.length-1];if(av){prep();
  var q=lastQ,id=(t&&t.id)||'';
  var isLaugh=LAUGH.test(q)||LAUGH.test(text||''),isWow=WOW.test(q);
  var isPlace=(t&&(t.loc||/^(w|c-at|x28-ks-where)/.test(id)))||PLACE.test(q);
  var dur=Math.min(4200,(String(text||'').length*30)+300);
  if(isLaugh){mood(av,'laugh',Math.min(2600,dur))}
  else if(isWow){mood(av,'wow',1500)}
  else if(isPlace){walkIn(av)}
  else{mood(av,'think',800)}
 }}}catch(e){}
 return r};
})();

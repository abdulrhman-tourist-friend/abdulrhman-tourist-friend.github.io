/* ===== history quiz game: 100 levels ===== */
(function(){
var css=document.createElement('style');
css.textContent='#qzb{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#8a4b08;color:#fff;font:inherit;cursor:pointer}#qz{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#qz[hidden]{display:none}#qztop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#8a4b08;color:#fff;font-size:18px}#qzx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}#qzbody{flex:1;overflow:auto;padding:14px 18px 24px;max-width:700px;width:100%;margin:0 auto;box-sizing:border-box;text-align:center}#qzst{display:flex;justify-content:space-between;gap:8px;font-size:16px;color:#14213d;margin:0 0 6px}#qzst b{color:#8a4b08}#qzsc{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:#14213d;margin:0 0 6px}#qzsc b{color:#8a4b08}#qzbar{height:8px;border-radius:4px;background:#eadfc2;overflow:hidden;margin:0 0 8px}#qzbar i{display:block;height:100%;width:100%;background:#2e7d32;transition:width .25s linear}#qzbar i.lo{background:#c62828}#qzav{height:150px;display:flex;justify-content:center;align-items:flex-end;margin:0 0 6px}#qzav svg{height:150px;width:auto;overflow:visible}#qzq{font-size:20px;line-height:1.6;margin:8px 0 12px;color:#14213d}#qzo{display:grid;gap:10px}#qzo button{min-height:50px;padding:8px 14px;border:1px solid #c9962b;border-radius:14px;background:#fff;color:#14213d;font:inherit;font-size:18px;cursor:pointer}#qzo button.ok{background:#2e7d32;color:#fff;border-color:#2e7d32}#qzo button.no{background:#c62828;color:#fff;border-color:#c62828}#qzm{font-size:18px;margin:12px 0 4px;min-height:28px;color:#14213d}#qzgo{min-height:48px;padding:0 24px;border:0;border-radius:24px;background:#8a4b08;color:#fff;font:inherit;font-size:18px;cursor:pointer;margin-top:8px}#qzgo[hidden]{display:none}#qzin{font-size:17px;line-height:1.7;color:#14213d}';
document.head.appendChild(css);
var pn=document.createElement('div');pn.id='qz';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="qztop"><strong id="qzt"></strong><button id="qzx" type="button" aria-label="close">✕</button></div><div id="qzbody"><div id="qzst"></div><div id="qzsc"></div><div id="qzbar"><i></i></div><div id="qzav"></div><div id="qzin"></div><div id="qzq"></div><div id="qzo"></div><div id="qzm" aria-live="polite"></div><button id="qzgo" type="button"></button></div>';
document.body.appendChild(pn);if(typeof mo!=='undefined')mo.observe(pn,{attributes:true,attributeFilter:['hidden']});
var bt=document.createElement('button');bt.id='qzb';bt.type='button';
var anchor=document.getElementById('hgb')||document.getElementById('hib');anchor.parentNode.insertBefore(bt,anchor.nextSibling);
function $(i){return document.getElementById(i)}
function ar(){return L==='ar'}
var score=0,bestScore=0,tries=3,seq=[],lvl=1,cur=null,tmr=null,left=60,state='idle',best=0,lastLose=0,au=null,avEl=null,sh=0;
try{best=+localStorage.getItem('qzbest')||0;bestScore=+localStorage.getItem('qzbests')||0}catch(e){}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function qid(b){return b[1].replace(/\s+/g,' ').slice(0,60)}
function seenGet(){try{return JSON.parse(localStorage.getItem('qzseen')||'{}')}catch(e){return {}}}
function seenAdd(b){try{var o=seenGet();o[qid(b)]=1;var k=Object.keys(o);if(k.length>1500)delete o[k[0]];localStorage.setItem('qzseen',JSON.stringify(o))}catch(e){}}
function pickTier(arr,n,sn){var u=[],o=[];arr.forEach(function(b){(sn[qid(b)]?o:u).push(b)});u=shuf(u);o=shuf(o);return u.concat(o).slice(0,n)}
function build(){var B=window.QZB||[],e=[],m=[],h=[],sn=seenGet();B.forEach(function(b){(b[0]==='e'?e:b[0]==='m'?m:h).push(b)});
 var ne=40,nm=35,nh=25;
 var pe=pickTier(e,ne,sn),pm=pickTier(m,nm,sn),ph=pickTier(h,nh,sn);
 /* fill gaps from the next tier up/down so there are always 100 levels */
 var used={};pe.concat(pm,ph).forEach(function(b){used[qid(b)]=1});
 var rest=shuf(B.filter(function(b){return !used[qid(b)]}));
 var all=pe.concat(pm,ph);
 while(all.length<100&&rest.length)all.push(rest.shift());
 /* stay a ramp: within each tier order is random, tiers go easy to medium to hard */
 var T3={e:[],m:[],h:[]};all.forEach(function(b){T3[b[0]].push(b)});
 seq=shuf(T3.e).concat(shuf(T3.m),shuf(T3.h));if(seq.length<100)seq=seq.concat(shuf(B)).slice(0,100)}
function pair(s){var p=s.split('|');return {ar:p[0],en:p.length>1?p[1]:p[0]}}
function play(k){stopA();var v=window.QZV&&window.QZV[k];if(!v)return;try{au=new Audio(v);au.play().catch(function(){})}catch(e){}}
function stopA(){if(au){try{au.pause()}catch(e){}au=null}}
function avatar(){var src=document.getElementById('gchar');var box=$('qzav');box.textContent='';if(!src)return;var c=src.cloneNode(true);c.removeAttribute('id');c.setAttribute('class','av');c.removeAttribute('width');c.removeAttribute('height');c.style.cssText='';box.appendChild(c);avEl=c}
function mood(n,ms){if(window.PHX&&avEl)window.PHX.mood(avEl,n,ms)}
function stats(){var h='';for(var i=0;i<3;i++)h+=i<tries?'❤️':'🖤';$('qzst').innerHTML='<span>'+(ar()?'المستوى':'Level')+' <b>'+lvl+'</b> / 100</span><span>⏱ <b>'+left+'</b></span><span>'+h+'</span>';$('qzsc').innerHTML='<span>'+(ar()?'النقط':'Score')+' <b>'+score+'</b></span><span>'+(ar()?'أحسن نقط':'Best score')+' <b>'+bestScore+'</b> · '+(ar()?'أحسن مستوى':'Best level')+' <b>'+best+'</b></span>'}
function bar(){var i=document.querySelector('#qzbar i');i.style.width=Math.max(0,left/60*100)+'%';i.className=left<=15?'lo':''}
function stopT(){if(tmr){clearInterval(tmr);tmr=null}}
function setBest(n){if(n>best){best=n;try{localStorage.setItem('qzbest',String(n))}catch(e){}}if(score>bestScore){bestScore=score;try{localStorage.setItem('qzbests',String(score))}catch(e){}}}
function intro(){state='idle';stopT();stopA();left=60;lvl=1;score=0;tries=3;$('qzo').textContent='';$('qzq').textContent='';$('qzm').textContent='';
 $('qzin').textContent=ar()?'تحدي التاريخ! 100 مستوى. كل إجابة صح بتديك نقط وبتطلعك مستوى. ليك 3 محاولات في كل مستوى، ولو خلصوا بترجع من المستوى الأول. كل سؤال ليه دقيقة، وكل ما تطلع الأسئلة بتصعب. يلا نشوف معلوماتك عن تاريخ مصر 🏺':'History challenge! 100 levels. Every right answer earns points and moves you up a level. You get 3 attempts per level, and if they run out you start again from level 1. Each question has one minute, and questions get harder as you climb. Let us see what you know about Egyptian history 🏺';
 var g=$('qzgo');g.hidden=false;g.textContent=ar()?'ابدأ التحدي':'Start the challenge';g.onclick=function(){build();lvl=1;score=0;tries=3;next()};stats();bar();mood('wow',1200)}
function next(){state='q';cur=seq[lvl-1];if(!cur){win();return}seenAdd(cur);left=60;$('qzin').textContent='';$('qzgo').hidden=true;$('qzm').textContent='';
 $('qzq').textContent=ar()?cur[1]:cur[2];
 var opts=shuf([0,1,2,3]);var box=$('qzo');box.textContent='';
 opts.forEach(function(oi){var p=pair(cur[3+oi]);var b=document.createElement('button');b.type='button';b.textContent=ar()?p.ar:p.en;b.dataset.i=oi;b.onclick=function(){pick(oi,b)};box.appendChild(b)});
 stats();bar();stopT();tmr=setInterval(function(){left--;stats();bar();if(left<=0){stopT();timeout()}},1000)}
function lock(){var bs=$('qzo').querySelectorAll('button');for(var i=0;i<bs.length;i++){bs[i].disabled=true;if(bs[i].dataset.i==='0')bs[i].classList.add('ok')}}
function pick(oi,b){if(state!=='q')return;stopT();state='a';lock();
 if(oi===0){var gain=10+Math.floor(lvl/10)*5+Math.floor(left/10);score+=gain;setBest(lvl);var done=lvl;if(lvl>=100){win();return}lvl++;tries=3;mood('dance',2400);
  play(done===1?'first':lvl===50?'lvl50':['cheer1','cheer2','cheer3','cheer4','yamssahel'][Math.floor(Math.random()*5)]);
  $('qzm').textContent=ar()?'صح! 🎉 +'+gain+' نقطة، رايح للمستوى '+lvl:'Correct! 🎉 +'+gain+' points, heading to level '+lvl;var g=$('qzgo');g.hidden=false;g.textContent=ar()?'السؤال اللي بعده':'Next question';g.onclick=next;stats()}
 else{b.classList.add('no');lose(ar()?'غلط! 😅 الإجابة الصح باينة بالأخضر.':'Not quite! 😅 The right answer is in green.','ch')}}
function lose(msg){mood('think',2400);lastLose=1-lastLose;play(lastLose?'lose':'study');fail(msg)}
function timeout(){state='a';lock();mood('wow',2000);play('timeout');fail(ar()?'الوقت خلص! ⏰ الإجابة الصح باينة بالأخضر.':'Time is up! ⏰ The right answer is in green.')}
function swapQ(){var t=seq[lvl-1][0],j=-1,i;for(i=lvl;i<seq.length;i++){if(seq[i][0]===t){j=i;break}}if(j<0&&lvl<seq.length)j=lvl;if(j>0){var x=seq[lvl-1];seq[lvl-1]=seq[j];seq[j]=x}}
function fail(msg){tries--;setBest(lvl-1);var g=$('qzgo');g.hidden=false;
 if(tries>0){$('qzm').textContent=msg+(ar()?' فاضل لك '+(tries===1?'محاولة واحدة':'محاولتين')+' في نفس المستوى.':' You have '+tries+(tries===1?' attempt':' attempts')+' left on this level.');g.textContent=ar()?'جرب تاني':'Try again';g.onclick=function(){swapQ();next()}}
 else{$('qzm').textContent=msg+(ar()?' خلصت المحاولات. وصلت للمستوى '+lvl+' وجمعت '+score+' نقطة.':' No attempts left. You reached level '+lvl+' with '+score+' points.');g.textContent=ar()?'ابدأ من الأول':'Start again';g.onclick=function(){build();lvl=1;score=0;tries=3;next()}}
 stats()}
function win(){state='a';stopT();setBest(100);$('qzo').textContent='';$('qzq').textContent='';mood('dance',6000);play('lvl50');$('qzin').textContent=ar()?'🏆 كسبت كل الـ 100 مستوى بـ '+score+' نقطة! أنت فعلاً خبير في تاريخ مصر!':'🏆 You cleared all 100 levels with '+score+' points! You really know Egyptian history!';var g=$('qzgo');g.hidden=false;g.textContent=ar()?'العب تاني':'Play again';g.onclick=function(){intro()};stats()}
function open(){document.body.classList.remove('drawer');avatar();pn.hidden=false;intro()}
function close(){pn.hidden=true;stopT();stopA();state='idle'}
bt.onclick=open;$('qzx').onclick=close;
function lab(){bt.textContent='🏺 '+(ar()?'تحدي التاريخ':'History quiz');$('qzt').textContent='🏺 '+(ar()?'تحدي التاريخ':'History quiz');$('qzx').setAttribute('aria-label',ar()?'قفل':'close')}
lab();
var _rq=render;render=function(){_rq.apply(this,arguments);lab();if(!pn.hidden){if(state==='q'&&cur){var q=cur;$('qzq').textContent=ar()?q[1]:q[2];var bs=$('qzo').querySelectorAll('button');for(var i=0;i<bs.length;i++){var p=pair(q[3+(+bs[i].dataset.i)]);bs[i].textContent=ar()?p.ar:p.en}stats()}else if(state==='idle')intro()}};
if(typeof QAadd==='function'){QAadd([{"id":"x46-quiz","kind":"card","card":1,"hq":{"ar":"إيه هو تحدي التاريخ؟","en":"What is the history quiz?"},"a":{"ar":"بص يا صاحبي،\n• لعبة أسئلة عن تاريخ مصر فيها 100 مستوى.\n• كل إجابة صح بتديك نقط وبتطلعك مستوى، وصاحبك الفرعون بيرقص فرحان.\n• ليك 3 محاولات في كل مستوى، والغلط أو خلوص الدقيقة بياخد محاولة، ولو خلصوا بترجع من المستوى الأول.\n• الأسئلة بتصعب كل ما المستوى يعلى.\n• هتلاقيها في القائمة تحت قسم الثقافة والتاريخ.","en":"Here's the deal:\n• A quiz game about Egyptian history with 100 levels.\n• Every right answer earns points and moves you up a level, and the pharaoh dances happily.\n• You get 3 attempts per level. A wrong answer or the minute running out uses one, and when they are gone you restart from level 1.\n• Questions get harder as the level goes up.\n• You will find it in the menu under Culture and history."},"k":["تحدي التاريخ","لعبة التاريخ","كويز التاريخ","لعبة اسئلة عن مصر","اختبار تاريخ مصر","history quiz","history game","egypt quiz","egypt history quiz","quiz game","trivia game","play a game"],"src":{"label":"My Egyptian Friend","href":"https://abdulrhman-tourist-friend.github.io/"}}])}
})();

/* Card album game. Level and cards live only in window.PROFILE. Fail streak and seen questions live in sayyah_cg_v1. */
(function(){try{
var CARDS=[[10, "silver_anubis", "أنوبيس", "Anubis", "silver", "أنوبيس إله الجنازات وحامي المقابر، وبيتصور برأس ابن آوى. كان مرتبط بالتحنيط، وبيرشد الأرواح للعالم الآخر. وكان حاضر عند ميزان وزن القلب اللي بيتقرر فيه هل الروح تدخل عالم الموتى ولا لأ.", "https://en.wikipedia.org/wiki/Anubis"], [20, "platinum_isis", "إيزيس", "Isis", "platinum", "إيزيس إلهة مصرية قديمة اشتهرت بالسحر والحماية والأمومة. في أسطورة أوزوريس هي اللي أحيت زوجها بعد ما اتقتل، وربّت ابنهم حورس وحمته. معبدها في فيله كان مركز ديني مهم للمصريين والنوبيين.", "https://en.wikipedia.org/wiki/Isis"], [30, "platinum_thoth", "تحوت", "Thoth", "platinum_emerald", "تحوت إله القمر والحكمة والمعرفة والكتابة والهيروغليفية. بيتصور برأس طائر أبو منجل أو كقرد، وكان كاتب الآلهة. معبده الرئيسي كان في مدينة الأشمونين (خمنو قديماً).", "https://en.wikipedia.org/wiki/Thoth"], [40, "silverplus_horus", "حورس", "Horus", "silver_sapphire", "حورس إله برأس صقر، وهو ابن إيزيس وأوزوريس ووريث أبوه في الأسطورة. كان خصمه ست، قاتل أوزوريس. والملك كان بيتشبّه بحورس، ومن أهم مراكز عبادته مدينة إدفو.", "https://en.wikipedia.org/wiki/Horus"], [50, "rosegold_bastet", "باستت", "Bastet", "rose_gold", "باستت إلهة مصرية قديمة اتعبدت من أيام الأسرة التانية، وبقت بتتصور كقطة أو امرأة برأس قطة. كانت صورة أهدى لإلهة الحماية، وقريبة من سخمت. مركز عبادتها كان في بوباستيس، وهي تل بسطا في محافظة الشرقية دلوقتي.", "https://en.wikipedia.org/wiki/Bastet"], [60, "redgold_sekhmet", "سخمت", "Sekhmet", "red_gold", "سخمت إلهة برأس لبوة وعلى راسها قرص الشمس. كانت بتمثل قوة رع الغاضبة، 'عين رع'. القصة بتقول إن الآلهة وقفتها بعد ما سكبوا بحيرة بيرة ملونة بالأحمر. وكان المصريين بيطلبوا منها تبعد الأمراض وتشفي المرضى.", "https://en.wikipedia.org/wiki/Sekhmet"], [70, "gold_sphinx", "أبو الهول", "Great Sphinx", "gold", "أبو الهول تمثال من الحجر الجيري بجسم أسد ورأس إنسان، طوله 73 متر وارتفاعه 20 متر. اتعمل في عصر الدولة القديمة، في عهد الملك خوفو أو خفرع حسب الأدلة الأثرية. موجود في الجيزة جنب الأهرامات.", "https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza"], [80, "gold_ramses", "رمسيس الثاني", "Ramesses II", "gold_lapis", "رمسيس الثاني حكم 66 سنة، وده أطول حكم مسجل لفرعون. بنى مشاريع كتير، من أكبرها مجمع معابد أبو سمبل والرمسيوم. ومعابد أبو سمبل اتنقلت بالكامل سنة 1968 لمكان أعلى علشان ما تغرقش في بحيرة ناصر.", "https://en.wikipedia.org/wiki/Ramesses_II"], [90, "whitegold_nefertiti", "نفرتيتي", "Nefertiti", "white_gold", "نفرتيتي ملكة من الأسرة 18، والزوجة الملكية العظمى للملك أخناتون. اسمها معناه 'الجميلة قد أتت'. عاشوا في عاصمته تل العمارنة في المنيا. تمثالها النصفي المشهور اتلاقى سنة 1912 وهو دلوقتي في متحف في ألمانيا.", "https://en.wikipedia.org/wiki/Nefertiti"], [100, "legendary_tut", "توت عنخ آمون", "Tutankhamun", "legendary", "توت عنخ آمون ملك من الأسرة 18، حكم حوالي 9 سنين ومات وعمره حوالي 18 سنة. مقبرته اتلاقت سنة 1922 على إيد هوارد كارتر وكانت لسه سليمة تقريباً. أشهر ما فيها القناع الذهبي.", "https://en.wikipedia.org/wiki/Tutankhamun"]];
var PASS=4,QPL=5,LOSE=3,KEY='sayyah_cg_v1';
function ar(){return typeof L!=='undefined'&&L==='ar'}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var T={btn:['🃏 ألبوم الكروت','🃏 Card album'],title:['ألبوم الكروت','Card album'],lvl:['المستوى','Level'],play:['العب المستوى','Play level'],next:['التالي','Next'],
 hearts:['فرص قبل ما تخسر كارت','Chances before you lose a card'],album:['الكروت بتاعتك','Your cards'],q:['سؤال','Question'],
 pass:['برافو! عديت المستوى 🎉','Well done! Level passed 🎉'],fail:['للأسف معديتش. جرب تاني 💪','Not this time. Try again 💪'],
 score:['نتيجتك','Your score'],got:['كارت جديد اتفتح!','New card unlocked!'],lost:['خسرت كارت بعد 3 محاولات فاشلة ورا بعض: ','You lost a card after 3 failed tries in a row: '],
 locked:['بيتفتح لما تعدي مستوى ','Unlocks when you pass level '],tap:['دوس على الكارت عشان تشوف الحكاية','Tap a card to see its legend'],
 done:['خلصت كل المستويات! ألف مبروك 🏆','You finished all levels! Congratulations 🏆'],close:['قفل','Close'],
 need:['الأول سجل اسمك عشان نحفظ تقدمك.','First add your name so we can save your progress.'],
 src:['المصدر','Source'],legendEn:['(الحكاية بالعربي)','(legend in Arabic)'],right:['صح ✅','Correct ✅'],wrong:['غلط ❌ الصح: ','Wrong ❌ Correct: '],
 empty:['مفيش أسئلة كفاية دلوقتي.','Not enough questions right now.']};
function t(k){return T[k][ar()?0:1]}
function st(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function sv(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function P(){return window.PROFILE&&window.PROFILE.get()}
function pool(level){var Q=window.QZ4||{};return level<=30?['easy',Q.easy||[],1,30]:level<=70?['medium',Q.medium||[],31,70]:['hard',Q.hard||[],71,100]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
/* Pools are sorted easiest to hardest. The draw window slides with the level inside its tier. Unseen first inside the window. */
function pick(level){var p=pool(level),name=p[0],arr=p[1],n=arr.length,s=st();s.seen=s.seen||{};var seen=s.seen[name]||[];
 var f=p[3]>p[2]?(level-p[2])/(p[3]-p[2]):0,w=Math.min(n,Math.max(QPL*3,Math.ceil(n*0.25))),start=Math.round(f*(n-w)),win=[],i;
 for(i=start;i<start+w;i++)win.push(i);
 var un=win.filter(function(k){return seen.indexOf(k)<0});
 if(un.length<QPL){seen=seen.filter(function(k){return win.indexOf(k)<0});un=win.slice()}
 var ids=shuffle(un).slice(0,Math.min(QPL,un.length));s.seen[name]=seen.concat(ids);sv(s);return ids.map(function(k){return arr[k]})}
function pair(x){var p=String(x).split('|');return ar()?p[0]:(p[1]||p[0])}
var css=document.createElement('style');
css.textContent='#cgb{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#8a5a14;color:#fff;font:inherit;cursor:pointer}#cg{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#cg[hidden]{display:none}#cgtop{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#14213d;color:#ffe08a}#cgx{width:36px;height:36px;border-radius:18px;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:18px;cursor:pointer}#cgbody{flex:1;overflow:auto;padding:14px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}.cgbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e6d3a3;border-radius:14px;padding:10px 14px;margin-bottom:12px;font-size:16px}.cgbtn{min-height:44px;padding:0 20px;border:0;border-radius:22px;background:#14213d;color:#fff;font:inherit;cursor:pointer;margin:6px 0}.cgq{background:#fff;border:1px solid #e6d3a3;border-radius:14px;padding:14px;margin-bottom:10px;font-size:17px}.cgo{display:block;width:100%;text-align:start;min-height:44px;margin:6px 0;padding:8px 14px;border-radius:12px;border:1px solid #c9b27a;background:#fff;color:#14213d;font:inherit;cursor:pointer}.cgo.ok{background:#d9f2dd;border-color:#2e8b57}.cgo.no{background:#fde0e0;border-color:#c0392b}.cgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;margin-top:10px}.cgc{perspective:800px;cursor:pointer;min-height:200px}.cgi{position:relative;width:100%;height:100%;min-height:200px;transition:transform .5s;transform-style:preserve-3d}.cgc.fl .cgi{transform:rotateY(180deg)}.cgf,.cgk{position:absolute;inset:0;backface-visibility:hidden;border-radius:12px;overflow:hidden}.cgf img{width:100%;height:100%;object-fit:cover;display:block}.cgf.lk img{filter:brightness(0) opacity(.45)}.cgf.lk span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;padding:8px;color:#14213d;font-weight:700}.cgk{transform:rotateY(180deg);background:#14213d;color:#fffaf0;padding:10px;font-size:12.5px;overflow:auto;line-height:1.5}.cgk b{color:#ffe08a;display:block;font-size:15px;margin-bottom:4px}.cgk a{color:#ffe08a}.cgreveal{text-align:center;margin:10px 0}.cgreveal img{width:180px;border-radius:12px}';
document.head.appendChild(css);
var pn=mk('div');pn.id='cg';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="cgtop"><strong id="cgt"></strong><button id="cgx" type="button" aria-label="close">✕</button></div><div id="cgbody"></div>';document.body.appendChild(pn);
var body=document.getElementById('cgbody');
var bt=mk('button');bt.id='cgb';bt.type='button';document.getElementById('tools').appendChild(bt);
function lab(){bt.textContent=t('btn');document.getElementById('cgt').textContent=t('title')}
function cimg(c){return (c[0]/10)+'-card-'+c[1]+'.webp'}
function owned(id){var p=P();return p&&p.cards.indexOf(id)>-1}
function hearts(){var s=st(),n=Math.max(0,LOSE-(s.streak||0)),o='';for(var i=0;i<LOSE;i++)o+=i<n?'❤️':'🖤';return o}
function album(){var g=mk('div','cgg');
 CARDS.forEach(function(c){var d=mk('div','cgc'),i=mk('div','cgi'),f=mk('div','cgf'),k=mk('div','cgk'),has=owned(c[1]);
  var im=mk('img');im.src=cimg(c);im.alt=ar()?c[2]:c[3];im.loading='lazy';f.appendChild(im);
  if(!has){f.className='cgf lk';f.appendChild(mk('span',null,'🔒 '+t('locked')+c[0]))}
  else{k.appendChild(mk('b',null,(ar()?c[2]:c[3])+' · '+t('lvl')+' '+c[0]));k.appendChild(mk('div',null,c[5]));if(!ar())k.appendChild(mk('div',null,t('legendEn')));
   var a=mk('a',null,t('src'));a.href=c[6];a.target='_blank';a.rel='noopener';k.appendChild(a);i.appendChild(k)}
  i.insertBefore(f,i.firstChild);d.appendChild(i);
  d.onclick=function(e){if(e.target.tagName==='A')return;if(has)d.classList.toggle('fl')};g.appendChild(d)});return g}
function home(msg){body.textContent='';var p=P();
 if(!p){body.appendChild(mk('div','cgq',t('need')));var b=mk('button','cgbtn',ar()?'سجل اسمك':'Add your name');b.type='button';b.onclick=function(){pn.hidden=true;if(window.PROFILE)window.PROFILE.open()};body.appendChild(b);return}
 var s=st();var lv=Math.min(100,p.level||1),done=!!s.done;
 var bar=mk('div','cgbar');bar.appendChild(mk('span',null,t('lvl')+' '+lv+' / 100'));bar.appendChild(mk('span',null,hearts()));body.appendChild(bar);
 body.appendChild(mk('div',null,t('hearts')+': '+Math.max(0,LOSE-(s.streak||0))));
 if(msg)body.appendChild(msg);
 if(done)body.appendChild(mk('div','cgq',t('done')));
 else{var b2=mk('button','cgbtn',t('play')+' '+lv);b2.type='button';b2.onclick=function(){run(lv)};body.appendChild(b2)}
 body.appendChild(mk('h3',null,t('album')));body.appendChild(mk('div',null,t('tap')));body.appendChild(album())}
function run(lv){var qs=pick(lv),i=0,score=0;
 if(!qs.length){body.textContent='';body.appendChild(mk('div','cgq',t('empty')));return}
 function one(){body.textContent='';var q=qs[i],opts=shuffle([q[3],q[4],q[5],q[6]]);
  var bar=mk('div','cgbar');bar.appendChild(mk('span',null,t('lvl')+' '+lv));bar.appendChild(mk('span',null,t('q')+' '+(i+1)+' / '+qs.length));body.appendChild(bar);
  body.appendChild(mk('div','cgq',ar()?q[1]:q[2]));var locked=false;
  opts.forEach(function(o){var b=mk('button','cgo',pair(o));b.type='button';b.onclick=function(){if(locked)return;locked=true;
   var good=o===q[3];if(good){score++;b.classList.add('ok')}else{b.classList.add('no');[].forEach.call(body.querySelectorAll('.cgo'),function(x){if(x.textContent===pair(q[3]))x.classList.add('ok')})}
   var nx=mk('button','cgbtn',t('next'));nx.type='button';nx.onclick=function(){i++;if(i<qs.length)one();else fin()};body.appendChild(nx)};body.appendChild(b)})}
 function fin(){var s=st(),p=P(),msg=mk('div','cgq');var ok=score>=PASS;msg.appendChild(mk('div',null,t('score')+': '+score+' / '+qs.length+'  '+(ok?t('pass'):t('fail'))));
  if(ok){s.streak=0;if(lv>=100)s.done=true;else window.PROFILE.setLevel(lv+1);
   CARDS.forEach(function(c){if(c[0]===lv&&!owned(c[1])){window.PROFILE.addCard(c[1]);var r=mk('div','cgreveal');r.appendChild(mk('div',null,t('got')+' '+(ar()?c[2]:c[3])));var im=mk('img');im.src=cimg(c);r.appendChild(im);msg.appendChild(r)}});sv(s)}
  else{s.streak=(s.streak||0)+1;
   if(s.streak>=LOSE){s.streak=0;var mine=CARDS.filter(function(c){return owned(c[1])});if(mine.length){var c=mine[mine.length-1];window.PROFILE.removeCard(c[1]);msg.appendChild(mk('div',null,t('lost')+(ar()?c[2]:c[3])))}}
   sv(s)}
  home(msg)}
 one()}
bt.onclick=function(){document.body.classList.remove('drawer');home();pn.hidden=false;body.scrollTop=0};
document.getElementById('cgx').onclick=function(){pn.hidden=true};
lab();var _r=render;render=function(){_r.apply(this,arguments);lab();if(!pn.hidden)home()};
}catch(e){}})();

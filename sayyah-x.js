const _r6=render;render=function(){_r6();const ar=L==='ar';$('emct').textContent=ar?'🚨 طوارئ:':'🚨 Emergency:';$('emc1').textContent=ar?'إسعاف 123':'Ambulance 123';$('emc2').textContent=ar?'شرطة سياحة 126':'Tourist Police 126';const m=$('emcm');m.textContent=ar?'كل الأرقام':'All numbers';m.onclick=()=>{document.body.classList.remove('drawer');buildEm();$('em').hidden=false};};
function toast(t){const e=$('tost');e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true},2600)}
const _r7=render;render=function(){_r7();const ar=L==='ar';$('shb').textContent='🔗 '+(ar?'شارك التطبيق':'Share the app');};
const ANK='sayyah-an';
function anGet(){try{return JSON.parse(localStorage.getItem(ANK))||{}}catch(e){return{}}}
function an(k){const a=anGet();a[k]=(a[k]||0)+1;a.last=Date.now();if(!a.first)a.first=Date.now();try{localStorage.setItem(ANK,JSON.stringify(a))}catch(e){}anPaint()}
function anPaint(){const e=$('stc');if(!e)return;const ar=L==='ar',a=anGet(),v=a.opens||0,q=a.q||0,p=a.plans||0;if(!v){e.textContent='';return}
 e.textContent=ar?('📊 على الموبايل ده بس: '+v+' زيارة · '+q+' سؤال · '+p+' خطة يوم. الأرقام دي بتتسجل على موبايلك بس ومش بتتبعت لأي حد.'):('📊 On this phone only: '+v+' visits · '+q+' questions · '+p+' day plans. These numbers are recorded on your phone only and never sent anywhere.')}
an('opens');
const _ask0=ask;ask=function(x){if(x&&x.trim())an('q');return _ask0(x)};
$('mic').addEventListener('click',()=>an('vq'));
$('tools').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id)an('tab:'+b.id)});
const _r8=render;render=function(){_r8();anPaint()};
$('shb').onclick=async()=>{const ar=L==='ar';document.body.classList.remove('drawer');const d={title:ar?'صاحبي المصري 🇪🇬':'My Egyptian Friend 🇪🇬',text:ar?'حمّل تطبيق صاحبي المصري، صاحبك ودليلك في أي حتة في مصر':'Get My Egyptian Friend, your friendly guide anywhere in Egypt',url:'https://abdulrhman-tourist-friend.github.io/my-egyptian-friend/'};let shared=false;try{if(navigator.share){await navigator.share(d);shared=true}}catch(e){if(e&&e.name==='AbortError')return}if(!shared){try{await navigator.clipboard.writeText(d.url);toast(ar?'اتنسخ اللينك يا صاحبي، ابعته لصحابك 👌':'Link copied, send it to your friends 👌')}catch(_){prompt(ar?'انسخ اللينك ده وابعته لصحابك:':'Copy this link and send it to your friends:',d.url)}}};
render();

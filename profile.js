/* Profile (name, avatar, cover, level, cards). DRAFT, not deployed. Local-first, server sync optional.
   Storage key: sayyah_profile_v1. The quiz/album code must read and write through window.PROFILE only. */
(function(){
var API='';/* set to the Worker URL once Abdo deploys it, e.g. https://sayyah.xxx.workers.dev */
var KEY='sayyah_profile_v1';
function lang(){try{return typeof L!=='undefined'&&L==='en'?'en':'ar'}catch(e){return 'ar'}}
var T={
 hi:{ar:'اسمك إيه يا صاحبي؟',en:'What is your name, my friend?'},
 sub:{ar:'الاسم بيتحفظ على موبايلك. مفيش إيميل ولا رقم تليفون.',en:'Your name is kept on your phone. No email, no phone number.'},
 ph:{ar:'اكتب اسمك',en:'Type your name'},go:{ar:'يلا نبدأ',en:"Let's go"},
 bad:{ar:'الاسم لازم يكون من 2 لـ 20 حرف، من غير روابط أو أرقام تليفون.',en:'Name must be 2 to 20 characters, no links or phone numbers.'},
 taken:{ar:'الاسم ده واخده حد. جرّب اسم تاني.',en:'That name is taken. Try another.'},
 prof:{ar:'بروفايلي',en:'My profile'},nm:{ar:'الاسم',en:'Name'},save:{ar:'حفظ',en:'Save'},close:{ar:'قفل',en:'Close'},
 av:{ar:'صورة شخصية (اختياري)',en:'Profile picture (optional)'},cv:{ar:'صورة غلاف (اختياري)',en:'Cover image (optional)'},
 pin:{ar:'رقم سري من 4 لـ 6 أرقام (اختياري، يخليك تدخل من موبايل تاني)',en:'4 to 6 digit PIN (optional, lets you sign in on another phone)'},
 board:{ar:'اظهر في لوحة المتصدرين',en:'Show me on the leaderboard'},
 photos:{ar:'اظهر صوري في لوحة المتصدرين (الافتراضي: لأ)',en:'Show my photos on the leaderboard (default: no)'},
 del:{ar:'امسح حسابي',en:'Delete my account'},
 lvl:{ar:'المستوى',en:'Level'},
 note:{ar:'لو نسيت الرقم السري والموبايل اتمسح، الحساب مش هيترجّع.',en:'If you forget the PIN and lose this phone, the account cannot be recovered.'}
};
var P=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
function t(k){return T[k][lang()]}
function api(path,body,method){if(!API)return Promise.reject(new Error('noapi'));
 var h={'content-type':'application/json'};if(P&&P.token)h.authorization='Bearer '+P.token;
 return fetch(API+path,{method:method||(body?'POST':'GET'),headers:h,body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'err');return j})})}
function localNameOk(n){n=(n||'').trim().replace(/\s+/g,' ');return n.length>=2&&n.length<=20&&!/https?:|www\.|@|\d{6,}/i.test(n)?n:null}
/* downscale to JPEG: avatar 256px, cover 800px wide */
function shrink(file,maxW,q,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,maxW/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',q))};im.src=r.result};r.readAsDataURL(file)}
var css=document.createElement('style');css.textContent='#pfbox{position:fixed;top:10px;inset-inline-start:10px;z-index:30;height:36px;box-sizing:border-box;display:flex;align-items:center;gap:6px;background:#fff;color:#14213d;border:1px solid #c9b27a;border-radius:18px;padding-block:0;padding-inline:4px 8px;font-size:13px;cursor:pointer;max-width:calc(100vw - 235px);min-width:0}#pfbox img,#pfbox b{width:26px;height:26px;border-radius:50%;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;font-size:15px;background:#f1e7cc}#pfbox .pn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}#pfbox .pl{flex:none;background:#14213d;color:#ffe08a;border-radius:10px;padding:1px 6px;min-width:8px;text-align:center;font-size:11px;font-weight:700}#pfm{position:fixed;inset:0;z-index:60;background:rgba(20,33,61,.55);display:flex;align-items:center;justify-content:center;padding:14px}#pfm[hidden]{display:none}#pfc{background:#fffaf0;color:#14213d;border-radius:16px;max-width:420px;width:100%;max-height:90vh;overflow:auto;padding:16px;font-size:14px}#pfc input[type=text],#pfc input[type=password],#pfc input:not([type]){width:100%;box-sizing:border-box;padding:9px;border:1px solid #c9b88a;border-radius:10px;font:inherit;margin:4px 0}#pfc button{min-height:40px;padding:0 16px;border:0;border-radius:20px;background:#14213d;color:#fff;font:inherit;cursor:pointer;margin:6px 4px 0 0}#pfc .pe{color:#b3261e;min-height:18px}#pfc label{display:block;margin-top:10px}#pfcov{height:70px;border-radius:10px;background:#e8dcc0 center/cover}';document.head.appendChild(css);
var box=document.createElement('div');box.id='pfbox';box.hidden=true;box.onclick=function(){open(false)};document.body.appendChild(box);
var m=document.createElement('div');m.id='pfm';m.hidden=true;m.innerHTML='<div id="pfc"></div>';document.body.appendChild(m);
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function render(){var ar=lang()==='ar';if(!P){box.hidden=true;return}box.hidden=false;box.innerHTML='';
 if(P.avatar){var i=document.createElement('img');i.src=P.avatar;box.appendChild(i)}else{var e=document.createElement('b');e.textContent='👤';box.appendChild(e)}
 var s=document.createElement('span');s.className='pn';s.textContent=P.name;box.appendChild(s);var l=document.createElement('span');l.className='pl';l.textContent=String(P.level||1);box.appendChild(l);box.title=P.name+' · '+t('lvl')+' '+(P.level||1)}
function first(){var c=m.firstChild;c.innerHTML='<h3></h3><p></p><input id="pfn" maxlength="20" autocomplete="off"><div class="pe" id="pfe"></div><button id="pfg" type="button"></button>';
 c.querySelector('h3').textContent=t('hi');c.querySelector('p').textContent=t('sub');c.querySelector('#pfn').placeholder=t('ph');c.querySelector('#pfg').textContent=t('go');
 c.querySelector('#pfg').onclick=function(){var n=localNameOk(c.querySelector('#pfn').value),e=c.querySelector('#pfe');if(!n){e.textContent=t('bad');return}
  P={name:n,avatar:null,cover:null,xp:0,level:1,cards:[],show_photos:false,on_board:true};save();
  api('/register',{name:n}).then(function(j){P.id=j.id;P.token=j.token;P.name=j.name;save();render()}).catch(function(er){if(er.message==='name_taken'){P=null;try{localStorage.removeItem(KEY)}catch(x){}e.textContent=t('taken');return}});
  m.hidden=true;render();try{window.QZREFRESH&&window.QZREFRESH()}catch(e){}};m.hidden=false}
function open(){if(!P){first();return}var c=m.firstChild;
 c.innerHTML='<h3></h3><div id="pfcov"></div><label id="l1"></label><input id="pfn" maxlength="20"><label id="l2"></label><input id="pfa" type="file" accept="image/*"><label id="l3"></label><input id="pfv" type="file" accept="image/*"><label id="l4"></label><input id="pfp" type="password" inputmode="numeric" maxlength="6"><label><input id="pfb" type="checkbox"> <span id="l5"></span></label><label><input id="pfh" type="checkbox"> <span id="l6"></span></label><p id="l7" style="font-size:12px"></p><div class="pe" id="pfe"></div><button id="pfs" type="button"></button><button id="pfx" type="button"></button><button id="pfd" type="button" style="background:#b3261e"></button>';
 var q=function(i){return c.querySelector('#'+i)};
 q('pfcov').style.backgroundImage=P.cover?'url('+P.cover+')':'none';
 c.querySelector('h3').textContent=t('prof')+' · '+t('lvl')+' '+(P.level||1);q('l1').textContent=t('nm');q('pfn').value=P.name;q('l2').textContent=t('av');q('l3').textContent=t('cv');q('l4').textContent=t('pin');q('l5').textContent=t('board');q('l6').textContent=t('photos');q('l7').textContent=t('note');
 q('pfb').checked=P.on_board!==false;q('pfh').checked=!!P.show_photos;q('pfs').textContent=t('save');q('pfx').textContent=t('close');q('pfd').textContent=t('del');
 var na=P.avatar,nc=P.cover;
 q('pfa').onchange=function(){if(this.files[0])shrink(this.files[0],256,.7,function(d){na=d})};
 q('pfv').onchange=function(){if(this.files[0])shrink(this.files[0],800,.65,function(d){nc=d;q('pfcov').style.backgroundImage='url('+d+')'})};
 q('pfx').onclick=function(){m.hidden=true};
 q('pfs').onclick=function(){var n=localNameOk(q('pfn').value);if(!n){q('pfe').textContent=t('bad');return}
  P.name=n;P.avatar=na;P.cover=nc;P.on_board=q('pfb').checked;P.show_photos=q('pfh').checked;save();render();
  var pin=q('pfp').value;sync().then(function(){if(pin&&/^\d{4,6}$/.test(pin))return api('/pin',{pin:pin})}).catch(function(er){if(er.message==='name_taken')q('pfe').textContent=t('taken')});m.hidden=true};
 q('pfd').onclick=function(){if(!confirm(lang()==='ar'?'متأكد؟ الحساب هيتمسح.':'Sure? This deletes your account.'))return;
  var done=function(){P=null;try{localStorage.removeItem(KEY)}catch(e){}render();m.hidden=true};api('/delete',{}).then(done,done)};
 m.hidden=false}
function sync(){if(!P||!API||!P.token)return Promise.resolve();
 return api('/sync',{name:P.name,avatar:P.avatar,cover:P.cover,cards_set:P.cards,level:P.level,xp:P.xp,show_photos:P.show_photos,on_board:P.on_board}).then(function(j){P.level=Math.max(P.level||1,j.level);P.xp=Math.max(P.xp||0,j.xp);P.name=j.name;save();render()})}
/* Album API for the quiz agent. Cards are string ids, xp is an integer. */
window.PROFILE={get:function(){return P},addXp:function(n){if(!P)return;P.xp=(P.xp||0)+n;save();render();sync().catch(function(){})},
 addCard:function(id){if(!P||P.cards.indexOf(id)>-1)return;P.cards.push(id);save();sync().catch(function(){})},
 forceLevel:function(n){if(!P)return;n=Math.max(1,Math.min(50,Math.floor(n)));P.level=n;save();render()},
 setLevel:function(n){if(!P)return;n=Math.max(1,Math.min(50,Math.floor(n)));if(n>(P.level||1)){P.level=n;save();render();sync().catch(function(){})}},
 removeCard:function(id){if(!P)return;P.cards=P.cards.filter(function(x){return x!==id});save();sync().catch(function(){})},sync:sync,open:open,onLang:render};
/* AI fallback for questions with no stored match. cb(text) on success, cb(null) on failure so the caller keeps its stored answer. */
window.AIFB={ask:function(q,cb){if(!API||!navigator.onLine){cb(null);return}api('/ai',{q:q,lang:lang()}).then(function(j){cb(j.a||null)},function(){cb(null)})}};
addEventListener('load',function(){setTimeout(function(){if(!P)first();else{render();sync().catch(function(){})}},1200)});
})();

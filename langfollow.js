/* ===== answer in the language the question was written in ===== */
(function(){
var base=null,timer=null,hinted={};
function detect(x){var la=(x.match(/[A-Za-z]/g)||[]).length,ar=(x.match(/[\u0600-\u06FF]/g)||[]).length;if(la>=2&&ar===0)return 'en';if(ar>0&&la<=ar)return 'ar';return null}
function restore(){if(timer){clearTimeout(timer);timer=null}if(base){var b=base;base=null;L=b}}
function hint(to,from){
 var k=from+'>'+to;try{if(sessionStorage.getItem('lh'+k))return;sessionStorage.setItem('lh'+k,'1')}catch(e){if(hinted[k])return;hinted[k]=1}
 var msg=to==='en'?'Tip: you can switch the whole app to English with the language button at the top 🌍':'تقدر تحوّل التطبيق كله للعربي من زرار اللغة اللي فوق 🌍';
 var lab=to==='en'?'Switch to English':'حوّل للعربي';
 var keep=L;L=to;add('bot',msg);L=keep;
 var bs=document.querySelectorAll('#chat .msg.bot .bub'),b=bs[bs.length-1];
 if(b){var m=b.parentNode;m.setAttribute('dir',to==='en'?'ltr':'rtl');var bt=document.createElement('button');bt.type='button';bt.className='chip';bt.textContent=lab;bt.onclick=function(){setLang(to)};var w=document.createElement('p');w.style.margin='8px 0 0';w.appendChild(bt);b.appendChild(w)}}
var _ask=window.ask;
window.ask=function(x){
 var s=String(x==null?'':x).trim(),d=s?detect(s):null;
 if(!d||d===(base||L)&&!base){return _ask.apply(this,arguments)}
 if(!base)base=L;
 if(timer){clearTimeout(timer);timer=null}
 var ui=base;L=d;
 var r=_ask.apply(this,arguments);
 var ms=document.querySelectorAll('#chat .msg'),n=ms.length;
 for(var i=Math.max(0,n-2);i<n;i++){ms[i].setAttribute('dir',d==='en'?'ltr':'rtl');var p=ms[i].querySelector('p');if(p)p.style.textAlign=d==='en'?'left':'right'}
 if(!timer){timer=setTimeout(function(){timer=null;var b=base;if(b){base=null;L=b;if(typeof anPaint==='function')anPaint();if(b!==d)hint(d,b)}},3000)}
 return r};
/* typing text length is known after the first tick; extend the hold to cover the whole typing animation */
var _add=window.add;
window.add=function(cls,text,t,type){var r=_add.apply(this,arguments);if(base&&cls==='bot'&&typeof text==='string'){if(timer)clearTimeout(timer);var ui=base,d=L;timer=setTimeout(function(){timer=null;var b=base;if(b){base=null;L=b;if(typeof anPaint==='function')anPaint();if(b!==d)hint(d,b)}},Math.min(40000,text.length*16+900))}return r};
var _set=window.setLang;
if(typeof _set==='function')window.setLang=function(l){if(timer){clearTimeout(timer);timer=null}base=null;return _set.apply(this,arguments)};
})();

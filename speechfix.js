/* speech output fix: find an Arabic voice (ar-EG, ar-SA, any ar), wait for voices, clear message when none */
(function(){try{
if(typeof say!=='function'||typeof stopSay!=='function')return;
function vlist(){return new Promise(function(res){if(!('speechSynthesis' in window))return res([]);
 var v=speechSynthesis.getVoices();if(v.length)return res(v);var done=0,n=0;
 function fin(){if(done)return;done=1;res(speechSynthesis.getVoices())}
 try{speechSynthesis.addEventListener('voiceschanged',fin,{once:true})}catch(e){}
 var t=setInterval(function(){n++;var x=speechSynthesis.getVoices();if(x.length||n>10){clearInterval(t);fin()}},250)})}
function pick(vs,ar){var n=function(x){return String(x.lang||'').toLowerCase().replace('_','-')};
 if(ar)return vs.find(function(x){return n(x)==='ar-eg'})||vs.find(function(x){return n(x)==='ar-sa'})||vs.find(function(x){return n(x).indexOf('ar')===0})||vs.find(function(x){return /arabic|عرب/i.test(x.name||'')})||null;
 return vs.find(function(x){return n(x)==='en-us'})||vs.find(function(x){return n(x).indexOf('en')===0})||null}
var A=null;
window.say=function(items,onmsg){stopSay();var i=0;
 function tts(it){if(!('speechSynthesis' in window)){onmsg&&onmsg('none');return}
  var ar=it.l==='ar';
  vlist().then(function(vs){var v=pick(vs,ar);
   var u=new SpeechSynthesisUtterance(it.t);u.lang=v?v.lang:(ar?'ar-EG':'en-US');if(v)u.voice=v;u.rate=.88;
   var started=false,failed=false;
   u.onstart=function(){started=true};
   u.onend=function(){if(!failed)next()};
   u.onerror=function(e){if(e&&(e.error==='interrupted'||e.error==='canceled'))return;failed=true;if(ar)onmsg&&onmsg('noar')};
   try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
   setTimeout(function(){try{speechSynthesis.speak(u)}catch(e){if(ar)onmsg&&onmsg('noar')}},60);
   if(ar)setTimeout(function(){if(!started&&!failed){failed=true;try{speechSynthesis.cancel()}catch(e){}onmsg&&onmsg('noar')}},(v?3500:2500));
  })}
 function next(){if(i>=items.length)return;var it=items[i++];var src=it.src&&window[it.src]&&window[it.src][it.k];
  if(src){try{A=AU=AU||new Audio();AU.onended=next;AU.onerror=function(){tts(it)};AU.src=src;var p=AU.play();if(p&&p.catch)p.catch(function(){tts(it)})}catch(e){tts(it)}return}
  tts(it)}
 next()};
window.phSpeak=function(text,lang,id){window.say([{t:text,l:lang,k:id,src:lang==='ar'?'VOICE':''}],function(r){var a=typeof L!=='undefined'&&L==='ar';
 var m=r==='none'?(a?'المتصفح ده مفيهوش نطق صوتي. جرب Chrome، أو اقرا النطق بالحروف اللاتينية تحت العبارة.':'This browser has no speech output. Try Chrome, or read the transliteration under the phrase.')
 :(a?'مفيش صوت عربي شغال على جهازك للعبارة دي. على أندرويد: الإعدادات > اللغة > تحويل النص إلى كلام > نزّل صوت عربي من Google. وفي الأثناء اقرا النطق بالحروف اللاتينية تحت العبارة.':'No working Arabic voice on your device for this phrase. On Android: Settings > Language > Text-to-speech > install a Google Arabic voice. Meanwhile, read the transliteration under the phrase.');
 phMsg(m);clearTimeout(phMsg.t);var el=document.getElementById('phmsg');phMsg.t=setTimeout(function(){el.classList.remove('show')},9000)})};

try{if(typeof phVoice==='function'){var _pv=phVoice,_vl=0;window.phVoice=function(){_pv.apply(this,arguments);if(_vl)return;_vl=1;['voices4.js','voices5.js','voices6.js','voices7.js','voices8.js'].forEach(function(u){var s=document.createElement('script');s.src=u;s.onerror=function(){};document.head.appendChild(s)})}}}catch(e){}
}catch(e){}})();

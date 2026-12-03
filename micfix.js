/* mic fix: own speech language switch, ar-EG to ar-SA to ar fallback, clear messages per cause, error code line */
(function(){try{
var mic=document.getElementById('mic'),vs=document.getElementById('vs'),q=document.getElementById('q');if(!mic||!vs||!q)return;
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var sw=document.createElement('button');sw.type='button';sw.id='micl';
sw.style.cssText='min-width:44px;min-height:44px;border:1px solid #c9b27a;border-radius:4px;background:#fff;font:inherit;font-size:14px;cursor:pointer;padding:0 8px;margin-inline-start:4px';
mic.parentNode.insertBefore(sw,mic.nextSibling);
var pref='auto';try{pref=localStorage.getItem('micl')||'auto'}catch(e){}
function ui(){return typeof L!=='undefined'&&L==='ar'?'ar':'en'}
function sl(){return pref==='auto'?ui():pref}
function lab(){var a=ui()==='ar',s=sl();sw.textContent=s==='ar'?(a?'عربي':'AR'):'EN';sw.setAttribute('aria-label',a?'لغة الكلام للمايك: '+(s==='ar'?'عربي':'إنجليزي')+'، اضغط للتغيير':'Mic speech language: '+(s==='ar'?'Arabic':'English')+', tap to change');sw.title=sw.getAttribute('aria-label')}
sw.onclick=function(){pref=sl()==='ar'?'en':'ar';try{localStorage.setItem('micl',pref)}catch(e){}lab()};
lab();var _r=render;render=function(){_r.apply(this,arguments);lab()};
var T={ar:{on:{ar:'🎤 بسمعك... اتكلم دلوقتي (عربي)',en:'🎤 Listening... speak now (English)'},un:'المايك مش شغال في المتصفح أو التطبيق ده. جرب Chrome، أو اكتب سؤالك.',off:'محتاج إنترنت عشان المايك يشتغل. اكتب سؤالك أو جرب تاني لما النت يرجع.',no:'مسمعتش حاجة. قرّب من المايك واتكلم بصوت واضح وجرب تاني، أو اكتب سؤالك.',den:'المايك مش مسموح. فعّل إذن المايك للموقع من إعدادات المتصفح أو التطبيق، أو اكتب سؤالك.',svc:'خدمة التعرف على الصوت مش شغالة على الموبايل ده. تأكد إن تطبيق Google (أو Siri والإملاء على الآيفون) شغال ومحدّث، أو اكتب سؤالك.',cap:'مفيش مايك شغال أو بيستخدمه تطبيق تاني. جرب تاني أو اكتب سؤالك.',lang:'اللغة دي مش مدعومة في خدمة الصوت عندك. اكتب سؤالك.',err:'حصلت مشكلة في المايك. اكتب سؤالك أو جرب تاني.',got:'سمعت: ',code:'كود: '},
en:{on:{ar:'🎤 Listening... speak now (Arabic)',en:'🎤 Listening... speak now (English)'},un:'The mic is not available in this browser or app. Try Chrome, or type your question.',off:'The mic needs an internet connection. Type your question or try again when you are back online.',no:'I did not hear anything. Get closer to the mic, speak clearly and try again, or type your question.',den:'Mic permission is blocked. Allow the mic for this site in your browser or app settings, or type your question.',svc:'Speech recognition is not working on this phone. Make sure the Google app (or Siri and Dictation on iPhone) is on and up to date, or type your question.',cap:'No working mic, or another app is using it. Try again or type your question.',lang:'This language is not supported by your speech service. Type your question.',err:'Something went wrong with the mic. Type your question or try again.',got:'I heard: ',code:'Code: '}};
var rec=null,tm=null;
function say(k,code){var t=T[ui()];var s=typeof t[k]==='string'?t[k]:'';vs.textContent=s+(code?' ('+t.code+code+')':'')}
q.addEventListener('input',function(){clearTimeout(tm)});
function run(tags,idx){
 var r=new SR();rec=r;r.lang=tags[idx];r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 var err='',heard=false,started=false,t1=0;
 r.onstart=function(){started=true;mic.classList.add('on');vs.textContent=T[ui()].on[sl()];t1=setTimeout(function(){if(rec===r)try{r.stop()}catch(e){}},15000)};
 r.onresult=function(e){heard=true;var s='';for(var i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;q.value=s};
 r.onerror=function(e){err=e.error||'unknown'};
 r.onend=function(){clearTimeout(t1);mic.classList.remove('on');if(rec!==r)return;rec=null;var txt=(q.value||'').trim();
  if(err==='language-not-supported'&&idx<tags.length-1){q.value='';run(tags,idx+1);return}
  if(err==='not-allowed'){say('den',err);return}
  if(err==='service-not-allowed'){say('svc',err);return}
  if(err==='audio-capture'){say('cap',err);return}
  if(err==='network'){say('off',err);return}
  if(err==='language-not-supported'){say('lang',err);return}
  if(err&&err!=='no-speech'&&err!=='aborted'){say('err',err);return}
  if(!heard||!txt){say('no',err||'empty');return}
  vs.textContent=T[ui()].got+txt;tm=setTimeout(function(){vs.textContent='';ask(q.value)},1800)};
 try{r.start()}catch(e){rec=null;say('err',String(e&&e.name||'start'));return}
 setTimeout(function(){if(rec===r&&!started){try{r.abort()}catch(e){}rec=null;mic.classList.remove('on');say('err','no-start')}},20000)}
mic.onclick=function(){
 if(rec){try{rec.stop()}catch(e){}return}
 if(!SR){say('un');return}
 if(navigator.onLine===false){say('off');return}
 clearTimeout(tm);try{stopSay()}catch(e){}q.value='';
 run(sl()==='ar'?['ar-EG','ar-SA','ar']:['en-US','en-GB','en'],0)};
}catch(e){}})();

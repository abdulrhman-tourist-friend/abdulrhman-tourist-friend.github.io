/* hidden screen: long-press the app title to see this phone's push ID (for test notifications) */
(function(){try{
function ar(){return typeof L!=='undefined'&&L==='ar'}
var t=null,box=null;
function close(){if(box){box.remove();box=null}}
function getId(){try{var O=window.PUSHDBG&&window.PUSHDBG.os();if(!O)return null;var id=O.User&&O.User.PushSubscription&&O.User.PushSubscription.id;return id||null}catch(e){return null}}
function open(){
 close();var a=ar();var id=getId();
 box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(20,33,61,.55);display:flex;align-items:center;justify-content:center;padding:16px';
 var c=document.createElement('div');c.style.cssText='background:#fffaf0;color:#14213d;border-radius:16px;padding:18px;max-width:420px;width:100%;text-align:center;font:16px/1.7 system-ui,Segoe UI,Tahoma,Arial,sans-serif;direction:'+(a?'rtl':'ltr');
 var h=document.createElement('h3');h.style.margin='0 0 8px';h.textContent=a?'🔔 رقم الإشعارات بتاع موبايلك':'🔔 This phone\'s push ID';c.appendChild(h);
 var p=document.createElement('p');p.style.cssText='margin:0 0 10px;font-size:14.5px';
 var code=document.createElement('div');code.className='pidsel';code.style.cssText='direction:ltr;word-break:break-all;background:#fff;border:1.5px solid #e6d3a3;border-radius:10px;padding:10px;font:14px/1.4 monospace;user-select:all;-webkit-user-select:all;margin-bottom:10px';
 var cp=document.createElement('button');cp.style.cssText='min-height:44px;padding:0 22px;border:0;border-radius:14px;background:#c8962b;color:#14213d;font:inherit;font-weight:800;cursor:pointer;margin:4px';
 var cl=document.createElement('button');cl.style.cssText='min-height:44px;padding:0 22px;border:1.5px solid #c9b98a;border-radius:14px;background:#fff;color:#14213d;font:inherit;cursor:pointer;margin:4px';cl.textContent=a?'قفل':'Close';cl.onclick=close;
 if(id){p.textContent=a?'ده الرقم اللي المطور محتاجه عشان يبعتلك إشعار تجريبي. دوس نسخ وابعته.':'The developer needs this to send you a test notification. Tap Copy and send it.';code.textContent=id;cp.textContent=a?'نسخ':'Copy';
  cp.onclick=function(){var done=function(){cp.textContent=a?'اتنسخ ✓':'Copied ✓'};try{navigator.clipboard.writeText(id).then(done,function(){sel()})}catch(e){sel()}};
  function sel(){try{var r=document.createRange();r.selectNodeContents(code);var s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');cp.textContent=a?'اتنسخ ✓':'Copied ✓'}catch(e){cp.textContent=a?'اضغط على الرقم واختاره ونسخه':'Select the number and copy it'}}
 }else{p.textContent=a?'لسه مفيش رقم. اتأكد إنك سمحت بالإشعارات للتطبيق، وبعدين افتح الشاشة دي تاني.':'No ID yet. Make sure you allowed notifications for the app, then open this screen again.';code.style.display='none';cp.style.display='none'}
 c.appendChild(p);c.appendChild(code);c.appendChild(cp);c.appendChild(cl);box.appendChild(c);box.onclick=function(e){if(e.target===box)close()};document.body.appendChild(box)}
function bind(){var el=document.getElementById('title');if(!el||el.dataset.pid)return;el.dataset.pid='1';
 el.style.cssText+=';user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;cursor:default';
 var taps=0,tt=null;
 var st=function(e){clearTimeout(t);t=setTimeout(open,1000)};
 var en=function(){clearTimeout(t)};
 if(window.PointerEvent){el.addEventListener('pointerdown',st);el.addEventListener('pointerup',en);el.addEventListener('pointercancel',en);el.addEventListener('pointerleave',en)}
 el.addEventListener('touchstart',st,{passive:true});el.addEventListener('touchend',en);el.addEventListener('touchcancel',en);
 el.addEventListener('mousedown',st);el.addEventListener('mouseup',en);el.addEventListener('mouseleave',en);
 el.addEventListener('contextmenu',function(e){e.preventDefault()});
 el.addEventListener('click',function(){taps++;clearTimeout(tt);tt=setTimeout(function(){taps=0},2000);if(taps>=4){taps=0;open()}})}
bind();setTimeout(bind,1500);setTimeout(bind,4000);setInterval(bind,5000);
}catch(e){}})();

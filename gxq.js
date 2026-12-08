(function(){
if(window.__GXQ)return;window.__GXQ=1;
function isAr(){try{var l=(localStorage.getItem('lang')||document.documentElement.lang||'ar');return String(l).toLowerCase().indexOf('en')!==0;}catch(e){return true;}}
var A=isAr();
function num(n){return A?String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}):String(n);}
function T(p){return p[A?0:1];}
function fixd(x){if(!A)return x;return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function build(){
 if(document.getElementById('gxq'))return;
 var st=document.createElement('style');
 st.textContent='#gxq{position:fixed;inset:0;z-index:2147483000;display:none;background:rgba(30,18,8,.55);padding:14px;box-sizing:border-box;overflow:auto}#gxq.on{display:block}#gxqw{max-width:460px;margin:6vh auto 0;background:#fffaf0;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.35)}#gxqh{background:#8a4b08;color:#fff;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:17px}#gxqx{background:rgba(255,255,255,.18);border:0;color:#fff;font-size:19px;line-height:1;width:34px;height:34px;border-radius:50%;cursor:pointer}#gxqb{padding:15px}#gxqp{font-size:13px;color:#8a4b08;font-weight:700;margin-bottom:9px}#gxqq{font-size:16px;line-height:1.6;color:#2a1a0c;margin-bottom:13px;font-weight:600}#gxqo{display:grid;gap:9px}#gxqo button{background:#fff;border:2px solid #e6d3b8;color:#2a1a0c;padding:12px 13px;border-radius:12px;font-size:15px;font-family:inherit;text-align:start;cursor:pointer;line-height:1.4}#gxqo button.ok{background:#e6f6e8;border-color:#2e7d32}#gxqo button.no{background:#fdeaea;border-color:#c62828}#gxqf{margin-top:12px;font-size:14px;font-weight:700;min-height:20px;color:#8a4b08}#gxqn{margin-top:12px;width:100%;background:#8a4b08;color:#fff;border:0;padding:12px;border-radius:12px;font-size:15px;font-family:inherit;font-weight:700;cursor:pointer;display:none}';
 document.head.appendChild(st);
 var o=el('div');o.id='gxq';o.setAttribute('dir',A?'rtl':'ltr');
 var w=el('div');w.id='gxqw';
 var h=el('div');h.id='gxqh';
 var t=el('span',null,T(['تحدي التاريخ','History quiz']));
 var x=el('button',null,'✕');x.id='gxqx';x.setAttribute('aria-label',T(['قفل','Close']));
 h.appendChild(t);h.appendChild(x);
 var b=el('div');b.id='gxqb';
 var p=el('div',null,'');p.id='gxqp';
 var q=el('div',null,'');q.id='gxqq';
 var ob=el('div');ob.id='gxqo';
 var f=el('div',null,'');f.id='gxqf';
 var nb=el('button',null,T(['العب تاني','Play again']));nb.id='gxqn';
 b.appendChild(p);b.appendChild(q);b.appendChild(ob);b.appendChild(f);b.appendChild(nb);
 w.appendChild(h);w.appendChild(b);o.appendChild(w);document.body.appendChild(o);
 x.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();close();},true);
 x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close();},true);
 nb.addEventListener('click',function(){start();});
}
function close(){var o=document.getElementById('gxq');if(o)o.classList.remove('on');}
var pool=[],level=1,qi=0,score=0,busy=false;
function loadBank(cb){
 if(window.QZ4)return cb();
 var s=document.createElement('script');s.src='/qz4.js?v=1';
 s.onload=function(){cb();};s.onerror=function(){cb();};
 document.head.appendChild(s);
}
function pick(){
 var B=window.QZ4||{};var all=[];
 ['easy','medium','hard'].forEach(function(k){if(B[k]&&B[k].length)all=all.concat(B[k]);});
 if(!all.length)return null;
 var out=[],used={};
 while(out.length<5&&out.length<all.length){
  var r=all[Math.floor(Math.random()*all.length)];
  if(used[r[0]+'_'+r[1]])continue;used[r[0]+'_'+r[1]]=1;out.push(r);
 }
 return out;
}
function opt(row){
 var right=String(row[3]||'').split('|')[A?0:1]||String(row[3]||'').split('|')[0];
 var w=[row[4],row[5],row[6]].filter(Boolean).map(function(v){return String(v).split('|')[A?0:1]||String(v).split('|')[0];});
 var a=[right].concat(w);
 for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=a[i];a[i]=a[j];a[j]=tmp;}
 return {list:a,right:right};
}
function start(){
 pool=pick();qi=0;score=0;
 if(!pool){var qq=document.getElementById('gxqq');if(qq)qq.textContent=T(['الأسئلة مش جاهزة، جرّب تاني.','Questions are not ready, try again.']);return;}
 render();
}
function render(){
 var q=document.getElementById('gxqq'),ob=document.getElementById('gxqo'),f=document.getElementById('gxqf'),p=document.getElementById('gxqp'),nb=document.getElementById('gxqn');
 if(!q)return;busy=false;nb.style.display='none';f.textContent='';
 if(qi>=pool.length){
  var pass=score>=4;
  p.textContent=T(['النتيجة','Result']);
  q.textContent=pass?T(['عدّيت المستوى '+num(level)+'! جاوبت '+num(score)+' من '+num(pool.length),'Level '+num(level)+' passed! You got '+num(score)+' of '+num(pool.length)]):T(['جاوبت '+num(score)+' من '+num(pool.length)+'، محتاج '+num(4)+' عشان تعدّي','You got '+num(score)+' of '+num(pool.length)+', you need '+num(4)+' to pass']);
  ob.innerHTML='';nb.style.display='block';
  if(pass)level++;
  return;
 }
 var cur=pool[qi];
 var o=opt(cur);
 p.textContent=T(['سؤال '+num(qi+1)+' من '+num(pool.length)+' · مستوى '+num(level),'Question '+num(qi+1)+' of '+num(pool.length)+' · level '+num(level)]);
 q.textContent=fixd(A?cur[1]:cur[2]);
 ob.innerHTML='';
 o.list.forEach(function(v){
  var btn=el('button',null,fixd(v));
  btn.addEventListener('click',function(){
   if(busy)return;busy=true;
   var ok=(v===o.right);
   if(ok){btn.className='ok';score++;}
   else{btn.className='no';[].slice.call(ob.children).forEach(function(c){if(c.textContent===o.right)c.className='ok';});}
   f.textContent=ok?T(['صح','Correct']):T(['غلط، الصح: '+fixd(o.right),'Wrong, answer: '+o.right]);
   setTimeout(function(){qi++;render();},ok?700:1200);
  });
  ob.appendChild(btn);
 });
}
function open(){
 build();
 var o=document.getElementById('gxq');if(!o)return;
 o.classList.add('on');
 loadBank(function(){start();});
}
var LABELS=['تحدي التاريخ','History quiz'];
function match(t){
 var n=t;
 for(var i=0;i<4&&n;i++){
  if(n.nodeType===1){
   var tx=(n.textContent||'').trim();
   for(var k=0;k<LABELS.length;k++)if(tx===LABELS[k])return true;
  }
  n=n.parentNode;
 }
 return false;
}
function onTap(e){
 if(!match(e.target))return;
 e.preventDefault();e.stopPropagation();open();
}
document.addEventListener('pointerdown',onTap,true);
document.addEventListener('click',onTap,true);
window.__GXQ_OPEN=open;
if(!window.__GXF&&!document.getElementById('gxfl')){var gs=document.createElement('script');gs.id='gxfl';gs.src='/gxf.js?v=1';gs.async=true;document.head.appendChild(gs);}
})();

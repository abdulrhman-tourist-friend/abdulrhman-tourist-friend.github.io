(function(){
if(window.__GXF)return;window.__GXF=1;
function isAr(){try{var l=(localStorage.getItem('lang')||document.documentElement.lang||'ar');return String(l).toLowerCase().indexOf('en')!==0;}catch(e){return true;}}
var A=isAr();
function T(p){return p[A?0:1];}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function build(){
 if(document.getElementById('gxf'))return;
 var st=document.createElement('style');
 st.textContent='#gxf{position:fixed;inset:0;z-index:2147483000;display:none;background:rgba(30,18,8,.55);padding:14px;box-sizing:border-box;overflow:auto}#gxf.on{display:block}#gxfw{max-width:460px;margin:6vh auto 0;background:#fffaf0;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.35)}#gxfh{background:#8a4b08;color:#fff;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:17px}#gfxx{background:rgba(255,255,255,.18);border:0;color:#fff;font-size:19px;line-height:1;width:34px;height:34px;border-radius:50%;cursor:pointer}#gxfb{padding:15px}#gxft{font-size:17px;font-weight:700;color:#8a4b08;margin-bottom:10px}#gxfm{font-size:15px;line-height:1.75;color:#2a1a0c}#gxfs{margin-top:12px;font-size:13px;color:#8a6a45;font-weight:600}#gxfn{margin-top:14px;width:100%;background:#8a4b08;color:#fff;border:0;padding:12px;border-radius:12px;font-size:15px;font-family:inherit;font-weight:700;cursor:pointer}';
 document.head.appendChild(st);
 var o=el('div');o.id='gxf';o.setAttribute('dir',A?'rtl':'ltr');
 var w=el('div');w.id='gxfw';
 var h=el('div');h.id='gxfh';
 var t=el('span',null,T(['هل تعلم؟','Did you know?']));
 var x=el('button',null,'✕');x.id='gfxx';x.setAttribute('aria-label',T(['قفل','Close']));
 h.appendChild(t);h.appendChild(x);
 var b=el('div');b.id='gxfb';
 var ti=el('div',null,'');ti.id='gxft';
 var m=el('div',null,'');m.id='gxfm';
 var s=el('div',null,'');s.id='gxfs';
 var nb=el('button',null,T(['معلومة تانية','Another fact']));nb.id='gxfn';
 b.appendChild(ti);b.appendChild(m);b.appendChild(s);b.appendChild(nb);
 w.appendChild(h);w.appendChild(b);o.appendChild(w);document.body.appendChild(o);
 x.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();close();},true);
 x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close();},true);
 nb.addEventListener('click',function(){show();});
}
function close(){var o=document.getElementById('gxf');if(o)o.classList.remove('on');}
function load(cb){
 if(window.M2_PLACES&&window.M2_PLACES.length)return cb();
 var s=document.createElement('script');s.src='/places-300.js?v=1';
 s.onload=function(){cb();};s.onerror=function(){cb();};
 document.head.appendChild(s);
}
function show(){
 var P=window.M2_PLACES||[];
 var ti=document.getElementById('gxft'),m=document.getElementById('gxfm'),s=document.getElementById('gxfs');
 if(!ti)return;
 var use=P.filter(function(p){return p&&p.s&&(A?p.ar:p.en);});
 if(!use.length){ti.textContent=T(['مفيش معلومات جاهزة','Nothing ready yet']);m.textContent='';s.textContent='';return;}
 var p=use[Math.floor(Math.random()*use.length)];
 ti.textContent=A?(p.ar||''):(p.en||'');
 m.textContent=p.s||'';
 var bits=[];
 if(p.g)bits.push(p.g);
 if(p.c)bits.push(p.c);
 if(p.t)bits.push(p.t);
 s.textContent=bits.join(' · ');
}
function open(){
 build();
 var o=document.getElementById('gxf');if(!o)return;
 o.classList.add('on');
 load(function(){show();});
}
var LABELS=['معلومة عشوائية','Random fact'];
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
function onTap(e){if(!match(e.target))return;e.preventDefault();e.stopPropagation();open();}
document.addEventListener('pointerdown',onTap,true);
document.addEventListener('click',onTap,true);
window.__GXF_OPEN=open;
})();

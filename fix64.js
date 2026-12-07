(function(){try{
if(window.__f64)return;window.__f64=1;
var P=[
 {n:"الأهرامات وهضبة الجيزة",fa:700,fs:350,ea:60,es:30},
 {n:"معبد الكرنك",fa:600,fs:300,ea:40,es:20},
 {n:"وادي الملوك",fa:750,fs:375,ea:60,es:30},
 {n:"المتحف المصري في التحرير",fa:550,fs:275,ea:30,es:10},
 {n:"معبد الأقصر",fa:500,fs:250,ea:40,es:20},
 {n:"معبد فيلة",fa:550,fs:275,ea:40,es:20},
 {n:"معبد كوم أمبو",fa:450,fs:225,ea:40,es:20}
];
function ar(x){var d="٠١٢٣٤٥٦٧٨٩";return String(x).replace(/[0-9]/g,function(c){return d[+c]})}
function css(){if(document.getElementById("m2f64css"))return;
 var s=document.createElement("style");s.id="m2f64css";
 s.textContent=
 "#m2prSheet{position:fixed;inset:0;z-index:2147483000;background:#faf7f0;color:#1b2a4a;display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:inherit;direction:rtl}"+
 "#m2prSheet.show{display:block}"+
 "#m2prSheet .p64h{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:#faf7f0;padding:14px 14px 12px;border-bottom:1px solid #ece5d7}"+
 "#m2prSheet .p64b{border:0;background:#f0ead9;color:#1b2a4a;width:34px;height:34px;border-radius:12px;font-size:17px;line-height:1;cursor:pointer;flex:none}"+
 "#m2prSheet .p64t{font-size:17px;font-weight:800;margin:0}"+
 "#m2prSheet .p64w{padding:14px 14px 30px}"+
 "#m2prSheet .p64c{background:#fff;border:1px solid #ece5d7;border-radius:16px;padding:12px 14px;margin-bottom:10px}"+
 "#m2prSheet .p64c b{display:block;font-size:14.5px;font-weight:800;margin-bottom:8px}"+
 "#m2prSheet .p64r{display:flex;justify-content:space-between;gap:10px;font-size:13px;line-height:1.9;color:#4a4437}"+
 "#m2prSheet .p64r span:last-child{font-weight:800;color:#1b2a4a;white-space:nowrap}"+
 "#m2prSheet .p64warn{background:#fff4f2;border:1px solid #f3d3cd;border-radius:16px;padding:12px 14px;margin:12px 0 10px;font-size:13px;line-height:1.75;color:#7d2a1e}"+
 "#m2planBar2{display:none!important}"+
 "#tools{padding-bottom:96px!important}"+
 "#pfm:not([data-m2ok]){display:none!important}"+
 "#atbody .m2f64p{display:block;margin:8px 0 0;padding:6px 9px;border-radius:10px;background:#fdf9ee;border:1px solid #f0e6cc;color:#6b6257;font-size:12.5px;line-height:1.7;font-family:inherit}"+
 "#m2prSheet .p64f{text-align:center;font-size:12px;color:#8a8072;line-height:1.7}";
 (document.head||document.documentElement).appendChild(s)}
function sheet(){
 var d=document.getElementById("m2prSheet");if(d)return d;
 d=document.createElement("div");d.id="m2prSheet";d.dir="rtl";
 var h=document.createElement("div");h.className="p64h";
 var b=document.createElement("button");b.className="p64b";b.type="button";b.textContent="‹";b.onclick=function(){d.classList.remove("show")};
 var t=document.createElement("div");t.className="p64t";t.textContent=(window.M2F?window.M2F("fill.tickets","أسعار التذاكر الرسمية"):"أسعار التذاكر الرسمية");
 h.appendChild(b);h.appendChild(t);
 var w=document.createElement("div");w.className="p64w";
 for(var i=0;i<P.length;i++){
  var c=document.createElement("div");c.className="p64c";
  var bb=document.createElement("b");bb.textContent=P[i].n;c.appendChild(bb);
  c.appendChild(row("أجانب",ar(P[i].fa)+" جنيه","طالب "+ar(P[i].fs)));
  c.appendChild(row("مصريين",ar(P[i].ea)+" جنيه","طالب "+ar(P[i].es)));
  w.appendChild(c);
 }
 var wn=document.createElement("div");wn.className="p64warn";
 wn.textContent="لو حد بره الشباك بيبيعلك تذكرة بأكتر من السعر ده، ده نصب. التذكرة من الشباك الرسمي أو الموقع الرسمي بس، وبلاش تدفع لحد على الطريق.";
 w.appendChild(wn);
 var f=document.createElement("div");f.className="p64f";
 f.textContent="الأسعار بالجنيه المصري، وآخر تحديث ٥ ديسمبر ٢٠٢٦. الأسعار بتتغير، اتأكد قبل ما تروح.";
 w.appendChild(f);
 d.appendChild(h);d.appendChild(w);document.body.appendChild(d);
 return d;
}
function row(k,v,s){
 var r=document.createElement("div");r.className="p64r";
 var a=document.createElement("span");a.textContent=k;
 var z=document.createElement("span");z.textContent=v+(s?" · "+s:"");
 r.appendChild(a);r.appendChild(z);return r;
}
function open(){var d=sheet();d.classList.add("show");d.scrollTop=0}
function mkBtn(id){
 var src=document.getElementById("plb");
 if(!src)return null;
 var b=src.cloneNode(true);
 b.id=id;
 b.removeAttribute("data-q");b.removeAttribute("data-k");b.removeAttribute("data-id");
 b.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();open()};
 b.textContent="";
 var sp=document.createElement("span");sp.textContent="\ud83c\udf9f\ufe0f";
 var tx=document.createElement("b");tx.textContent="أسعار التذاكر الرسمية";
 b.appendChild(sp);b.appendChild(tx);
 b.style.cssText="display:flex!important;align-items:center!important;gap:8px!important;width:100%!important;box-sizing:border-box!important;background:#14213d!important;color:#f6e7c1!important;border:1px solid #c9a227!important;border-radius:14px!important;padding:13px 14px!important;margin:0 0 10px!important;font-family:inherit!important;font-size:14.5px!important;font-weight:800!important;cursor:pointer!important;text-align:right!important;justify-content:flex-start!important";
 return b;
}
function btn(){
 var tl=document.getElementById("tools");
 if(!tl)return;
 if(!document.getElementById("m2prBtn")){
  var b=mkBtn("m2prBtn");
  if(!b)return;
  tl.insertBefore(b,tl.firstChild);
 }
 var at=document.getElementById("atbody");
 if(at&&!document.getElementById("m2prBtn2")){
  var b2=mkBtn("m2prBtn2");
  if(b2){b2.style.margin="10px 0 12px!important";at.insertBefore(b2,at.firstChild)}
 }
}
function injectCards(){
 var cs=document.querySelectorAll("#atbody .fi");
 for(var i=0;i<cs.length;i++){
  var c=cs[i];
  if(c.getAttribute("data-f64")==="1")continue;
  var h3=c.querySelector("h3");
  var t=((h3?h3.textContent:"")+" "+(c.getAttribute("data-par")||"")).toLowerCase();
  var idx=-1,note=false;
  if(t.indexOf("grand egyptian")>=0){note=true}
  else if(t.indexOf("giza pyramids")>=0||t.indexOf("sphinx")>=0)idx=0;
  else if(t.indexOf("karnak")>=0||t.indexOf("الكرنك")>=0)idx=1;
  else if(t.indexOf("valley of the kings")>=0||t.indexOf("وادي الملوك")>=0)idx=2;
  else if(t.indexOf("luxor temple")>=0||t.indexOf("معبد الأقصر")>=0)idx=4;
  else if(t.indexOf("philae")>=0||t.indexOf("فيلة")>=0)idx=5;
  else if(t.indexOf("kom ombo")>=0||t.indexOf("كوم أمبو")>=0)idx=6;
  if(idx<0&&!note)continue;
  c.setAttribute("data-f64","1");
  var fb=c.querySelector(".fb")||c;
  var d=document.createElement("div");d.className="m2f64p";
  if(note){d.textContent="🎟️ سعر التذكرة مش مؤكد، اتأكد من الموقع الرسمي قبل ما تروح."}
  else{var p=P[idx];d.textContent="🎟️ أجانب "+ar(p.fa)+" جنيه · مصريين "+ar(p.ea)+" جنيه (طالب "+ar(p.fs)+" / "+ar(p.es)+")"}
  fb.appendChild(d);
 }
}
function allowOpen(ev){
 var n=ev.target;
 for(var i=0;i<5&&n&&n!==document.body;i++){
  if(n.id==="m2f63x"){var m0=document.getElementById("pfm");if(m0)m0.removeAttribute("data-m2ok");return}
  if(n.id==="m2set"||n.id==="m2nameRow"){var m1=document.getElementById("pfm");if(m1)m1.setAttribute("data-m2ok","1");return}
  n=n.parentElement;
 }
 var r=ev.target;
 for(var j=0;j<4&&r&&r!==document.body;j++){
  if(r.classList&&r.classList.contains("m2r")){
   var b=r.querySelector(".tx b");var s=b?b.textContent.trim():"";
   if(/ملفي الشخصي|My profile|Mon profil|Mein Profil/.test(s)){var m2=document.getElementById("pfm");if(m2)m2.setAttribute("data-m2ok","1")}
   return;
  }
  r=r.parentElement;
 }
}
function run(){css();btn();pinBtn();injectCards()}
function pinBtn(){
 var tl=document.getElementById("tools"),b=document.getElementById("m2prBtn");
 if(!tl||!b)return;
 var r=tl.getBoundingClientRect();
 var open=getComputedStyle(tl).display!=="none"&&r.width>120&&r.height>200&&r.left>-40&&r.left<window.innerWidth*0.6;
 b.style.position="fixed";
 b.style.left="12px";b.style.right="12px";b.style.width="auto";
 b.style.bottom="78px";b.style.zIndex="2147482500";
 b.style.boxShadow="0 8px 22px rgba(20,33,61,.38)";
 b.style.display=open?"flex":"none";
}

document.addEventListener("click",allowOpen,true);
setInterval(run,800);
if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
}catch(e){}})();

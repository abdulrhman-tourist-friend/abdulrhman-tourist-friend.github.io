(function(){try{
if(window.__f63)return;window.__f63=1;
var LBL={ar:"الجديد في التطبيق",en:"What's new in the app",fr:"Nouveaut\u00e9s de l'app",de:"Neu in der App"};
var TTL={ar:"الجديد في التطبيق",en:"\u0627\u0644\u062c\u062f\u064a\u062f \u0641\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642",fr:"\u0627\u0644\u062c\u062f\u064a\u062f \u0641\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642",de:"\u0627\u0644\u062c\u062f\u064a\u062f \u0641\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642"};
var BACK={ar:"رجوع",en:"Back",fr:"Retour",de:"Zur\u00fcck"};
var CLOSE={ar:"قفل",en:"Close",fr:"Fermer",de:"Schlie\u00dfen"};
var LOCPROF={ar:"ملفي الشخصي",en:"My profile",fr:"Mon profil",de:"Mein Profil"};
var ABOUT=["عن التطبيق","About the app","About","\u00c0 propos","\u00dcber die App"];
var PROF=["ملفي الشخصي","اسمك وبروفايلك","My profile","My Profile","Mon profil","Mein Profil","Profil"];
var ITEMS=[
 {t:"تيم السيوف بقى صفحة لوحده",d:"دلوقتي تعرف الفريق اللي ورا التطبيق من صفحة كاملة في الإعدادات."},
 {t:"الأرقام بقت عربي-هندي",d:"من أول الإعدادات لآخر التطبيق، الأرقام بقت بالشكل اللي متعوّد عليه: ١ ٢ ٣ ٤ ٥."},
 {t:"التطبيق بأربع لغات",d:"عربي وإنجليزي وفرنساوي وألماني، والزرار اللي فوق بيغيّر اللغة في ثانية."},
 {t:"خطط يومك جوه معلومات مفيدة",d:"شلنا البار من الرئيسية وحطّيناه في معلومات مفيدة، عشان تلاقي الخطط بسرعة والرئيسية تبقى أهدى."},
 {t:"بار تثبيت التطبيق",d:"بقى فيه بار بيقولك نزّل التطبيق على شاشتك، وتفتحه من غير نت."},
 {t:"إصلاحات في الشكل",d:"الخلفية رجعت زي الأصل من غير أي بهتان، وزرار اللغة بقى أوضح وأشيك."}
];
var FOOT="آخر تحديث: ٥ ديسمبر ٢٠٢٦";
function lang(){var l="";try{l=(typeof L!=="undefined"&&L)?L:(localStorage.getItem("lang")||document.documentElement.getAttribute("lang")||localStorage.getItem("m2lang")||"")}catch(e){}
 l=String(l||"ar").slice(0,2).toLowerCase();return LBL[l]?l:"ar"}
function css(){if(document.getElementById("m2f63css"))return;
 var s=document.createElement("style");s.id="m2f63css";
 s.textContent=
 "#m2updSheet{position:fixed;inset:0;z-index:2147483000;background:#faf7f0;color:#1b2a4a;display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:inherit}"+
 "#m2updSheet.show{display:block}"+
 "#m2updSheet .u63h{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:#faf7f0;padding:14px 14px 12px;border-bottom:1px solid #ece5d7}"+
 "#m2updSheet .u63b{border:0;background:#f0ead9;color:#1b2a4a;width:34px;height:34px;border-radius:12px;font-size:17px;line-height:1;cursor:pointer;flex:none}"+
 "#m2updSheet .u63t{font-size:17px;font-weight:800;margin:0}"+
 "#m2updSheet .u63w{padding:14px 14px 30px}"+
 "#m2updSheet .u63c{background:#fff;border:1px solid #ece5d7;border-radius:16px;padding:13px 14px;margin-bottom:10px}"+
 "#m2updSheet .u63c b{display:block;font-size:14.5px;font-weight:800;margin-bottom:5px;color:#1b2a4a}"+
 "#m2updSheet .u63c span{display:block;font-size:13px;line-height:1.65;color:#6f6656}"+
 "#m2updSheet .u63n{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:8px;background:#f6efdc;color:#a9861f;font-size:12px;font-weight:800;margin-left:6px}"+
 "#m2updSheet .u63f{margin-top:6px;text-align:center;font-size:12px;color:#8a8072}"+
 "#pfm{z-index:2147482600!important}"+
 "#pfc{position:relative!important}"+
 "#m2f63x{position:absolute!important;top:8px!important;left:8px!important;width:30px!important;height:30px!important;min-height:30px!important;padding:0!important;border:0!important;border-radius:10px!important;background:#f0ead9!important;color:#6f6656!important;font-size:15px!important;line-height:1!important;font-family:inherit!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:none!important}"+
 "#m2updRow .u63dot{width:8px;height:8px;border-radius:50%;background:#c9a227;flex:none;margin-inline-start:auto}";
 (document.head||document.documentElement).appendChild(s)}
function sheet(){
 var d=document.getElementById("m2updSheet");
 if(d)return d;
 d=document.createElement("div");d.id="m2updSheet";d.dir="rtl";
 var l=lang();
 var h=document.createElement("div");h.className="u63h";
 var b=document.createElement("button");b.className="u63b";b.type="button";b.textContent="‹";b.onclick=function(){d.classList.remove("show")};
 var t=document.createElement("div");t.className="u63t";t.textContent=TTL[l]||TTL.ar;
 h.appendChild(b);h.appendChild(t);
 var w=document.createElement("div");w.className="u63w";
 for(var i=0;i<ITEMS.length;i++){
  var c=document.createElement("div");c.className="u63c";
  var bb=document.createElement("b");bb.textContent=ITEMS[i].t;
  var sp=document.createElement("span");sp.textContent=ITEMS[i].d;
  c.appendChild(bb);c.appendChild(sp);w.appendChild(c);
 }
 var f=document.createElement("div");f.className="u63f";f.textContent=FOOT;w.appendChild(f);
 d.appendChild(h);d.appendChild(w);
 document.body.appendChild(d);
 return d;
}
function openSheet(){var d=sheet();d.classList.add("show");d.scrollTop=0;
 try{localStorage.setItem("m2upd_seen","1");var r=document.getElementById("m2updRow");var dot=r&&r.querySelector(".u63dot");if(dot)dot.remove()}catch(e){}}
function txt(el){return (el&&el.textContent||"").trim()}
function labelOf(row){var b=row.querySelector(".tx b");return txt(b)||txt(row)}
function rows(){var w=document.querySelector("#m2set .m2w");return w?w.children:null}
function mkRow(near){
 var r=near.cloneNode(true);
 r.id="m2updRow";r.setAttribute("data-f63","1");r.style.cursor="pointer";
 var tx=r.querySelector(".tx");if(tx){var b=tx.querySelector("b");if(b)b.textContent=LBL[lang()];var sp=tx.querySelector("span");if(sp)sp.textContent=""}
 var dot=document.createElement("div");dot.className="u63dot";r.appendChild(dot);
 r.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();openSheet()};
 return r;
}
function addRow(){
 if(document.getElementById("m2updRow")){var e=document.getElementById("m2updRow");var b=e.querySelector(".tx b");if(b&&b.textContent!==LBL[lang()])b.textContent=LBL[lang()];return}
 var rs=rows();if(!rs||!rs.length)return;
 var about=null;
 for(var i=0;i<rs.length;i++){if(ABOUT.indexOf(labelOf(rs[i]))>=0){about=rs[i];break}}
 if(!about)return;
 about.parentNode.insertBefore(mkRow(about),about);
}
function openProfile(){
 var c=document.getElementById("pfc"),m=document.getElementById("pfm");
 if(!c||!m)return;
 window.__f63open=1;window.__f61open=1;window.__m2askOpen=1;
 m.hidden=false;m.style.display="flex";
 c.removeAttribute("data-m2off");c.style.display="";
 try{if(window.PROFILE&&window.PROFILE.open)window.PROFILE.open();else{var pb=document.getElementById("pfbox");if(pb)pb.click()}}catch(e){}
 setTimeout(function(){
  var c2=document.getElementById("pfc"),m2=document.getElementById("pfm");
  if(c2){c2.removeAttribute("data-m2off");c2.style.display=""}
  if(m2&&!m2.hidden)m2.style.display="flex";
  window.__f63open=1;window.__f61open=1;
 },90);
}
function wireProf(){
 var rs=rows();if(!rs)return;
 for(var i=0;i<rs.length;i++){
  var r=rs[i];
  if(PROF.indexOf(labelOf(r))<0)continue;
  if(r.getAttribute("data-f63p")==="1")continue;
  r.setAttribute("data-f63p","1");
  r.style.cursor="pointer";
  r.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();openProfile()};
 }
}
function guard(){
 var m=document.getElementById("pfm"),c=document.getElementById("pfc");
 if(!m||!c)return;
 var shown=(m.style.display!=="none")&&!m.hidden;
 if(shown&&!window.__f63open&&!window.__f61open&&c.getAttribute("data-m2off")==="1"){
  m.hidden=true;m.style.display="none";
 }
}
function closeDlg(){
 var m=document.getElementById("pfm"),c=document.getElementById("pfc");
 if(c){c.style.display="none";c.setAttribute("data-m2off","1")}
 if(m){m.hidden=true;m.style.display="none"}
 window.__f63open=0;window.__f61open=0;window.__m2askOpen=0;
}
function addClose(){
 var c=document.getElementById("pfc");if(!c)return;
 var b=document.getElementById("m2f63x");
 if(!b){
  b=document.createElement("button");b.id="m2f63x";b.type="button";b.textContent="\u2715";
  b.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();if(ev&&ev.stopPropagation)ev.stopPropagation();closeDlg()};
  c.appendChild(b);
 }
 var lb=CLOSE[lang()]||CLOSE.ar;
 if(b.getAttribute("aria-label")!==lb)b.setAttribute("aria-label",lb);
}
function dedupe(){
 var rs=rows();if(!rs)return;
 var ms=[];
 for(var i=0;i<rs.length;i++){if(PROF.indexOf(labelOf(rs[i]))>=0)ms.push(rs[i])}
 if(ms.length<2)return;
 var want=LOCPROF[lang()]||LOCPROF.ar,keep=null;
 for(var j=0;j<ms.length;j++){if(labelOf(ms[j])===want){keep=ms[j];break}}
 if(!keep)keep=ms[0];
 for(var k=0;k<ms.length;k++){if(ms[k]!==keep){ms[k].style.display="none";if(ms[k].parentNode)ms[k].parentNode.removeChild(ms[k])}}
}
function run(){css();dedupe();addRow();wireProf();addClose();guard()}
setInterval(run,700);
if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
document.addEventListener("click",function(){setTimeout(run,80)},true);
}catch(e){}})();

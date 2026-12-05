(function(){try{
if(window.__f61)return;window.__f61=1;
var T={
 ar:{hi:"اسمك إيه يا صاحبي؟",sub:"الاسم بيتحفظ على موبايلك. مفيش إيميل ولا رقم تليفون.",ph:"اكتب اسمك",go:"يلا نبدأ",skip:"كمّل من غير اسم"},
 en:{hi:"What is your name, my friend?",sub:"Your name stays on your phone. No email, no phone number.",ph:"Type your name",go:"Let's go",skip:"Continue without a name"},
 fr:{hi:"Comment vous appelez-vous, mon ami ?",sub:"Le nom reste sur votre téléphone. Pas d'e-mail ni de numéro.",ph:"Écrivez votre nom",go:"C'est parti",skip:"Continuer sans nom"},
 de:{hi:"Wie heißen Sie, mein Freund?",sub:"Der Name bleibt auf Ihrem Handy. Keine E-Mail, keine Nummer.",ph:"Schreiben Sie Ihren Namen",go:"Los geht's",skip:"Ohne Namen weiter"}
};
function lang(){
  var l="";
  try{l=localStorage.getItem("m2lang")||localStorage.getItem("lang")||""}catch(e){}
  if(!l){try{if(typeof L!=="undefined"&&L)l=L}catch(e){}}
  l=String(l||"ar").slice(0,2).toLowerCase();
  return T[l]?l:"ar";
}
function guest(){try{return localStorage.getItem("m2guest")==="1"}catch(e){return false}}
function hasProfile(){
  try{
    var p=JSON.parse(localStorage.getItem("sayyah_profile_v1")||"null");
    return !!(p&&p.name);
  }catch(e){return false}
}
function hideDialog(){
  var c=document.getElementById("pfc"),m=document.getElementById("pfm");
  if(c){c.style.display="none";c.setAttribute("data-m2off","1")}
  if(m){m.hidden=true;m.style.display="none"}
  window.__m2askOpen=0;
}
function gate(){
  var c=document.getElementById("pfc"),m=document.getElementById("pfm");
  if(!c||!m)return;
  var cardShown=(c.style.display!=="none")&&(c.getAttribute("data-m2off")!=="1")&&!m.hidden;
  if(!cardShown){ if(window.__f61open)window.__f61open=0; return; }
  if(window.__f61open)return;
  if(guest()||hasProfile())hideDialog();
}
function tr(){
  var c=document.getElementById("pfc");
  if(!c)return;
  var t=T[lang()];
  var g=document.getElementById("pfg");
  if(g){
    var h3=c.querySelector("h3");
    if(h3&&h3.textContent!==t.hi)h3.textContent=t.hi;
    var p=c.querySelector("p");
    if(p&&p.textContent!==t.sub)p.textContent=t.sub;
    var inp=document.getElementById("pfn");
    if(inp&&inp.placeholder!==t.ph)inp.placeholder=t.ph;
    if(g.textContent!==t.go)g.textContent=t.go;
  }
  var sk=c.querySelector(".m2skip");
  if(sk&&sk.textContent!==t.skip)sk.textContent=t.skip;
}
function openProfile(){
  var c=document.getElementById("pfc"),m=document.getElementById("pfm");
  if(!c||!m)return;
  window.__f61open=1;
  window.__m2askOpen=1;
  m.hidden=false;m.style.display="flex";
  c.removeAttribute("data-m2off");c.style.display="";
  try{
    if(window.PROFILE&&window.PROFILE.open)window.PROFILE.open();
    else{var pb=document.getElementById("pfbox");if(pb)pb.click()}
  }catch(e){}
  setTimeout(function(){
    var c2=document.getElementById("pfc"),m2=document.getElementById("pfm");
    if(c2){c2.removeAttribute("data-m2off");c2.style.display=""}
    if(m2&&!m2.hidden)m2.style.display="flex";
    window.__m2askOpen=1;window.__f61open=1;
    tr();
  },90);
}
function wireRow(){
  var row=document.getElementById("m2nameRow");
  if(!row)return;
  if(row.getAttribute("data-f61")!=="1"){
    row.setAttribute("data-f61","1");
    row.style.cursor="pointer";
    row.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();openProfile()};
  }
  var nm="";
  try{var p=JSON.parse(localStorage.getItem("sayyah_profile_v1")||"null");nm=p&&p.name?String(p.name):""}catch(e){}
  var sp=row.querySelector("span");
  if(nm&&sp&&(sp.textContent||"").trim()!==nm)sp.textContent=nm;
}
function run(){gate();tr();wireRow()}
setInterval(run,300);
if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
document.addEventListener("click",function(){setTimeout(run,60)},true);
}catch(e){}})();

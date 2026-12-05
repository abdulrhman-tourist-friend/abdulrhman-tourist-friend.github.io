(function(){try{
if(window.__f60)return;window.__f60=1;
function css(){
  if(document.getElementById("m2f60css"))return;
  var s=document.createElement("style");s.id="m2f60css";
  s.textContent=
  "#m2lang4btn{position:absolute!important;top:12px!important;right:12px!important;left:auto!important;bottom:auto!important;"+
  "display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;"+
  "height:32px!important;min-height:32px!important;padding:0 11px!important;margin:0!important;border-radius:999px!important;"+
  "background:#14213d!important;border:1px solid #c9a227!important;color:#f6e7c1!important;"+
  "font-family:inherit!important;font-size:12.5px!important;font-weight:800!important;line-height:1!important;"+
  "white-space:nowrap!important;box-shadow:0 3px 10px rgba(20,33,61,.28)!important;z-index:6!important;"+
  "cursor:pointer!important;overflow:visible!important;transform:none!important;width:auto!important;"+
  "max-width:calc(100vw - 24px)!important;box-sizing:border-box!important;-webkit-tap-highlight-color:transparent!important}"+
  "#m2lang4btn svg{flex:none!important;width:15px!important;height:15px!important;display:block!important}"+
  "#m2lang4btn svg,#m2lang4btn svg *{stroke:#f6e7c1!important;fill:none!important}"+
  "#m2lang4btn span{color:#f6e7c1!important;font-size:12.5px!important;line-height:1!important;overflow:visible!important;white-space:nowrap!important}"+
  "#m2lang4btn span.m2chev{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:10px!important;height:10px!important}";
  (document.head||document.documentElement).appendChild(s);
}
function pfm(){
  var m=document.getElementById("pfm"),c=document.getElementById("pfc");
  if(!m||!c)return;
  var cardOff=(c.getAttribute("data-m2off")==="1")||c.style.display==="none";
  if(cardOff){
    if(!m.hidden||m.style.display!=="none"){m.hidden=true;m.style.display="none"}
  }else{
    if(m.hidden||m.style.display==="none"){m.hidden=false;m.style.display="flex"}
  }
}
function btn(){
  var b=document.getElementById("m2lang4btn");
  if(!b)return;
  var sp=b.querySelectorAll("span");
  for(var i=0;i<sp.length;i++){
    var t=(sp[i].textContent||"").trim();
    if(t==="\u25be"||t==="\u25bf"||t==="\u02c5"||t==="\u25bc"){
      if(!sp[i].querySelector("svg")){
        sp[i].className="m2chev";
        sp[i].innerHTML='<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="#f6e7c1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"></path></svg>';
      }
    }
  }
}
function run(){css();pfm();btn()}
setInterval(run,600);
if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
}catch(e){}})();

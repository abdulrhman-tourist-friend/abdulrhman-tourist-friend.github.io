(function(){try{
if(window.__t58)return;window.__t58=1;
var NAMES=["عبدالرحمن هاني فتحي ابراهيم","الاء ناصر محمد بكير","اسراء اشرف محمد ابو الاسعاد","اسماء مجدي محمود عبدالباسط","اسماء محمد الحسيني احمد","شهد اشرف امين عرابي","شهد محمد نجيب محمد","شهد محمد عبدالرحمن عباس","هاجر احمد حامد حمزه","محمود حسن نصر","نور الدين محمود احمد إمام احمد","نور الدين ابراهيم علي حسن","احمد خالد سعيد انور","احمد ابراهيم يوسف الضوي","احمد عزت عبدالحميد علي"];
function ar(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
var pg=null,st=0;
function close(){if(!pg)return;pg.style.display="none"}
function back(){close();st=0;try{if(history.state&&history.state.t58)history.back()}catch(e){}}
function build(){
  pg=document.createElement("div");pg.id="t58page";pg.setAttribute("dir","rtl");
  pg.style.cssText="position:fixed;inset:0;z-index:2147483002;background:#f5efe2;display:none;flex-direction:column;font-family:inherit;text-align:right";
  var head=document.createElement("div");
  head.style.cssText="background:#1b2a4a;color:#fff;padding:14px 16px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 6px 18px rgba(27,42,74,.22);flex:0 0 auto";
  var bk=document.createElement("button");bk.type="button";bk.setAttribute("aria-label","رجوع");
  bk.style.cssText="background:rgba(255,255,255,.14);border:0;border-radius:12px;width:38px;height:38px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;padding:0;flex:0 0 auto";
  bk.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  bk.onclick=back;
  var tt=document.createElement("div");tt.style.cssText="flex:1;min-width:0";
  var h=document.createElement("div");h.textContent="تيم السيوف";h.style.cssText="font-weight:800;font-size:19px";
  var sub=document.createElement("div");sub.textContent="مشروع التخرج";sub.style.cssText="font-size:12.5px;color:#dcc99a;margin-top:2px";
  tt.appendChild(h);tt.appendChild(sub);
  head.appendChild(bk);head.appendChild(tt);
  pg.appendChild(head);
  var body=document.createElement("div");
  body.style.cssText="flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 26px";
  var card=document.createElement("div");
  card.style.cssText="background:#fffdf7;border:1px solid #eadfc8;border-radius:18px;padding:4px 14px;box-shadow:0 10px 26px rgba(27,42,74,.07)";
  for(var i=0;i<NAMES.length;i++){
    var r=document.createElement("div");
    r.style.cssText="display:flex;align-items:center;gap:12px;padding:11px 0"+(i<NAMES.length-1?";border-bottom:1px solid #f0e7d5":"");
    var num=document.createElement("div");
    num.textContent=ar(i+1);
    num.style.cssText="min-width:28px;height:28px;border-radius:50%;background:#f3ecdd;color:#a8822f;font-weight:800;font-size:12.5px;display:flex;align-items:center;justify-content:center;flex:0 0 auto";
    var nm=document.createElement("div");
    nm.textContent=NAMES[i];
    nm.style.cssText="flex:1;color:#22304a;font-size:14.5px;line-height:1.55;font-weight:600";
    r.appendChild(num);r.appendChild(nm);
    if(i===0){
      var cp=document.createElement("div");
      cp.textContent="قائد الفريق";
      cp.style.cssText="background:#1b2a4a;color:#f3e6bf;font-size:11px;font-weight:700;border-radius:999px;padding:4px 9px;white-space:nowrap;flex:0 0 auto";
      r.appendChild(cp);
    }
    card.appendChild(r);
  }
  body.appendChild(card);
  pg.appendChild(body);
  document.body.appendChild(pg);
}
function open(){
  if(!pg)build();
  pg.style.display="flex";
  if(!st){st=1;try{history.pushState({t58:1},"",location.href)}catch(e){}}
}
function wire(){
  var row=document.getElementById("m2teamRow");
  if(row&&!row.__t58){
    var c=row.cloneNode(true);c.__t58=1;c.onclick=open;
    if(row.parentNode)row.parentNode.replaceChild(c,row);
  }
  try{window.M2TEAM={open:open}}catch(e){}
}
window.addEventListener("popstate",function(){if(pg&&pg.style.display!=="none"){st=0;close()}});
document.addEventListener("keydown",function(e){if(e&&e.key==="Escape"&&pg&&pg.style.display!=="none")back()});
setInterval(wire,900);wire();
window.T58={open:open,close:back};
}catch(e){}})();

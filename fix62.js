(function(){try{
if(window.__f62)return;window.__f62=1;
var AR={t:"تحديث النهارده من عبد الرحمن هاني",s:"المطور",d:"٥ ديسمبر ٢٠٢٦",items:[
 "تيم السيوف بقى في صفحة لوحده، تفتحها من الإعدادات.",
 "الأرقام في الإعدادات بقت عربي-هندي.",
 "التطبيق شغال بأربع لغات: عربي وإنجليزي وفرنساوي وألماني.",
 "خطة يومك نقلناها جوّه معلومات مفيدة.",
 "زرار تثبيت التطبيق على الشاشة الرئيسية.",
 "خلفية الرئيسية رجعت واضحة، وزرار اللغة بقى أوضح."
]};
var EN={t:"Today's update from Abdelrahman Hany",s:"Developer",d:"5 December 2026",items:[
 "Team Seyouf now has its own page, opened from Settings.",
 "Numbers in Settings are now Arabic-Indic.",
 "The app works in four languages: Arabic, English, French and German.",
 "Plan your day moved into Useful info.",
 "An install button for your home screen.",
 "The home background is clear again, and the language button is clearer."
]};
function lang(){var l="";try{l=localStorage.getItem("m2lang")||localStorage.getItem("lang")||""}catch(e){}return String(l||"ar").slice(0,2).toLowerCase()}
function data(){return lang()==="ar"?AR:EN}
function render(box){
  var d=data();
  var head=box.querySelector("div");
  var ul=[];
  for(var i=0;i<d.items.length;i++)ul.push("<li>"+d.items[i]+"</li>");
  var html='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">'+
   '<div style="font-weight:800;color:#1b2a4a;font-size:17px">'+(lang()==="ar"?"تحديثات البرنامج":"App updates")+'</div>'+
   '<button type="button" style="background:none;border:0;font-size:18px;color:#8a8072;cursor:pointer">\u2715</button></div>'+
   '<div style="text-align:right;margin-bottom:14px"><div style="font-weight:800;color:#1b2a4a;font-size:15px">'+d.t+'</div>'+
   '<div style="color:#9a8f7d;font-size:12px;margin:2px 0 8px">'+d.s+" · "+d.d+'</div>'+
   '<ul style="margin:0;padding-right:18px;color:#4a4438;font-size:13.5px;line-height:1.85">'+ul.join("")+'</ul></div>';
  if(head&&head.parentNode)head.parentNode.innerHTML=html;
  var bt=box.querySelector("button");
  if(bt)bt.onclick=function(){box.style.display="none"};
}
function fix(){
  var box=document.getElementById("m2updbox");
  if(!box)return;
  if(box.getAttribute("data-f62")==="1")return;
  var inner=box.firstElementChild;
  if(!inner)return;
  box.setAttribute("data-f62","1");
  render(box);
}
function arm(){
  var box=document.getElementById("m2updbox");
  if(box)box.removeAttribute("data-f62");
}
setInterval(fix,300);
document.addEventListener("click",function(){arm();setTimeout(fix,120)},true);
}catch(e){}})();

(function(){try{
if(window.__f59)return;window.__f59=1;
var SKIP=/^(INPUT|TEXTAREA|SCRIPT|STYLE|SVG|CANVAS|SELECT|OPTION|CODE|PRE)$/;
function ar(s){return s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function conv(root){
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while(n=tw.nextNode()){if(/[0-9]/.test(n.nodeValue))list.push(n)}
  for(var i=0;i<list.length;i++){
    var t=list[i],e=t.parentElement;
    if(!e)continue;
    if(SKIP.test(e.tagName))continue;
    if(e.closest&&e.closest(".m2tm"))continue;
    var v=ar(t.nodeValue);
    if(v!==t.nodeValue)t.nodeValue=v;
  }
}
function run(){var p=document.getElementById("m2set");if(p)conv(p)}
function watch(){
  var p=document.getElementById("m2set");
  if(!p||p.__f59w)return;
  p.__f59w=1;
  try{new MutationObserver(function(){run()}).observe(p,{childList:true,subtree:true,characterData:true})}catch(e){}
}
setInterval(function(){watch();run()},900);
watch();run();
}catch(e){}})();

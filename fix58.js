/* one person row in settings, real name on it, and the offline map row with a plain note */
(function(){try{
 var KEY='sayyah_profile_v1';
 function tx(el){ return (el.textContent||'').replace(/\s+/g,' ').trim(); }
 function pname(s){
  try{ var e=s.querySelector('.m2pc .nm')||document.querySelector('.m2pc .nm'); if(e){ var v=tx(e); if(v) return v; } }catch(x){}
  try{ var p=JSON.parse(localStorage.getItem(KEY)||'null'); if(p&&p.name) return String(p.name); }catch(x){}
  return '';
 }
 function mkOff(){
  var r=document.createElement('div'); r.className='m2r'; r.id='m2offMapRow'; r.style.cursor='default';
  var a=document.createElement('div'); a.textContent='خريطة المدينة أوفلاين'; r.appendChild(a);
  var b=document.createElement('div'); b.style.color='#8a8072'; b.style.fontSize='12.5px'; b.textContent='صورة الخريطة مش متاحة لسه'; r.appendChild(b);
  return r;
 }
 function fix(){
  var s=document.getElementById('m2set'); if(!s) return;
  var nameRow=document.getElementById('m2nameRow');
  var rows=[].slice.call(s.querySelectorAll('.m2r'));
  var prof=null;
  for(var i=0;i<rows.length;i++){
   if(rows[i].id==='m2nameRow') continue;
   if(tx(rows[i])==='ملفي الشخصي'){ prof=rows[i]; break; }
  }
  var name=pname(s);
  if(nameRow){
   var b=nameRow.querySelector('b');
   if(b && tx(b)!=='ملفي الشخصي') b.textContent='ملفي الشخصي';
   var sp=nameRow.querySelector('span');
   if(sp && name && tx(sp)!==name) sp.textContent=name;
   if(nameRow.getAttribute('data-pf')!=='1'){
    nameRow.setAttribute('data-pf','1');
    nameRow.onclick=function(ev){ ev.preventDefault(); var p=document.getElementById('pfbox'); if(p) p.click(); };
   }
   if(prof && prof.parentElement) prof.parentElement.removeChild(prof);
  }
  var anchor=nameRow||prof;
  if(anchor && anchor.parentElement && !document.getElementById('m2offMapRow')){
   anchor.parentElement.insertBefore(mkOff(), anchor.nextSibling);
  }
 }
 var n=0,iv=setInterval(function(){
  var s=document.getElementById('m2set');
  if(s){ clearInterval(iv); try{ new MutationObserver(function(){ fix(); }).observe(s,{childList:true,subtree:true}); }catch(e){} fix(); }
  else if(++n>240) clearInterval(iv);
 },500);
 document.addEventListener('click',function(){ setTimeout(fix,80); },true);
}catch(e){}})();

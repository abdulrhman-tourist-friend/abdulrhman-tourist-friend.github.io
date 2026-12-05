/* m2plan: خطط يومك. تبني خطة يومك من أماكن التطبيق وتنزلها ملف تقويم .ics */
(function(){ try{
 if(window.__m2plan) return; window.__m2plan=1;
 try{
   if(!document.getElementById('m2planCss')){
     var st=document.createElement('style'); st.id='m2planCss';
     st.textContent='.m2planTime::-webkit-calendar-picker-indicator{display:none!important;opacity:0;width:0;margin:0}.m2planTime::-webkit-datetime-edit{padding:0}';
     (document.head||document.documentElement).appendChild(st);
   }
 }catch(e){}

 var KEY='m2plan';
 var CITY={cairo:'القاهرة',alex:'الإسكندرية',luxor:'الأقصر',aswan:'أسوان',qena:'قنا',sinai:'سانت كاترين',newvalley:'الواحات',siwa:'سيوة'};
 var TXT={
  ar:{title:'خطط يومك',sub:'اختار الأماكن والوقت، وننزلها على تقويمك',date:'التاريخ',add:'ضيف مكان',empty:'لسه مفيش أماكن. اضغط "ضيف مكان" وابدأ.',down:'نزّل ملف التقويم',share:'شارك الخطة',clear:'فضّي الخطة',mins:'دقيقة',search:'دوّر على مكان',note:'الملف بيفتح في تقويم الموبايل أو جوجل كالندر، وفيه تنبيه قبل كل مكان بنص ساعة.',pick:'اختار مكان',end:'لحد'},
  en:{title:'Plan your day',sub:'Pick the places and times, then add them to your calendar',date:'Date',add:'Add a place',empty:'No places yet. Tap "Add a place" to start.',down:'Download the calendar file',share:'Share the plan',clear:'Clear the plan',mins:'min',search:'Search a place',note:'The file opens in your phone calendar or Google Calendar, with a 30 minute reminder before each stop.',pick:'Pick a place',end:'till'},
  fr:{title:'Planifiez votre journée',sub:'Choisissez les lieux et les heures, puis ajoutez-les à votre calendrier',date:'Date',add:'Ajouter un lieu',empty:'Aucun lieu pour le moment. Touchez "Ajouter un lieu".',down:'Télécharger le fichier calendrier',share:'Partager le plan',clear:'Vider le plan',mins:'min',search:'Chercher un lieu',note:'Le fichier souvre dans le calendrier du téléphone ou Google Agenda, avec un rappel 30 minutes avant chaque étape.',pick:'Choisir un lieu',end:'jusqu à'},
  de:{title:'Tag planen',sub:'Orte und Zeiten wählen, dann in den Kalender legen',date:'Datum',add:'Ort hinzufügen',empty:'Noch keine Orte. Tippe auf "Ort hinzufügen".',down:'Kalenderdatei laden',share:'Plan teilen',clear:'Plan leeren',mins:'Min',search:'Ort suchen',note:'Die Datei öffnet im Handy-Kalender oder Google Kalender, mit Erinnerung 30 Minuten vor jedem Stopp.',pick:'Ort wählen',end:'bis'}
 };
 function lang(){ try{ var k=localStorage.getItem('m2lang')||'ar'; return TXT[k]?k:'ar'; }catch(e){ return 'ar'; } }
 function T(){ return TXT[lang()]; }
 function isAr(){ return lang()==='ar'; }
 function ad(n){ var s=String(n); return isAr()?s.replace(/[0-9]/g,function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }):s; }
 function pad(n){ return (n<10?'0':'')+n; }
 function toMin(hhmm){ var a=String(hhmm||'09:00').split(':'); return (parseInt(a[0],10)||0)*60+(parseInt(a[1],10)||0); }
 function fromMin(m){ m=((m%1440)+1440)%1440; var h=Math.floor(m/60), mi=m%60; return pad(h)+':'+pad(mi); }
 function endTime(it){
   var e=fromMin(toMin(it.t)+(it.dur||90));
   var h=parseInt(e.slice(0,2),10), mi=parseInt(e.slice(3,5),10), h12=h%12; if(h12===0) h12=12;
   var s=ad(h12); if(mi) s+=':'+pad(mi);
   return s+(h<12?' ص':' م');
 }
 function tomorrow(){ var d=new Date(); d.setDate(d.getDate()+1); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
 function load(){ try{ var o=JSON.parse(localStorage.getItem(KEY)||'null'); if(o&&o.items) return o; }catch(e){} return {date:tomorrow(),items:[]}; }
 function save(st){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
 function places(){ var g=window.M2GEO; return (g&&g.places)?g.places:[]; }

 /* ---------- the .ics ---------- */
 function esc(s){ return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n'); }
 function pad2(n){ return (n<10?'0':'')+n; }
 function stampUTC(d){ return d.getUTCFullYear()+pad2(d.getUTCMonth()+1)+pad2(d.getUTCDate())+'T'+pad2(d.getUTCHours())+pad2(d.getUTCMinutes())+pad2(d.getUTCSeconds())+'Z'; }
 function at(dateStr,hhmm,addMin){
   var y=parseInt(dateStr.slice(0,4),10), mo=parseInt(dateStr.slice(5,7),10)-1, d=parseInt(dateStr.slice(8,10),10);
   var dt=new Date(y,mo,d,0,0,0);
   dt.setMinutes(dt.getMinutes()+toMin(hhmm)+(addMin||0));
   return {d:dt.getFullYear()+pad2(dt.getMonth()+1)+pad2(dt.getDate()), t:pad2(dt.getHours())+pad2(dt.getMinutes())};
 }
 function buildIcs(st){
   var L=[];
   L.push('BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//My Egyptian Friend//Day plan//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH');
   L.push('X-WR-CALNAME:'+esc('خطة يومي'));
   L.push('X-WR-TIMEZONE:Africa/Cairo');
   L.push('BEGIN:VTIMEZONE','TZID:Africa/Cairo','X-LIC-LOCATION:Africa/Cairo');
   L.push('BEGIN:STANDARD','TZOFFSETFROM:+0200','TZOFFSETTO:+0200','TZNAME:EET','DTSTART:19700101T000000','END:STANDARD');
   L.push('BEGIN:DAYLIGHT','TZOFFSETFROM:+0200','TZOFFSETTO:+0300','TZNAME:EEST','DTSTART:19700424T000000','RRULE:FREQ=YEARLY;BYMONTH=4;BYDAY=-1TH','END:DAYLIGHT');
   L.push('END:VTIMEZONE');
   var now=stampUTC(new Date());
   (st.items||[]).forEach(function(it,i){
     var s=at(st.date||'',it.t||'09:00',0), e=at(st.date||'',it.t||'09:00',(it.dur||90));
     L.push('BEGIN:VEVENT');
     L.push('UID:m2plan-'+String(st.date||'').replace(/-/g,'')+'-'+i+'-'+Math.random().toString(36).slice(2,8)+'@myegyptianfriend');
     L.push('DTSTAMP:'+now);
     L.push('DTSTART;TZID=Africa/Cairo:'+s.d+'T'+s.t+'00');
     L.push('DTEND;TZID=Africa/Cairo:'+e.d+'T'+e.t+'00');
     L.push('SUMMARY:'+esc(it.ar));
     L.push('LOCATION:'+esc((it.k||it.ar)+', Egypt'));
     if(it.lat&&it.lon) L.push('GEO:'+it.lat+';'+it.lon);
     L.push('DESCRIPTION:'+esc('خطة يوم من تطبيق صاحبي المصري'));
     L.push('BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:'+esc(it.ar),'END:VALARM');
     L.push('END:VEVENT');
   });
   L.push('END:VCALENDAR');
   return L.map(foldLine).join('\r\n')+'\r\n';
 }
 function foldLine(l){
   var out=[], cur='', n=0;
   for(var i=0;i<l.length;i++){
     var ch=l.charAt(i), b=0;
     try{ b=encodeURIComponent(ch).replace(/%[0-9A-F]{2}/g,'x').length; }catch(e){ b=1; }
     if(n+b>73){ out.push(cur); cur=' '+ch; n=1+b; }
     else { cur+=ch; n+=b; }
   }
   out.push(cur);
   return out.join('\r\n');
 }
 function fname(st){ return 'plan-'+(st.date||'day')+'.ics'; }
 function needItems(st){ if(st.items&&st.items.length) return true; alert(isAr()?'حدد الأماكن الأول':(lang()==='fr'?'Choisissez d abord les lieux':'Wähle zuerst die Orte')); return false; }
 function download(st){
   if(!needItems(st)) return;
   var blob=new Blob([buildIcs(st)],{type:'text/calendar;charset=utf-8'});
   var url=URL.createObjectURL(blob);
   var a=document.createElement('a'); a.href=url; a.download=fname(st);
   document.body.appendChild(a); a.click();
   setTimeout(function(){ URL.revokeObjectURL(url); if(a.parentNode) a.parentNode.removeChild(a); },1500);
 }
 function share(st){
   if(!needItems(st)) return;
   var txt=buildIcs(st), file=null;
   try{ file=new File([txt],fname(st),{type:'text/calendar'}); }catch(e){}
   if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
     navigator.share({files:[file],title:'خطة يومي'}).catch(function(){});
     return;
   }
   download(st);
 }

 function fmtDate(ds){
   try{
     var y=parseInt(String(ds).slice(0,4),10), mo=parseInt(String(ds).slice(5,7),10)-1, d=parseInt(String(ds).slice(8,10),10);
     var dt=new Date(y,mo,d);
     var loc={ar:'ar-EG',en:'en-GB',fr:'fr-FR',de:'de-DE'}[lang()]||'ar-EG';
     return new Intl.DateTimeFormat(loc,{weekday:'long',day:'numeric',month:'long'}).format(dt);
   }catch(e){ return String(ds||''); }
 }
 function ymdOf(dt){ return dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate()); }
 /* ---------- the panel ---------- */
 function open(){
   var old=document.getElementById('m2planBox'); if(old&&old.parentNode) old.parentNode.removeChild(old);
   var st=load(), t=T();
   var w=document.createElement('div'); w.id='m2planBox';
   w.style.cssText='position:fixed;inset:0;z-index:2147483640;background:#0f1626;display:flex;flex-direction:column;font-family:inherit;color:#f3ead8;direction:'+(isAr()?'rtl':'ltr');
   var hd=document.createElement('div'); hd.style.cssText='display:flex;align-items:center;gap:10px;padding:14px 14px 10px';
   var ti=document.createElement('div'); ti.style.cssText='flex:1;min-width:0';
   var h1=document.createElement('div'); h1.textContent=t.title; h1.style.cssText='font-weight:800;font-size:17px';
   var h2=document.createElement('div'); h2.textContent=t.sub; h2.style.cssText='font-size:11.5px;color:#a89c88;margin-top:2px';
   ti.appendChild(h1); ti.appendChild(h2);
   var x=document.createElement('button'); x.type='button'; x.textContent='✕';
   x.style.cssText='background:#1d2942;border:0;border-radius:999px;width:34px;height:34px;font-size:16px;color:#f3ead8;cursor:pointer';
   x.onclick=function(){ if(w.parentNode) w.parentNode.removeChild(w); };
   hd.appendChild(ti); hd.appendChild(x); w.appendChild(hd);

   var body=document.createElement('div');
   body.style.cssText='flex:1;overflow:auto;background:#fffdf7;color:#1b2a4a;border-radius:18px 18px 0 0;padding:12px 12px 18px';
   w.appendChild(body);

   var drow=document.createElement('div');
   drow.style.cssText='display:flex;align-items:center;gap:8px;background:#f7f0df;border:1px solid #e2d6bb;border-radius:12px;padding:8px 10px;margin-bottom:10px';
   var dl=document.createElement('div'); dl.textContent=t.date; dl.style.cssText='font-size:12.5px;font-weight:800;color:#6b6257;white-space:nowrap';
   var di=document.createElement('button'); di.type='button'; di.textContent=fmtDate(st.date||tomorrow());
   di.setAttribute('data-m2keep','1');
   di.style.cssText='flex:1;min-width:0;border:0;background:transparent;font-family:inherit;font-size:13.5px;font-weight:800;color:#1b2a4a;text-align:center;cursor:pointer;padding:4px 2px';
   di.onclick=function(){ dayPick(di); };
   drow.appendChild(dl); drow.appendChild(di); body.appendChild(drow);

   var list=document.createElement('div'); list.id='m2planList'; body.appendChild(list);

   var addb=document.createElement('button'); addb.type='button'; addb.textContent='+ '+t.add;
   addb.style.cssText='width:100%;border:1px dashed #c9a227;background:#fdf7e6;color:#1b2a4a;border-radius:12px;padding:11px;font-size:13.5px;font-weight:800;font-family:inherit;cursor:pointer;margin:4px 0 10px';
   addb.onclick=pick; body.appendChild(addb);

   var note=document.createElement('div'); note.textContent=t.note;
   note.style.cssText='font-size:10.5px;color:#a89c88;line-height:1.6;margin:0 2px 10px';
   body.appendChild(note);

   var act=document.createElement('div'); act.style.cssText='display:flex;gap:8px';
   var db=document.createElement('button'); db.type='button'; db.textContent=t.down;
   db.style.cssText='flex:1;border:0;background:#1b2a4a;color:#f6e7c1;border-radius:12px;padding:13px;font-size:13.5px;font-weight:800;font-family:inherit;cursor:pointer';
   db.onclick=function(){ download(load()); };
   var sb=document.createElement('button'); sb.type='button'; sb.textContent=t.share;
   sb.style.cssText='border:1px solid #1b2a4a;background:#fff;color:#1b2a4a;border-radius:12px;padding:13px 14px;font-size:13.5px;font-weight:800;font-family:inherit;cursor:pointer';
   sb.onclick=function(){ share(load()); };
   act.appendChild(db); act.appendChild(sb); body.appendChild(act);

   var cl=document.createElement('button'); cl.type='button'; cl.textContent=t.clear;
   cl.style.cssText='width:100%;border:0;background:transparent;color:#a89c88;padding:10px;font-size:12px;font-weight:700;font-family:inherit;cursor:pointer;margin-top:6px';
   cl.onclick=function(){ if(!confirm(t.clear)) return; var s=load(); s.items=[]; save(s); paint(); };
   body.appendChild(cl);

   document.body.appendChild(w);

   function paint(){ paintList(); }
   function paintList(){
     st=load();
     var tt=T();
     list.innerHTML='';
     if(!st.items.length){
       var e=document.createElement('div'); e.textContent=tt.empty;
       e.style.cssText='font-size:12.5px;color:#8a8072;padding:14px 6px;text-align:center;line-height:1.7';
       list.appendChild(e); return;
     }
     st.items.forEach(function(it,i){
       var row=document.createElement('div');
       row.setAttribute('data-m2keep','1');
       row.style.cssText='background:#fff;border:1px solid #e6dbc6;border-radius:12px;padding:8px 10px;margin-bottom:7px';
       var l1=document.createElement('div'); l1.style.cssText='display:flex;align-items:center;gap:8px';
       var tv=(it.t||'09:00'), th=parseInt(tv.slice(0,2),10), tmn=parseInt(tv.slice(3,5),10);
       if(isNaN(th)) th=9; if(isNaN(tmn)) tmn=0;
       var hsel=document.createElement('select');
       hsel.style.cssText='flex:0 0 48px;width:48px;min-width:48px;border:1px solid #e2d6bb;border-radius:9px;padding:5px 1px;font-family:inherit;font-size:12px;font-weight:800;color:#1b2a4a;text-align:center;background:#fdfaf1;cursor:pointer';
       for(var hh=0;hh<24;hh++){
         var ho=document.createElement('option'); ho.value=String(hh);
         if(isAr()){ var h12=hh%12; if(h12===0) h12=12; ho.textContent=ad(h12)+' '+(hh<12?'ص':'م'); }
         else ho.textContent=pad(hh);
         if(hh===th) ho.selected=true;
         hsel.appendChild(ho);
       }
       var mlist=[0,15,30,45]; if(mlist.indexOf(tmn)<0){ mlist.push(tmn); mlist.sort(function(a,b){return a-b;}); }
       var msel=document.createElement('select');
       msel.style.cssText='flex:0 0 44px;width:44px;min-width:44px;border:1px solid #e2d6bb;border-radius:9px;padding:5px 1px;font-family:inherit;font-size:12px;font-weight:800;color:#1b2a4a;text-align:center;background:#fdfaf1;cursor:pointer';
       mlist.forEach(function(mv){
         var mo=document.createElement('option'); mo.value=String(mv); mo.textContent=ad(pad(mv));
         if(mv===tmn) mo.selected=true;
         msel.appendChild(mo);
       });
       function setT(){ var s=load(); s.items[i].t=pad(parseInt(hsel.value,10))+':'+pad(parseInt(msel.value,10)); save(s); paintList(); }
       hsel.onchange=setT; msel.onchange=setT;
       var nm=document.createElement('div'); nm.textContent=it.ar;
       nm.style.cssText='flex:1;min-width:0;font-weight:800;font-size:13px;color:#1b2a4a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
       var cityTop=document.createElement('div'); cityTop.textContent=CITY[it.city]||'';
       cityTop.style.cssText='flex:none;font-size:9.5px;color:#a89c88;white-space:nowrap';
       l1.appendChild(hsel); l1.appendChild(msel); l1.appendChild(nm); l1.appendChild(cityTop);

       var l2=document.createElement('div'); l2.style.cssText='display:flex;align-items:center;gap:6px;margin-top:6px;font-size:10.5px;color:#8a8072;flex-wrap:wrap';
       var sel=document.createElement('select');
       sel.style.cssText='border:1px solid #e2d6bb;border-radius:7px;background:#fdfaf1;color:#1b2a4a;font-family:inherit;font-size:10.5px;font-weight:800;padding:2px 2px;cursor:pointer';
       [45,60,90,120,150,180,240].forEach(function(v){
         var o=document.createElement('option'); o.value=String(v); o.textContent=ad(v)+' '+tt.mins;
         if((it.dur||90)===v) o.selected=true;
         sel.appendChild(o);
       });
       sel.onchange=function(){ var s=load(); s.items[i].dur=parseInt(sel.value,10)||90; save(s); paintList(); };

       var endEl=document.createElement('div'); endEl.textContent='→ '+endTime(it); endEl.style.cssText='white-space:nowrap;font-weight:800;color:#6b6257';
       var sp=document.createElement('div'); sp.style.cssText='flex:1';
       var ops=document.createElement('div'); ops.style.cssText='display:flex;gap:3px;flex:none';
       var up=document.createElement('button'); up.type='button'; up.textContent='↑';
       up.style.cssText='border:0;background:#f2e9d6;border-radius:7px;width:24px;height:22px;font-size:11px;color:#1b2a4a;cursor:pointer;line-height:1;padding:0';
       up.onclick=function(){ if(i===0) return; var s=load(); var a=s.items.splice(i,1)[0]; s.items.splice(i-1,0,a); save(s); paintList(); };
       var dn=document.createElement('button'); dn.type='button'; dn.textContent='↓';
       dn.style.cssText=up.style.cssText;
       dn.onclick=function(){ var s=load(); if(i>=s.items.length-1) return; var a=s.items.splice(i,1)[0]; s.items.splice(i+1,0,a); save(s); paintList(); };
       var rm=document.createElement('button'); rm.type='button'; rm.textContent='✕';
       rm.style.cssText='border:0;background:#f7e3e3;border-radius:7px;width:24px;height:22px;font-size:10px;color:#a33;cursor:pointer;line-height:1;padding:0';
       rm.onclick=function(){ var s=load(); s.items.splice(i,1); save(s); paintList(); };
       ops.appendChild(up); ops.appendChild(dn); ops.appendChild(rm);
       l2.appendChild(sel); l2.appendChild(sp); l2.appendChild(endEl); l2.appendChild(ops);

       row.appendChild(l1); row.appendChild(l2);
       list.appendChild(row);
     });
   }

   function dayPick(btn){
     var ov=document.createElement('div'); ov.id='m2planDay';
     ov.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(15,22,38,.62);display:flex;align-items:flex-end;direction:'+(isAr()?'rtl':'ltr');
     var sh=document.createElement('div');
     sh.style.cssText='background:#fffdf7;color:#1b2a4a;width:100%;max-height:70vh;overflow:auto;border-radius:18px 18px 0 0;padding:12px 12px 16px;font-family:inherit';
     var base=new Date(); base.setHours(0,0,0,0);
     var cur=load().date||tomorrow();
     for(var k=0;k<21;k++){
       var dt=new Date(base.getFullYear(),base.getMonth(),base.getDate()+k);
       var ds=ymdOf(dt);
       var b=document.createElement('button'); b.type='button';
       b.setAttribute('data-m2keep','1');
       b.textContent=fmtDate(ds);
       var on=(ds===cur);
       b.style.cssText='width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid '+(on?'#c9a227':'#efe4cd')+';background:'+(on?'#fdf4dd':'#fff')+';color:#1b2a4a;border-radius:11px;padding:11px 12px;font-size:13px;font-weight:800;font-family:inherit;cursor:pointer;margin-bottom:6px;text-align:'+(isAr()?'right':'left');
       b.onclick=(function(dstr){
         return function(){ var s=load(); s.date=dstr; save(s); if(btn) btn.textContent=fmtDate(dstr); if(ov.parentNode) ov.parentNode.removeChild(ov); };
       })(ds);
       sh.appendChild(b);
     }
     ov.appendChild(sh);
     ov.onclick=function(e){ if(e.target===ov&&ov.parentNode) ov.parentNode.removeChild(ov); };
     document.body.appendChild(ov);
   }

   function pick(){
     var t3=T();
     var ov=document.createElement('div'); ov.id='m2planPick';
     ov.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(15,22,38,.62);display:flex;align-items:flex-end;direction:'+(isAr()?'rtl':'ltr');
     var sh=document.createElement('div');
     sh.style.cssText='background:#fffdf7;color:#1b2a4a;width:100%;max-height:82vh;overflow:auto;border-radius:18px 18px 0 0;padding:12px 12px 16px;font-family:inherit';
     var head=document.createElement('div'); head.style.cssText='display:flex;align-items:center;gap:8px;margin-bottom:8px';
     var tt2=document.createElement('div'); tt2.textContent=t3.pick; tt2.style.cssText='flex:1;font-weight:800;font-size:15px';
     var cx=document.createElement('button'); cx.type='button'; cx.textContent='✕';
     cx.style.cssText='background:#f2e9d6;border:0;border-radius:999px;width:30px;height:30px;font-size:14px;color:#1b2a4a;cursor:pointer';
     cx.onclick=function(){ if(ov.parentNode) ov.parentNode.removeChild(ov); };
     head.appendChild(tt2); head.appendChild(cx); sh.appendChild(head);
     var q=document.createElement('input'); q.type='search'; q.placeholder=t3.search;
     q.style.cssText='width:100%;border:1px solid #e2d6bb;border-radius:10px;padding:9px 10px;font-family:inherit;font-size:13px;margin-bottom:8px;background:#fdfaf1;color:#1b2a4a;outline:none';
     sh.appendChild(q);
     var box=document.createElement('div'); sh.appendChild(box);
     function draw(){
       var v=(q.value||'').trim().toLowerCase(); box.innerHTML='';
       var P=places();
       if(!P.length){ var e=document.createElement('div'); e.textContent='…'; e.style.cssText='padding:14px;color:#8a8072'; box.appendChild(e); return; }
       P.filter(function(p){ return !v || (p.ar+' '+p.k).toLowerCase().indexOf(v)>=0; }).forEach(function(p){
         var b=document.createElement('button'); b.type='button';
         b.setAttribute('data-m2keep','1');
         b.style.cssText='width:100%;display:flex;align-items:center;gap:8px;border:0;border-bottom:1px solid #f4ecda;background:transparent;padding:11px 2px;font-family:inherit;cursor:pointer;text-align:'+(isAr()?'right':'left');
         var nm=document.createElement('div'); nm.textContent=p.ar; nm.style.cssText='flex:1;font-weight:800;font-size:13px;color:#1b2a4a';
         var ci=document.createElement('div'); ci.textContent=CITY[p.city]||''; ci.style.cssText='font-size:10.5px;color:#8a8072;white-space:nowrap';
         b.appendChild(nm); b.appendChild(ci);
         b.onclick=function(){
           var s=load(); if(!s.items) s.items=[];
           var last=s.items[s.items.length-1], t0='09:00';
           if(last&&last.t) t0=fromMin(toMin(last.t)+(last.dur||90)+30);
           s.items.push({k:p.k,ar:p.ar,city:p.city,lat:p.lat,lon:p.lon,t:t0,dur:90});
           save(s); paintList();
           if(ov.parentNode) ov.parentNode.removeChild(ov);
         };
         box.appendChild(b);
       });
     }
     q.oninput=draw;
     ov.appendChild(sh);
     ov.onclick=function(e){ if(e.target===ov&&ov.parentNode) ov.parentNode.removeChild(ov); };
     document.body.appendChild(ov);
     draw();
   }

   paint();
 }

 window.__m2planOpen=open;
 window.__m2planIcs=function(){ return buildIcs(load()); };

 /* ---------- the row in settings, and a thin bar on home ---------- */
 function settingsRow(){
   var set=document.getElementById('m2set'); if(!set) return;
   if(document.getElementById('m2planRow')) return;
   var r=document.createElement('div'); r.id='m2planRow'; r.className='m2r';
   r.style.cursor='pointer'; r.setAttribute('data-m2keep','1');
   var a=document.createElement('div'); a.textContent='خطط يومك';
   var b=document.createElement('div'); b.textContent='‹'; b.style.color='#8a8072';
   r.appendChild(a); r.appendChild(b);
   r.onclick=function(){ open(); };
   if(set.firstChild) set.insertBefore(r,set.firstChild); else set.appendChild(r);
 }
 function homeBar(){
   var host=document.getElementById('h4in'); if(!host) return;
   if(document.getElementById('m2planBar')) return;
   var b=document.createElement('div'); b.id='m2planBar';
   b.setAttribute('data-m2keep','1');
   b.style.cssText='margin:8px 16px 2px;display:flex;align-items:center;gap:10px;background:#1b2a4a;border-radius:14px;padding:10px 12px;font-family:inherit;cursor:pointer;color:#f6e7c1';
   var ic=document.createElement('div'); ic.textContent='🗓️'; ic.style.cssText='font-size:18px;line-height:1';
   var tx=document.createElement('div'); tx.style.cssText='flex:1;min-width:0';
   var t1=document.createElement('div'); t1.textContent=T().title; t1.style.cssText='font-weight:800;font-size:13px';
   var t2=document.createElement('div'); t2.textContent=T().sub; t2.style.cssText='font-size:10.5px;color:#c9bd9e;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
   tx.appendChild(t1); tx.appendChild(t2);
   var ar=document.createElement('div'); ar.textContent='‹'; ar.style.cssText='font-size:15px;color:#c9bd9e';
   b.appendChild(ic); b.appendChild(tx); b.appendChild(ar);
   b.onclick=function(){ open(); };
   var wx=document.getElementById('m2wxBar');
   if(wx&&wx.parentNode===host) host.insertBefore(b,wx.nextSibling); else host.appendChild(b);
 }
 function boot(){
   function tick(){
     try{ settingsRow(); homeBar(); }catch(e){}
     /* keep the bar label in step with the language */
     var b=document.getElementById('m2planBar');
     if(b&&b.children.length===2){
       var tx=b.children[1], t=T();
       if(tx.children[0]&&tx.children[0].textContent!==t.title) tx.children[0].textContent=t.title;
       if(tx.children[1]&&tx.children[1].textContent!==t.sub) tx.children[1].textContent=t.sub;
     }
   }
   setInterval(tick,1500); tick();
 }
 boot();
}catch(e){} })();

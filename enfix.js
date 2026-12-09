(function(){
  try{
    function lang(){
      try{
        if(typeof window.L==='string'&&window.L)return window.L;
        return localStorage.getItem('m2lang')||localStorage.getItem('lang')||'ar';
      }catch(e){return 'ar'}
    }
    var SUB=[
      ['أهلا بك يا صديقي في مصر','Welcome to Egypt, my friend'],
      ['نزّل المدينة وافتحها من غير نت','Download the city and open it offline'],
      ['المواصلات والأسعار وحاسبة السعر العادل','Transport, prices and the fair price calculator'],
      ['جولة صوتية بالـGPS','GPS audio tour'],
      ['جولات جاهزة','tours ready'],
      ['في الطريق','on the way'],
      ['صافي معظم الوقت','Mostly clear'],
      ['النهاردة','Today'],
      ['أيام','days'],
      ['حدّد مكانك','Set your location'],
      ['طوارئ عاجلة','Emergency'],
      ['كل المحافظات','All governorates'],
      ['القليوبية','Qalyubia'],
      ['الشرقية','Sharqia'],
      ['الدقهلية','Dakahlia'],
      ['البحيرة','Beheira'],
      ['المنوفية','Menoufia'],
      ['الغربية','Gharbia'],
      ['كفر الشيخ','Kafr El Sheikh'],
      ['دمياط','Damietta'],
      ['بورسعيد','Port Said'],
      ['الإسماعيلية','Ismailia'],
      ['السويس','Suez'],
      ['شمال سيناء','North Sinai'],
      ['جنوب سيناء','South Sinai'],
      ['البحر الأحمر','Red Sea'],
      ['الوادي الجديد','New Valley'],
      ['مطروح','Matrouh'],
      ['قنا','Qena'],
      ['رحلاتي','My trips'],
      ['إغلاق','Close'],
      ['مسافر جوه مصر؟','Travelling inside Egypt?'],
      ['خريطة المدينة أوفلاين','Offline city map'],
      ['دور على مكان أو محافظة','Search a place or governorate'],
      ['دوّر على مكان أو محافظة','Search a place or governorate'],
      ['أهرامات الجيزة','Giza Pyramids'],
      ['أبو الهول','The Sphinx'],
      ['سقارة','Saqqara'],
      ['دهشور','Dahshur'],
      ['ميدوم','Meidum'],
      ['معابد الكرنك','Karnak Temple'],
      ['معبد الأقصر','Luxor Temple'],
      ['وادي الملوك','Valley of the Kings'],
      ['الجيزة','Giza'],
      ['بني سويف','Beni Suef'],
      ['الأقصر','Luxor'],
      ['أسوان','Aswan'],
      ['القاهرة','Cairo'],
      ['الإسكندرية','Alexandria']
    ];
    var ARL=/[\u0600-\u06FF]/, ARD=/[٠-٩]/;
    var DIG={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
    function conv(t){return t.replace(/[٠-٩]/g,function(c){return DIG[c]})}
    function fixNode(n){
      var raw=n.nodeValue; if(!raw)return;
      var t=raw.trim(); if(!t)return;
      if(!ARL.test(t)&&!ARD.test(t))return;
      var out=t.replace(/[\u200B-\u200F\u061C\uFEFF\u00AD]/g,'');
      for(var i=0;i<SUB.length;i++){ if(out.indexOf(SUB[i][0])>-1) out=out.split(SUB[i][0]).join(SUB[i][1]); }
      if(ARD.test(out))out=conv(out);
      if(out===t)return;
      var lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0];
      n.nodeValue=lead+out+trail;
    }
    function sweep(root){
      if(!root)return;
      if(root.nodeType===3){fixNode(root);return}
      if(root.nodeType!==1)return;
      var tag=(root.tagName||'').toLowerCase();
      if(tag==='script'||tag==='style'||tag==='textarea')return;
      var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
      while(n=w.nextNode())fixNode(n);
    }
    function attrs(){
      try{
        var els=document.querySelectorAll('[placeholder],[title],[aria-label]');
        for(var i=0;i<els.length;i++){
          var e=els[i];
          ['placeholder','title','aria-label'].forEach(function(a){
            var v=e.getAttribute(a); if(!v)return;
            if(!ARL.test(v))return;
            var o=v;
            for(var k=0;k<SUB.length;k++){ if(o.indexOf(SUB[k][0])>-1) o=o.split(SUB[k][0]).join(SUB[k][1]); }
            if(ARD.test(o))o=conv(o);
            if(o!==v)e.setAttribute(a,o);
          });
        }
      }catch(e){}
    }
    function run(){ if(lang()==='ar')return; sweep(document.body); attrs(); }
    var tmr=null;
    function later(){ if(tmr)clearTimeout(tmr); tmr=setTimeout(run,120); }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();later()});
    else{run();later()}
    try{new MutationObserver(function(){later()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
    document.addEventListener('click',function(){later()},true);
    setInterval(later,1500);
  }catch(e){}
})();

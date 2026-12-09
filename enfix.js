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
      ['الكل','All'],
      ['جوباص','GoBus'],
      ['قطر','Train'],
      ['باص','Bus'],
      ['🏨 فنادق ومطاعم','🏨 Hotels and restaurants'],
      ['فنادق ومطاعم','Hotels and restaurants'],
      ['أسعار التذاكر الرسمية','Official ticket prices'],
      ['حدد مكانك','Set your location'],
      ['الأهرامات وهضبة Giza','The Pyramids and the Giza plateau'],
      ['المتحف المصري في التحرير','The Egyptian Museum in Tahrir'],
      ['معبد الكرنك','Karnak Temple'],
      ['معبد كوم أمبو','Kom Ombo Temple'],
      ['معبد فيلة','Philae Temple'],
      ['أجانب','Foreigners'],
      ['مصريين','Egyptians'],
      ['لو حد بره الشباك بيبيعلك تذكرة بأكتر من السعر ده، ده نصب. التذكرة من الشباك الرسمي أو الموقع الرسمي بس، وبلاش تدفع لحد على الطريق.','If someone outside the ticket window offers you a ticket for more than this price, it is a scam. Buy only from the official window or the official website, and do not pay anyone on the way.'],
      ['الأسعار بالجنيه المصري، وآخر تحديث 5 ديسمبر 2026. الأسعار بتتغير، اتأكد قبل ما تروح.','Prices are in Egyptian pounds, last updated 5 December 2026. Prices change, so check before you go.'],
      ['مسافر جوه مصر؟','Travelling inside Egypt?'],
      ['خريطة المدينة أوفلاين','Offline city map'],
      ['دور على مكان أو محافظة','Search place…'],
      ['دوّر على مكان أو محافظة','Search place…'],
      ['مسافر جوه مصر؟','Travelling inside Egypt?'],
      ['أسعار بالجنيه لرحلة عيلة ٤ أفراد. اختار ميزانيتك وشوف المحطات اللي على قدها، والمواصلات الرسمية تحت.','EGP prices for a family of 4. Pick your budget to see the stops that fit, with official transport below.'],
      ['يوم واحد بس','One day only'],
      ['يوم واحد','One day'],
      ['مواصلات بأسعار رسمية','Official transport prices'],
      ['جوباص القاهرة ← الإسكندرية','GoBus Cairo to Alexandria'],
      ['جوباص القاهرة ← الأقصر','GoBus Cairo to Luxor'],
      ['القاهرة ← الإسكندرية','Cairo to Alexandria'],
      ['القاهرة ← الأقصر','Cairo to Luxor'],
      ['القاهرة ← أسوان','Cairo to Aswan'],
      ['قطر ٦٥ أو ٩٠ جنيه','Train 65 or 90 EGP'],
      ['قطر من ٢٩٠ جنيه (ثانية مكيفة)','Train from 290 EGP (2nd class AC)'],
      ['قطر من ٢٩٠ جنيه','Train from 290 EGP'],
      ['قطر من ١٥٠ جنيه (تهوية) أو ٢٥٠ (ثالثة مكيفة)','Train from 150 EGP (fan) or 250 (3rd class AC)'],
      ['قطر من ١٥٠ جنيه','Train from 150 EGP'],
      ['من ٢١٠ جنيه','From 210 EGP'],
      ['قطر أو جوباص','Train or GoBus'],
      ['باص من القاهرة أو من إسكندرية','Bus from Cairo or Alexandria'],
      ['باص من القاهرة أو من مطروح','Bus from Cairo or Matrouh'],
      ['من إسكندرية باص أو ميكروباص ساعة','Bus or one-hour microbus from Alexandria'],
      ['باص أو بعربيتك','Bus or your own car'],
      ['عربية من الفيوم','Car from Fayoum'],
      ['طيران أو باص من أسوان ٣ ساعات','Flight or 3-hour bus from Aswan'],
      ['طيران لشرم وبعدها باص ساعة','Flight to Sharm then a one-hour bus'],
      ['باص أو طيران','Bus or flight'],
      ['طيران أو باص','Flight or bus'],
      ['سكة حديد مصر','Egyptian National Railways'],
      ['أسعار القطارات بعد زيادة يوليو ٢٠٢٦، وأسعار جوباص فبراير ٢٠٢٦. الحجز من الموقع الرسمي بس.','Train prices after the July 2026 increase, GoBus prices from February 2026. Book only through the official site.'],
      ['رحلات يوم واحد','Day trips'],
      ['السخنة · رأس سدر · الإسماعيلية · الفيوم · وادي الحيتان','Sokhna · Ras Sedr · Ismailia · Fayoum · Wadi El Hitan'],
      ['رشيد · العلمين','Rosetta · Alamein'],
      ['أسعار اليوم للفرد تقديرية لـ ٢٠٢٦ (سكن وأكل وتنقل)، مش أسعار رسمية. أسعار المواصلات فوق من المصادر الرسمية.','Per-person day prices are estimates for 2026 (stay, food and transport), not official prices. Transport prices above come from official sources.'],
      ['ينفع تروح وترجع في نفس اليوم','You can go and come back the same day'],
      ['من إسكندرية','From Alexandria'],
      ['من القاهرة','From Cairo'],
      ['مرسى مطروح','Marsa Matrouh'],
      ['العلمين الجديدة','New Alamein'],
      ['العين السخنة','Ain Sokhna'],
      ['رأس سدر','Ras Sedr'],
      ['وادي الحيتان','Wadi El Hitan'],
      ['أبو سمبل','Abu Simbel'],
      ['شرم الشيخ','Sharm El Sheikh'],
      ['الغردقة','Hurghada'],
      ['المنيا','Minya'],
      ['أسيوط','Assiut'],
      ['سوهاج','Sohag'],
      ['الفيوم','Fayoum'],
      ['رشيد','Rosetta'],
      ['دهب','Dahab'],
      ['سيوة','Siwa'],
      ['طول السنة، وأحلى في الخريف','All year, best in autumn'],
      ['طول السنة','All year'],
      ['يوليو وأغسطس','July and August'],
      ['الصيف والخريف','Summer and autumn'],
      ['الربيع والخريف','Spring and autumn'],
      ['الشتا والربيع','Winter and spring'],
      ['نوفمبر لـ مارس','November to March'],
      ['أكتوبر لـ مارس','October to March'],
      ['أكتوبر لـ أبريل','October to April'],
      ['الصيف','Summer'],
      ['الشتا','Winter'],
      ['الكورنيش والمكتبة وقلعة قايتباي وأكلة سمك على البحر','The Corniche, the library, Qaitbay Citadel and fish by the sea'],
      ['أنضف بحر في مصر، وعجيبة على ٢٤ كم منها','The cleanest sea in Egypt, with Agiba beach along 24 km'],
      ['أبراج العلمين والممشى والمتحف الروماني','Alamein towers, the promenade and the Roman museum'],
      ['بيت زكي وأبو مندور وأحلى سمك في الدلتا','Beit Zaki, Abu Mandour and the best fish in the Delta'],
      ['الممشى السياحي والمتحف الحربي وأكلة سمك','The tourist promenade, the military museum and fish'],
      ['قناة السويس والبحيرات المرة والمتحف','The Suez Canal, the Bitter Lakes and the museum'],
      ['أقرب بحر للقاهرة، ساعة ونص على الطريق','The closest sea to Cairo, an hour and a half away'],
      ['بحر هادي ورخيص وقريب','Quiet, cheap and close'],
      ['وادي الريان وبحيرة قارون والسواقي','Wadi El Rayan, Lake Qarun and the waterwheels'],
      ['محمية تراث عالمي وحفريات حيتان','A World Heritage reserve with whale fossils'],
      ['بني حسن وتونة الجبل ومقابر الأشراف','Beni Hasan, Tuna El Gebel and the nobles tombs'],
      ['دير المحرق وأبو تيج','Deir El Muharraq and Abu Tig'],
      ['أبيدوس ومعبد سيتي الأول','Abydos and the temple of Seti I'],
      ['الكرنك ووادي الملوك، أكبر متحف مفتوح في العالم','Karnak and the Valley of the Kings, the largest open museum in the world'],
      ['النيل والفيلة ومعبد فيلة','The Nile, Elephantine and Philae Temple'],
      ['تعامد الشمس ٢٢ فبراير و٢٢ أكتوبر','The sun alignment on 22 February and 22 October'],
      ['شعاب مرجانية وجزيرة الجفتون','Coral reefs and Giftun Island'],
      ['راس محمد ونعمة والبلو هول','Ras Mohammed, Naama Bay and the Blue Hole'],
      ['أرخص وأحلى غطس في مصر','The cheapest and best diving in Egypt'],
      ['عين كليوباترا والغروب على بحيرة الملح','Cleopatras Spring and sunset over the salt lake'],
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
    var RE=[
      [/^(.+?) كم من (?:Cairo|القاهرة) · (.+)$/, function(m,a,b){return a+' km from Cairo · '+b}],
      [/^من (.+?) جنيه للفرد في اليوم$/, function(m,a){return 'From '+a+' EGP per person per day'}],
      [/^أحسن وقت: (.+)$/, function(m,a){return 'Best time: '+a}],
      [/^(.+?) محطة$/, function(m,a){return a+' stops'}],
      [/^لحد (.+?) جنيه$/, function(m,a){return 'Up to '+a+' EGP'}],
      [/^(.+?) جنيه · طالب (.+)$/, function(m,a,b){return 'EGP '+a+' \u00b7 student '+b}]
    ];
    SUB.sort(function(a,b){return b[0].length-a[0].length});
    var ARL=/[\u0600-\u06FF]/, ARD=/[٠-٩]/;
    var DIG={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
    function conv(t){return t.replace(/[٠-٩]/g,function(c){return DIG[c]})}
    function fixNode(n){
      var raw=n.nodeValue; if(!raw)return;
      var t=raw.trim(); if(!t)return;
      if(!ARL.test(t)&&!ARD.test(t))return;
      var out=t.replace(/[\u200B-\u200F\u061C\uFEFF\u00AD]/g,'');
      for(var r=0;r<RE.length;r++){ out=out.replace(RE[r][0],RE[r][1]); }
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
    function dirfix(){
      try{
        var ids=['m2tr','m2prSheet'];
        var a2=lang()==='ar';
        for(var i=0;i<ids.length;i++){
          var p=document.getElementById(ids[i]);
          if(!p)continue;
          if(a2){
            if(p.getAttribute('dir')!=='rtl')p.setAttribute('dir','rtl');
            if(p.style.direction)p.style.direction='';
          }else{
            if(p.getAttribute('dir')!=='ltr')p.setAttribute('dir','ltr');
            if(p.style.direction!=='ltr')p.style.direction='ltr';
          }
        }
      }catch(e){}
    }
    function run(){
      var a=lang()==='ar';
      if(!a){ sweep(document.body); attrs(); }
      dirfix();
    }
    var tmr=null;
    function later(){ if(tmr)clearTimeout(tmr); tmr=setTimeout(run,120); }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();later()});
    else{run();later()}
    try{new MutationObserver(function(){later()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
    document.addEventListener('click',function(){later()},true);
    setInterval(later,1500);
  }catch(e){}
})();

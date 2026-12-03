/* more ways to ask for top picks per governorate */
(function(){try{if(typeof QAkw!=='function')return;
var G={alex:{ar:['اسكندرية','الاسكندرية','إسكندرية','الإسكندرية','اسكندريه'],en:['alexandria']},cairo:{ar:['القاهرة','القاهره','مصر القديمة'],en:['cairo']},giza:{ar:['الجيزة','الجيزه','الاهرامات'],en:['giza']},aswan:{ar:['اسوان','أسوان'],en:['aswan']},hurghada:{ar:['الغردقة','الغردقه'],en:['hurghada']},sharm:{ar:['شرم الشيخ','شرم'],en:['sharm el sheikh','sharm']},matruh:{ar:['مطروح','مرسى مطروح','الساحل الشمالي'],en:['matrouh','marsa matrouh','north coast']},dahab:{ar:['دهب'],en:['dahab']}};
var AP=['احسن الفنادق في ','افضل الفنادق في ','احسن فندق في ','فنادق في ','فنادق ','احسن مطاعم في ','افضل مطاعم في ','مطاعم مشهورة في ','اكل في ','اقعد فين في ','انام فين في ','احسن الشواطئ في ','افضل شواطئ في ','شواطئ في ','شواطئ ','ترشيحات في ','ترشيحات '];
var EP=['best hotels in ','top hotels in ','hotels in ','where to stay in ','best restaurants in ','where to eat in ','best beaches in ','beaches in ','top picks in ','recommendations in '];
var m={};
Object.keys(G).forEach(function(k){var a=[];G[k].ar.forEach(function(n){AP.forEach(function(p){a.push(p+n)})});G[k].en.forEach(function(n){EP.forEach(function(p){a.push(p+n)})});m['p36-picks-'+k]=a});
QAkw(m);}catch(e){}})();

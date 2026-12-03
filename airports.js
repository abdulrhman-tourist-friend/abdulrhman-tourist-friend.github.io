/* ===== airports section ===== */
(function(){
var W='https://en.wikipedia.org/wiki/',WV='https://en.wikivoyage.org/wiki/Egypt',LIST=W+'List_of_airports_in_Egypt',PL='https://www.ppiaf.org/sites/default/files/documents/2018-01/Master_Plan_for_Egypt_Future_National_Airports_Development_and_Potential_PPPs_%E2%80%93_Part_1.pdf';
/* tier: i=international with regular flights, j=international by name, small traffic, d=mostly domestic, l=charter or no regular flights, u=status not confirmed */
var D=[
['cai','مطار القاهرة الدولي','Cairo International Airport','القاهرة','Cairo','CAI','HECA','i',
'أكبر وأزحم مطار في مصر وأهم بوابة دخول. في مصر الجديدة (هليوبوليس) شمال شرق القاهرة، حوالي 15 كم من منطقة الأعمال. هو المركز الرئيسي لمصر للطيران، وخدم حوالي 30.9 مليون مسافر سنة 2024.',
'The biggest and busiest airport in Egypt and the main entry point. It is in Heliopolis, northeast of Cairo, about 15 km from the business area. It is the main hub of EgyptAir and served about 30.9 million passengers in 2024.',[W+'Cairo_International_Airport'],['مطار القاهرة','cairo airport','CAI','مطار مصر الدولي'],''],
['aly','مطار الإسكندرية الدولي (برج العرب)','Alexandria International Airport (Borg El Arab)','الإسكندرية','Alexandria','ALY','HEAX','i',
'المطار الرئيسي لإسكندرية والدلتا. على بعد حوالي 40 كم جنوب غرب المدينة في برج العرب. اتسمّى الأول مطار برج العرب الدولي، واتغير اسمه لمطار الإسكندرية الدولي والكود بقى HEAX من 4 سبتمبر 2025. الصالة الجديدة اشتغلت من 1 يناير 2025. مطار النزهة القديم اتقفل للرحلات سنة 2012 حسب ويكيبيديا.',
'The main airport for Alexandria and the Nile Delta, about 40 km southwest of the city in Borg El Arab. It was first called Borg El Arab International and was renamed Alexandria International (ICAO code HEAX) on 4 September 2025. The new terminal started operating on 1 January 2025. The old El Nouzha airport was closed to flights in 2012, according to Wikipedia.',[W+'Borg_El_Arab_International_Airport'],['مطار الاسكندريه','مطار برج العرب','برج العرب','مطار النزهه','alexandria airport','borg el arab airport','borg el arab','ALY','HBE','el nouzha airport'],'اسم المطار والكود اتغيروا في 2025، فممكن تلاقي المواقع القديمة بتسميه برج العرب أو بكود HBE. الكود الحالي ALY.|The name and code changed in 2025, so older sites may say Borg El Arab or code HBE. The current code is ALY.'],
['hrg','مطار الغردقة الدولي','Hurghada International Airport','الغردقة','Hurghada','HRG','HEGN','i',
'تاني أكتر مطار زحمة في مصر بعد القاهرة. بعيد حوالي 5 كم جنوب غرب الدهار (وسط الغردقة). فيه صالتين (تيرمينال 1 و2).',
'The second busiest airport in Egypt after Cairo. It is about 5 km southwest of El Dahar (central Hurghada). It has two passenger terminals (Terminal 1 and 2).',[W+'Hurghada_International_Airport'],['مطار الغردقه','hurghada airport','HRG'],''],
['ssh','مطار شرم الشيخ الدولي','Sharm El Sheikh International Airport','شرم الشيخ','Sharm El Sheikh','SSH','HESH','i',
'تالت أكتر مطار زحمة في مصر بعد القاهرة والغردقة، ومن أزحم المطارات في الشرق الأوسط. بيخدم منتجعات جنوب سيناء.',
'The third busiest airport in Egypt after Cairo and Hurghada, and one of the busiest in the Middle East. It serves the resorts of South Sinai.',[W+'Sharm_El_Sheikh_International_Airport'],['مطار شرم الشيخ','sharm airport','sharm el sheikh airport','SSH'],''],
['lxr','مطار الأقصر الدولي','Luxor International Airport','الأقصر','Luxor','LXR','HELX','i',
'المطار الرئيسي للأقصر، على بعد حوالي 6 كم شرق المدينة. رحلات شارتر كتير بتنزل فيه عشان وادي الملوك والنيل. فيه بنك ومكتب صرافة وفري شوب ومكتب مساعدة سياحية.',
'The main airport of Luxor, about 6 km east of the city. Many charter flights land here for the Valley of the Kings and the Nile. It has a bank, a currency exchange office, duty free and a tourist help desk.',[W+'Luxor_International_Airport'],['مطار الاقصر','luxor airport','LXR'],''],
['rmf','مطار مرسى علم الدولي','Marsa Alam International Airport','مرسى علم','Marsa Alam','RMF','HEMA','i',
'على بعد حوالي 60 كم شمال مرسى علم. وجهة مهمة لرحلات الطيران السياحية من أوروبا، وفيه رحلات منتظمة وشارتر.',
'About 60 km north of Marsa Alam town. It is an important destination for leisure flights from Europe, with scheduled and charter flights.',[W+'Marsa_Alam_International_Airport'],['مطار مرسي علم','مطار مرسى علم','marsa alam airport','RMF'],''],
['spx','مطار سفنكس الدولي','Sphinx International Airport','الجيزة','Giza','SPX','HESX','u',
'مطار عام بيخدم الجيزة غرب القاهرة على طريق القاهرة إسكندرية الصحراوي. أول رحلة دولية له كانت من الأردن في 1 يناير 2020، ورحلات مجدولة من شرم الشيخ بدأت 2 نوفمبر 2022. ويكيبيديا نفسها بتقول إنه شغال بس لسه بيتجهز، وفيه توسعة اتخططت عشان زيارات المتحف المصري الكبير.',
'A public airport serving Giza, west of Cairo, on the Cairo to Alexandria desert road. Its first international flight was from Jordan on 1 January 2020, and scheduled flights from Sharm El Sheikh started on 2 November 2022. Wikipedia itself says it is operational but still being fitted out, and an expansion was planned for Grand Egyptian Museum visitors.',[W+'Sphinx_International_Airport'],['مطار سفنكس','مطار سفينكس','مطار الجيزه','sphinx airport','giza airport','SPX'],'اتأكد من شركة الطيران الأول، لأن الرحلات هنا محدودة وبتتغير.|Check with the airline first, flights here are limited and change.'],
['asw','مطار أسوان الدولي','Aswan International Airport','أسوان','Aswan','ASW','HESN','d',
'اسمه دولي بس ويكيبيديا بتوصفه إنه مطار محلي. بعيد حوالي 16 كم جنوب غرب أسوان. اتبنى سنة 1956 واتطور في 1992 و1999.',
'The name says international, but Wikipedia describes it as a domestic airport. It is about 16 km southwest of Aswan. It was built in 1956 and upgraded in 1992 and 1999.',[W+'Aswan_International_Airport'],['مطار اسوان','aswan airport','ASW'],''],
['abs','مطار أبو سمبل','Abu Simbel Airport','أبو سمبل','Abu Simbel','ABS','HEBL','d',
'مطار إقليمي صغير بيخدم قرية أبو سمبل ومعابدها في أقصى الجنوب. خدم 119,326 مسافر سنة 2011. ويكي فوياج بتقول إن فيه رحلات مباشرة من القاهرة.',
'A small regional airport serving Abu Simbel village and its temples in the far south. It served 119,326 passengers in 2011. Wikivoyage says there are direct flights from Cairo.',[W+'Abu_Simbel_Airport',WV],['مطار ابو سمبل','abu simbel airport','ABS'],''],
['dbb','مطار العلمين الدولي','El Alamein International Airport','العلمين','El Alamein','DBB','HEAL','j',
'على الساحل الشمالي، حوالي 160 كم غرب الإسكندرية. فيه صالة واحدة تتحمل 600 مسافر في الساعة. اسمه دولي، ومخطط 2018 كان بيعتبره من المطارات الصغيرة، فاتأكد من وجود رحلات في موعد سفرك.',
'On the north coast, about 160 km west of Alexandria. It has one terminal that handles 600 passengers per hour. The name is international, and the 2018 master plan counted it among the small airports, so check for flights on your travel dates.',[W+'El_Alamein_International_Airport',PL],['مطار العلمين','el alamein airport','alamein airport','DBB','مطار الضبعه','مطار الضبعة','el dabaa airport'],'الاسم الإنجليزي بيقول El Alamein والكود DBB جاي من منطقة الضبعة.|The code DBB comes from the El Dabaa area.'],
['muh','مطار مرسى مطروح الدولي','Marsa Matruh International Airport','مرسى مطروح','Marsa Matrouh','MUH','HEMM','j',
'اسمه دولي بس حركته صغيرة (99,515 مسافر سنة 2011). مخطط المطارات 2018 قال إنه الوحيد من المطارات الصغيرة اللي عليه حركة دولية منتظمة نسبيًا.',
'International by name but small (99,515 passengers in 2011). The 2018 airports master plan said it was the only small airport with fairly regular international traffic.',[W+'Marsa_Matruh_International_Airport',PL],['مطار مطروح','مطار مرسي مطروح','مطار مرسى مطروح','marsa matrouh airport','matruh airport','MUH'],''],
['hmb','مطار سوهاج الدولي','Sohag International Airport','سوهاج','Sohag','HMB','','j',
'اتفتح رسميًا في 25 مايو 2010، وتصميمه على شكل معبد فرعوني. بيخدم أساسًا رحلات محلية ورحلات بين صعيد مصر ودول الخليج (الكويت والسعودية والإمارات). بعيد حوالي 24 كم جنوب سوهاج.',
'Officially opened on 25 May 2010 and designed to look like an ancient Egyptian temple. It mainly serves domestic flights and flights between Upper Egypt and the Gulf (Kuwait, Saudi Arabia, the UAE). It is about 24 km south of Sohag.',[W+'Sohag_International_Airport'],['مطار سوهاج','sohag airport','HMB'],'كود ICAO مكتوب بشكلين في مصادر ويكيبيديا، فسيبته فاضي.|Wikipedia pages give two different ICAO codes, so I left it blank.'],
['atz','مطار أسيوط','Assiut Airport','أسيوط','Assiut','ATZ','HEAT','u',
'افتتح سنة 1974. مخطط المطارات 2018 صنفه من المطارات المتوسطة وعليه حركة تجارية. ما لقيتش مصدر حديث يأكد الرحلات الحالية.',
'Opened in 1974. The 2018 airports master plan put it among the medium airports with commercial traffic. I did not find a recent source confirming current flights.',[W+'Assiut_Airport',PL],['مطار اسيوط','مطار أسيوط','assiut airport','asyut airport','ATZ'],''],
['tcp','مطار طابا الدولي','Taba International Airport','طابا','Taba','TCP','HETB','l',
'بوابة واحدة بس، وأغلب رحلاته شارتر. بعيد حوالي 13 كم من طابا، قريب من إيلات. حسب ويكيبيديا سنة 2023 كان عليه رحلات شارتر من كاتوفيتسه وبراغ وبرنو وبراتيسلافا.',
'Only one gate and mainly charter flights. It is about 13 km from Taba, next to Eilat. According to Wikipedia, in 2023 it had charters from Katowice, Prague, Brno and Bratislava.',[W+'Taba_International_Airport'],['مطار طابا','taba airport','TCP'],''],
['psd','مطار بورسعيد','Port Said Airport','بورسعيد','Port Said','PSD','HEPS','u',
'بيخدم بورسعيد عند شمال قناة السويس. اتطور وافتتح جزئيًا في فبراير 2011، وخدم 36,962 مسافر سنة 2011. مخطط 2018 صنفه من المطارات الصغيرة.',
'Serves Port Said at the north end of the Suez Canal. It was modernised and partly inaugurated in February 2011, and served 36,962 passengers in 2011. The 2018 master plan put it among the small airports.',[W+'Port_Said_Airport',PL],['مطار بورسعيد','port said airport','PSD'],''],
['aac','مطار العريش الدولي','El Arish International Airport','العريش','El Arish','AAC','HEAR','l',
'اسمه دولي. اتستخدم أساسًا لمسافرين فلسطينيين من غزة رايحين السعودية للحج والعمرة. مخطط 2018 قال إنه مقفول تجاريًا لأسباب أمنية. خدم 5,991 مسافر سنة 2011.',
'International by name. It was mainly used by Palestinian travellers from Gaza heading to Saudi Arabia for Hajj and Umrah. The 2018 master plan said it was closed to commercial flights, generally for security reasons. It served 5,991 passengers in 2011.',[W+'El_Arish_International_Airport',PL],['مطار العريش','el arish airport','arish airport','AAC'],''],
['skv','مطار سانت كاترين الدولي','St. Catherine International Airport','سانت كاترين','St. Catherine','SKV','HESC','l',
'مفيش رحلات مجدولة منه حسب ويكيبيديا. خدم 247 مسافر بس سنة 2011. على ارتفاع حوالي 1,331 متر.',
'Wikipedia says there are no scheduled services. It served only 247 passengers in 2011. It sits at an elevation of about 1,331 m.',[W+'St._Catherine_International_Airport'],['مطار سانت كاترين','st catherine airport','saint catherine airport','SKV'],''],
['gsq','مطار شرق العوينات','Sharq El Owainat Airport','شرق العوينات','Sharq El Owainat','GSQ','HEOW','l',
'مطار صغير في الصحرا الغربية بيخدم محافظة الوادي الجديد. اتبنى في 2003 عشان احتياجات المستثمرين وتصدير المحاصيل. خدم 6,559 مسافر سنة 2011. اتبنت فيه منشآت عسكرية بين 2018 و2024.',
'A small airport in the Western Desert serving the New Valley Governorate. It was built in 2003 for investors and crop exports. It served 6,559 passengers in 2011. Military facilities were built there between 2018 and 2024.',[W+'Sharq_El_Owainat_Airport'],['مطار شرق العوينات','sharq el owainat airport','east oweinat airport','GSQ'],''],
['uvl','مطار الخارجة','El Kharga Airport','الخارجة','El Kharga','UVL','HEKG','u',
'بيخدم الخارجة في الوادي الجديد. مخطط 2018 قال إنه مقفول تجاريًا، وويكي فوياج بتذكر رحلات من القاهرة. المصدرين مختلفين فاتأكد قبل ما تخطط.',
'Serves El Kharga in the New Valley. The 2018 master plan said it was closed to commercial flights, while Wikivoyage mentions flights from Cairo. The sources disagree, so check before you plan.',[W+'El_Kharga_Airport',PL,WV],['مطار الخارجه','مطار الخارجة','kharga airport','UVL','مطار الوادي الجديد'],''],
['dak','مطار الداخلة','Dakhla Oasis Airport','الداخلة','Dakhla Oasis','DAK','HEDK','u',
'بيخدم واحة الداخلة في الصحرا الغربية. مخطط 2018 قال إنه مقفول تجاريًا. ما لقيتش مصدر حديث عن رحلات حالية.',
'Serves Dakhla Oasis in the Western Desert. The 2018 master plan said it was closed to commercial flights. I did not find a recent source about current flights.',[W+'Dakhla_Oasis_Airport',PL],['مطار الداخله','مطار الداخلة','dakhla airport','dakhla oasis airport','DAK'],''],
['elt','مطار الطور','El Tor Airport','الطور','El Tor','ELT','HETR','u',
'بيخدم مدينة الطور على خليج السويس في سيناء. مخطط 2018 قال إنه مقفول تجاريًا. ما لقيتش مصدر حديث عن رحلات.',
'Serves El Tor on the Gulf of Suez in Sinai. The 2018 master plan said it was closed to commercial flights. I did not find a recent source about flights.',[W+'El_Tor_Airport'+'',PL],['مطار الطور','tur sinai airport','el tor airport','ELT','مطار طور سيناء'],''],
['cce','مطار العاصمة الدولي','Capital International Airport','العاصمة الإدارية','New Administrative Capital','CCE','HECP','u',
'بيخدم العاصمة الإدارية الجديدة، حوالي 45 كم شرق القاهرة. افتتح تجريبيًا في 9 يوليو 2019 والتشغيل التجاري بدأ سنة 2020. تشغله الشركة المصرية للمطارات وتملكه القوات المسلحة، وطاقته الحالية 300 مسافر في الساعة.',
'Serves the New Administrative Capital, about 45 km east of Cairo. It opened for a trial on 9 July 2019 and commercial operations began in 2020. It is operated by the Egyptian Airports Company and owned by the Egyptian Armed Forces, with a current capacity of 300 passengers per hour.',[W+'Capital_International_Airport_(Egypt)'],['مطار العاصمه','مطار العاصمة الادارية','مطار العاصمة','capital international airport','new capital airport','CCE'],''],
['rdl','مطار بردويل الدولي','Bardawil International Airport','الحسنة','El Hassana','RDL','','u',
'مطار مدني جديد في وسط سيناء، اتحول جزء منه من قاعدة جوية قديمة بقرار سنة 2015 على إنه يفتح 2019. ما قدرتش أتأكد من حالة التشغيل الحالية.',
'A new civil airport in central Sinai, part of an old air base converted to civilian use under a 2015 decision, planned to open in 2019. I could not confirm its current operating status.',[W+'Bardawil_International_Airport'],['مطار بردويل','مطار الحسنه','bardawil airport','RDL'],''],
['heg','مطار الجونة','El Gouna Airport','الجونة','El Gouna','','HEGO','u',
'بيخدم منتجع الجونة على البحر الأحمر. مدرجه حوالي 1,605 متر. ما لقيتش تفاصيل رحلات تجارية مؤكدة.',
'Serves the Red Sea resort town of El Gouna. Its runway is about 1,605 m. I did not find confirmed details of commercial flights.',[W+'El_Gouna_Airport'],['مطار الجونه','مطار الجونة','el gouna airport','gouna airport'],''],
['aue','مطار أبو رديس','Abu Rudeis Airport','أبو رديس','Abu Rudeis','AUE','','u',
'بيخدم أبو رديس على خليج السويس في سيناء. مدرجه حوالي 2,000 متر. ما لقيتش معلومات عن رحلات.',
'Serves Abu Rudeis on the Gulf of Suez in Sinai. Its runway is about 2,000 m. I did not find information about flights.',[W+'Abu_Rudeis_Airport'],['مطار ابو رديس','مطار أبو رديس','abu rudeis airport','AUE'],''],
['rsk','مطار رأس شقير الجديد','Ras Shokeir New Airport','رأس شقير','Ras Shokeir','','','u',
'مطار على ساحل خليج السويس، 9 كم شمال غرب رأس شقير، ومدرجه حوالي 2,140 متر. ما لقيتش معلومات عن رحلات.',
'An airport on the Gulf of Suez coast, 9 km northwest of Ras Shokeir, with a runway of about 2,140 m. I did not find information about flights.',[W+'Ras_Shokeir_New_Airport'],['مطار راس شقير','مطار رأس شقير','ras shokeir airport','ras gharib airport','مطار راس غارب','مطار رأس غارب'],'مطار رأس غارب مش موجود في قايمة ويكيبيديا اللي رجعتلها، ده أقرب مطار على نفس الساحل.|Ras Ghareb airport is not in the Wikipedia list I used. This is the nearest airport on the same coast.'],
['hoc','مطار 6 أكتوبر','6th October City Airport','6 أكتوبر','6th of October','','HEOC','l',
'مخطط المطارات 2018 قال إنه بيستخدم كمرفق لتدريب الطيران، مش مطار تجاري.',
'The 2018 master plan said it is used as an aviation training facility, not a commercial airport.',[W+'List_of_airports_in_Egypt',PL],['مطار 6 اكتوبر','مطار ٦ اكتوبر','مطار ستة اكتوبر','6th october airport','6 october city airport'],'']
];
var TL={i:['🌍 دولي، رحلات منتظمة','🌍 International, regular flights','i'],j:['🌍 دولي بالاسم، حركة صغيرة','🌍 International by name, small traffic','i'],d:['🛫 محلي غالبًا','🛫 Mostly domestic','d'],l:['⚠️ شارتر أو بدون رحلات منتظمة','⚠️ Charter or no regular flights','x'],u:['❔ الحالة مش مؤكدة','❔ Status not confirmed','x']};
var FIL=[['all','الكل','All'],['i','دولي','International'],['d','محلي','Domestic'],['x','محدود أو مش مؤكد','Limited or unconfirmed']];
var INTRO={ar:'كل مطارات مصر المدنية اللي لقيتها في قايمة ويكيبيديا للمطارات يا صاحبي، ومعاها الكود والمدينة وحالة المطار. كلمة «دولي» في الاسم مش بتضمن رحلات دولية منتظمة، فأنا مفرّق بين اللي عليه رحلات منتظمة واللي حركته صغيرة أو مقفول. المطارات العسكرية مش موجودة هنا. وحالة التشغيل بتتغير، فاتأكد من شركة الطيران قبل السفر.',en:'These are the civil airports of Egypt I found in the Wikipedia list of airports, with the code, city and status of each one, my friend. "International" in the name does not guarantee regular international flights, so I separate airports with regular flights from ones with small traffic or no service. Military airports are not listed. Operating status changes, so check with the airline before you travel.'};
var NOTE2={ar:'ويكي فوياج بتقول إن القاهرة فيها رحلات مباشرة لكل مدينة كبيرة تقريبًا ما عدا الإسكندرية، ومنها الأقصر وأسوان وأبو سمبل والغردقة وشرم الشيخ ومرسى مطروح ومرسى علم والخارجة. ورحلات مباشرة كمان بين الإسكندرية وأسوان والأقصر والغردقة وشرم الشيخ.',en:'Wikivoyage says Cairo has direct flights to almost every major city except Alexandria, including Luxor, Aswan, Abu Simbel, Hurghada, Sharm El Sheikh, Marsa Matruh, Marsa Alam and Kharga. There are also direct flights between Alexandria and Aswan, Luxor, Hurghada and Sharm El Sheikh.'};
function pick(a,i){return a[i]}
window.APD=D;
/* Q&A mirror */
function ansOf(d,l){var ar=l==='ar',t=ar?TL[d[7]][0]:TL[d[7]][1];var s=ar?'بص يا صاحبي،\n':'Here is the deal:\n';
 s+='• '+(ar?d[1]:d[2])+' ('+(ar?d[3]:d[4])+')\n';
 s+='• '+(ar?'الكود: ':'Code: ')+(d[5]||(ar?'مفيش كود IATA':'no IATA code'))+(d[6]?' / ICAO '+d[6]:'')+'\n';
 s+='• '+t+'\n• '+(ar?d[8]:d[9]);
 if(d[12]){var x=d[12].split('|');s+='\n• '+(ar?'ملحوظة: '+x[0]:'Note: '+x[1])}
 return s}
if(window.QAadd){var HAVE={cai:1,aly:1,hrg:1,ssh:1,lxr:1,spx:1};var qa=D.filter(function(d){return !HAVE[d[0]]}).map(function(d){return {id:'ap-'+d[0],kind:'card',card:1,hq:{ar:d[1],en:d[2]},a:{ar:ansOf(d,'ar'),en:ansOf(d,'en')},k:d[11].concat([d[1],d[2],'مطار '+d[3],d[4]+' airport']),src:{label:'Wikipedia: '+d[2],href:d[10][0]}}});
 var ov=D.filter(function(d){return d[7]==='i'}).map(function(d){return d[0]});
 qa.push({id:'ap-overview',kind:'card',card:1,hq:{ar:'مطارات مصر',en:'Airports in Egypt'},a:{ar:'بص يا صاحبي،\n• المطارات اللي عليها رحلات دولية منتظمة: القاهرة (CAI)، الإسكندرية (ALY)، الغردقة (HRG)، شرم الشيخ (SSH)، الأقصر (LXR)، مرسى علم (RMF).\n• مطارات اسمها دولي بس حركتها صغيرة: العلمين (DBB)، مرسى مطروح (MUH)، سوهاج (HMB).\n• محلي غالبًا: أسوان (ASW)، أبو سمبل (ABS).\n• شارتر أو محدود: طابا (TCP)، العريش (AAC)، سانت كاترين (SKV)، شرق العوينات (GSQ).\n• وفيه مطارات تانية حالتها مش مؤكدة زي سفنكس والعاصمة وأسيوط وبورسعيد والخارجة والداخلة. افتح خانة ✈️ المطارات في القايمة تشوفهم كلهم. وتأكد من شركة الطيران قبل السفر.',en:'Here is the deal:\n• Airports with regular international flights: Cairo (CAI), Alexandria (ALY), Hurghada (HRG), Sharm El Sheikh (SSH), Luxor (LXR), Marsa Alam (RMF).\n• International by name but small traffic: El Alamein (DBB), Marsa Matruh (MUH), Sohag (HMB).\n• Mostly domestic: Aswan (ASW), Abu Simbel (ABS).\n• Charter or limited: Taba (TCP), El Arish (AAC), St. Catherine (SKV), Sharq El Owainat (GSQ).\n• Other airports have an unconfirmed status, such as Sphinx, the New Capital, Assiut, Port Said, Kharga and Dakhla. Open the ✈️ Airports section in the menu to see them all. Check with the airline before you travel.'},
 k:['مطارات مصر','المطارات في مصر','كل المطارات','مطارات','قايمة المطارات','airports in egypt','egypt airports','list of airports','all airports','airports','which airports','اكبر مطار','اهم مطارات مصر','مطارات دوليه في مصر','international airports in egypt'],src:{label:'Wikipedia: List of airports in Egypt',href:LIST}});
 QAadd(qa)}
/* panel */
var css=document.createElement('style');
css.textContent='#apb{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#1d4e89;color:#fff;font:inherit;cursor:pointer}#ap{position:fixed;inset:0;z-index:40;background:#fffaf0;display:flex;flex-direction:column}#ap[hidden]{display:none}#aptop{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#1d4e89;color:#fff;font-size:18px}#apx{min-width:44px;min-height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}#apbody{flex:1;overflow:auto;padding:14px;max-width:820px;width:100%;margin:0 auto}#apq{width:100%;min-height:44px;padding:0 14px;border:1px solid #c9962b;border-radius:22px;font:inherit;background:#fff;box-sizing:border-box}#apf{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}#apf button{min-height:38px;padding:0 12px;border:1px solid #e6d3a3;border-radius:19px;background:#fff;color:#14213d;font:inherit;font-size:14px;cursor:pointer}#apf button.on{background:#1d4e89;color:#fff;border-color:#1d4e89}.apc{background:#fff;border:1px solid #e6d3a3;border-radius:14px;padding:12px 14px;margin:0 0 10px}.apc h3{margin:0 0 4px;font-size:17px}.apm{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px;font-size:13px}.apm span{background:#eef2ff;color:#34406b;border-radius:10px;padding:2px 8px}.apc p{margin:0 0 8px;line-height:1.6}.apc .aps{font-size:12px;color:#555}.apc .apn{font-size:13px;background:#fff6dd;border-radius:8px;padding:6px 8px;margin:0 0 8px}';
document.head.appendChild(css);
var pn=document.createElement('div');pn.id='ap';pn.hidden=true;pn.setAttribute('role','dialog');
pn.innerHTML='<div id="aptop"><strong id="apt"></strong><button id="apx" type="button" aria-label="close">✕</button></div><div id="apbody"></div>';
document.body.appendChild(pn);if(typeof mo!=='undefined')mo.observe(pn,{attributes:true,attributeFilter:['hidden']});
var bt=document.createElement('button');bt.id='apb';bt.type='button';
var anchor=document.getElementById('tpb')||document.getElementById('atb');anchor.parentNode.insertBefore(bt,anchor.nextSibling);
var flt='all',qv='';
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function nrm(s){return typeof norm==='function'?norm(String(s)):String(s).toLowerCase()}
function build(keep){var ar=L==='ar',b=document.getElementById('apbody');b.innerHTML='';
 document.getElementById('apt').textContent='✈️ '+(ar?'مطارات مصر':'Airports of Egypt');
 b.appendChild(mk('p','fnote',ar?INTRO.ar:INTRO.en));b.appendChild(mk('p','fnote',ar?NOTE2.ar:NOTE2.en));
 var q=mk('input');q.id='apq';q.type='search';q.value=qv;q.placeholder=ar?'دور على مطار، مدينة أو كود':'Search by airport, city or code';b.appendChild(q);
 var f=mk('div');f.id='apf';FIL.forEach(function(x){var bn=mk('button',flt===x[0]?'on':'',ar?x[1]:x[2]);bn.type='button';bn.onclick=function(){flt=x[0];build()};f.appendChild(bn)});b.appendChild(f);
 var list=mk('div');b.appendChild(list);
 function draw(){list.innerHTML='';var n=nrm(qv),c=0;D.forEach(function(d){var t=TL[d[7]];if(flt!=='all'&&t[2]!==flt)return;
  var hay=nrm([d[1],d[2],d[3],d[4],d[5],d[6]].join(' '));if(n&&hay.indexOf(n)<0)return;c++;
  var cd=mk('div','apc');cd.appendChild(mk('h3',null,ar?d[1]:d[2]));
  var m=mk('div','apm');m.appendChild(mk('span',null,'📍 '+(ar?d[3]:d[4])));if(d[5])m.appendChild(mk('span',null,'IATA '+d[5]));if(d[6])m.appendChild(mk('span',null,'ICAO '+d[6]));m.appendChild(mk('span',null,ar?t[0]:t[1]));cd.appendChild(m);
  cd.appendChild(mk('p',null,ar?d[8]:d[9]));
  if(d[12]){var x=d[12].split('|');cd.appendChild(mk('div','apn','ℹ️ '+(ar?x[0]:x[1])))}
  var s=mk('div','aps');s.appendChild(document.createTextNode(ar?'المصادر: ':'Sources: '));
  d[10].forEach(function(u,i){if(i)s.appendChild(document.createTextNode(' | '));var a=mk('a',null,new URL(u).hostname.replace(/^www\./,''));a.href=u;a.target='_blank';a.rel='noopener';s.appendChild(a)});
  cd.appendChild(s);list.appendChild(cd)});
  if(!c)list.appendChild(mk('p','fnote',ar?'مفيش مطار بالاسم ده.':'No airport matches that.'))}
 q.oninput=function(){qv=q.value;draw()};draw();
 if(keep){q.focus()}}
bt.onclick=function(){document.body.classList.remove('drawer');flt='all';qv='';build();pn.hidden=false;document.getElementById('apbody').scrollTop=0};
document.getElementById('apx').onclick=function(){pn.hidden=true};
function lab(){bt.textContent='✈️ '+(L==='ar'?'مطارات مصر':'Airports of Egypt')}
lab();
var _rap=render;render=function(){_rap.apply(this,arguments);lab();if(!pn.hidden)build()};
})();

/* QZ4: Egyptian history quiz bank as three tier pools, easiest to hardest. easy (levels 1-30), medium (levels 30-70), hard (levels 70-100). The game draws 5 random questions per level from the level's pool. Row shape matches QZB plus a global difficulty score: [difficulty, q_ar, q_en, correct|correct, wrong, wrong, wrong, score] where score runs 1 (easiest of all 300) to 300 (hardest), correct answer first. Scores never overlap between pools: easy 1-90, medium 91-210, hard 211-300. Egyptian history only, facts from Wikipedia pages opened for this build. */
window.QZ4={
"easy": [
[
"e",
"مقياس النيل موجود فين؟",
"Where is the Nilometer?",
"طرف جزيرة الروضة|The southern tip of Roda Island",
"جزيرة الفنتين|Elephantine Island",
"كورنيش أسوان|Aswan corniche",
"شط الجيزة|Giza shore",
1
],
[
"e",
"قناة السويس طولها كام كيلو؟",
"How long is the Suez Canal?",
"193.3 كيلو|193.3 km",
"150 كيلو|150 km",
"250 كيلو|250 km",
"100 كيلو|100 km",
2
],
[
"e",
"قلعة صلاح الدين اتبنت في الفترة من كام لكام؟",
"When was Saladin's Citadel built?",
"1176 لـ1183|1176 to 1183",
"1250 لـ1260|1250 to 1260",
"1517 لـ1520|1517 to 1520",
"1805 لـ1811|1805 to 1811",
3
],
[
"e",
"النيل بيصب في أي بحر؟",
"Which sea does the Nile flow into?",
"البحر المتوسط|The Mediterranean",
"البحر الأحمر|The Red Sea",
"البحر الأسود|The Black Sea",
"بحر العرب|The Arabian Sea",
4
],
[
"e",
"الجامع الأزهر في أي ميدان؟",
"Al-Azhar Mosque faces which square?",
"ميدان الحسين|Hussein Square",
"ميدان التحرير|Tahrir Square",
"ميدان رمسيس|Ramses Square",
"ميدان صلاح الدين|Saladin Square",
5
],
[
"e",
"جسم أبو الهول إيه؟",
"What body does the Great Sphinx have?",
"جسم أسد ورأس إنسان|A lion body with a human head",
"جسم نسر ورأس أسد|An eagle body with a lion head",
"جسم ثور ورأس إنسان|A bull body with a human head",
"جسم تمساح ورأس صقر|A crocodile body with a falcon head",
6
],
[
"e",
"مين القائد المقدوني اللي أسس الإسكندرية؟",
"Which Macedonian leader founded Alexandria?",
"الإسكندر الأكبر|Alexander the Great",
"بطليموس الأول|Ptolemy I",
"أنطيوخوس|Antiochus",
"يوليوس قيصر|Julius Caesar",
7
],
[
"e",
"بعثة حتشبسوت التجارية راحت فين؟",
"Where did Hatshepsut's trade expedition go?",
"بونت|Punt",
"فينيقيا|Phoenicia",
"كريت|Crete",
"بلاد النوبة|Nubia",
8
],
[
"e",
"إيه كان طول قناة السويس وقت افتتاحها؟",
"How long was the Suez Canal when it opened?",
"164 كم|164 km",
"193 كم|193 km",
"120 كم|120 km",
"210 كم|210 km",
9
],
[
"e",
"مين الملكة اللي بنت مسلّتي الكرنك؟",
"Which queen erected the obelisks at Karnak?",
"حتشبسوت|Hatshepsut",
"نفرتيتي|Nefertiti",
"تي|Tiye",
"نفرتاري|Nefertari",
10
],
[
"e",
"إيه المكتبة القديمة المشهورة اللي كانت في الإسكندرية؟",
"Which famous ancient library was in Alexandria?",
"مكتبة الإسكندرية القديمة|The Library of Alexandria",
"مكتبة طيبة|The Library of Thebes",
"مكتبة منف|The Library of Memphis",
"مكتبة أون|The Library of Heliopolis",
11
],
[
"e",
"معاهدة السلام اللي وقعها رمسيس التاني كانت مع مين؟",
"Who did Ramesses II sign his peace treaty with?",
"الحيثيين|The Hittites",
"الآشوريين|The Assyrians",
"الليبيين|The Libyans",
"النوبيين|The Nubians",
12
],
[
"e",
"مقبرة توت عنخ آمون كانت اتفتحت قبل كده في العصور القديمة، صح ولا غلط؟",
"Had Tutankhamun's tomb been entered in antiquity?",
"صح، اتفتحت قبل كده|Yes, it had been entered",
"لأ، كانت مقفولة تماماً|No, it was sealed intact",
"لأ، كانت مخفية|No, it was hidden",
"مش معروف|Unknown",
13
],
[
"e",
"إيه ارتفاع منارة الإسكندرية القديمة؟",
"How tall was the ancient lighthouse of Alexandria?",
"بين 103 و118 متر|Between 103 and 118 m",
"حوالي 60 متر|About 60 m",
"حوالي 150 متر|About 150 m",
"حوالي 80 متر|About 80 m",
14
],
[
"e",
"إيه أشهر منارة في العالم القديم وكانت في الإسكندرية؟",
"Which famous ancient lighthouse stood in Alexandria?",
"فاروس|The Pharos",
"ألكتروبوليس|The Heptastadion",
"عمود بومبي|Pompey's Pillar",
"قلعة قايتباي|Qaitbay Citadel",
15
],
[
"e",
"إيه المعركة اللي خاضها رمسيس التاني ضد الحيثيين؟",
"Which battle did Ramesses II fight against the Hittites?",
"معركة قادش|The Battle of Kadesh",
"معركة مجدو|The Battle of Megiddo",
"معركة نهر العاصي|The Battle of the Orontes",
"معركة صيدا|The Battle of Sidon",
16
],
[
"e",
"إيه الكنيسة اللي فيها كرسي بابا الإسكندرية في القاهرة؟",
"Which church holds the seat of the Coptic pope in Cairo?",
"الكاتدرائية المرقسية بالعباسية|St Mark's Cathedral in Abbassia",
"الكنيسة المعلقة|The Hanging Church",
"كنيسة أبو سرجة|Abu Serga",
"كنيسة مار جرجس|St George's",
17
],
[
"e",
"إيه الورق اللي كان المصريين بيكتبوا عليه من نبات النيل؟",
"What writing material did Egyptians make from a Nile plant?",
"البردية|Papyrus",
"الرق|Parchment",
"الطين|Clay tablets",
"القطن|Cotton paper",
18
],
[
"e",
"مين القديس اللي بيرتبط بتأسيس كنيسة الإسكندرية؟",
"Which saint is linked to founding the church of Alexandria?",
"مار مرقس|Saint Mark",
"مار جرجس|Saint George",
"الأنبا أنطونيوس|Saint Anthony",
"الأنبا أثناسيوس|Saint Athanasius",
19
],
[
"e",
"إيه أكبر مجمع معابد في مصر ومكانه في الأقصر؟",
"What is the largest temple complex in Egypt, located at Luxor?",
"الكرنك|Karnak",
"أدفو|Edfu",
"دندرة|Dendera",
"فيلة|Philae",
20
],
[
"e",
"إيه العمل الضخم اللي خرج من علماء حملة نابليون؟",
"What major work did the scholars of Napoleon's expedition produce?",
"وصف مصر|The Description de l'Égypte",
"تاريخ مصر الحديث|A modern history of Egypt",
"أطلس النيل|An atlas of the Nile",
"موسوعة الأهرامات|An encyclopaedia of the pyramids",
21
],
[
"e",
"إيه رقم مقبرة توت عنخ آمون في وادي الملوك؟",
"What is the tomb number of Tutankhamun in the Valley of the Kings?",
"KV62|KV62",
"KV35|KV35",
"KV5|KV5",
"KV17|KV17",
22
],
[
"e",
"مين اللي مسك الحكم بعد السادات؟",
"Who took power after Sadat?",
"حسني مبارك|Hosni Mubarak",
"صوفي أبو طالب|Sufi Abu Taleb",
"عدلي منصور|Adly Mansour",
"محمد حسين طنطاوي|Hussein Tantawi",
23
],
[
"e",
"مين اللي قاد مشروع قناة السويس الفرنسي؟",
"Who led the French Suez Canal project?",
"فرديناند دي لسبس|Ferdinand de Lesseps",
"نابليون التالت|Napoleon III",
"فرانسوا كوانيه|Francois Coignet",
"أوجينيو ماريتي|Eugene Mariette",
24
],
[
"e",
"إيه الدولة اللي أسسها صلاح الدين في مصر؟",
"Which dynasty did Saladin found in Egypt?",
"الأيوبيين|The Ayyubids",
"الفاطميين|The Fatimids",
"المماليك|The Mamluks",
"الطولونيين|The Tulunids",
25
],
[
"e",
"إيه اسم القاعة الكبيرة بأعمدة الكرنك؟",
"What is the great columned hall at Karnak called?",
"صالة الأعمدة الكبرى|The Great Hypostyle Hall",
"قاعة الاحتفالات|The Festival Hall",
"قاعة الآلهة|The Hall of Gods",
"بهو آمون|The Amun Court",
26
],
[
"e",
"إيه اسم العاصمة القديمة لمصر في عصر الدولة الحديثة قريب من الأقصر؟",
"What was the ancient capital of the New Kingdom near Luxor?",
"طيبة|Thebes",
"منف|Memphis",
"أون|Heliopolis",
"بوتو|Buto",
27
],
[
"e",
"مين مهندس معبد حتشبسوت في الدير البحري؟",
"Who was the architect of Hatshepsut's temple at Deir el-Bahari?",
"سنموت|Senenmut",
"إمحوتب|Imhotep",
"أمنحتب بن حابو|Amenhotep son of Hapu",
"خعمواس|Khaemweset",
28
],
[
"e",
"القاهرة اتأسست على إيد مين؟",
"Who founded Cairo?",
"الفاطميين|The Fatimids",
"الأيوبيين|The Ayyubids",
"المماليك|The Mamluks",
"العثمانيين|The Ottomans",
29
],
[
"e",
"الدير المحرق موجود في أي مدينة؟",
"Where is Deir el-Muharraq?",
"القوصية في أسيوط|El-Qusiya in Asyut",
"نقادة في قنا|Naqada in Qena",
"ملوي في المنيا|Mallawi in Minya",
"إسنا في الأقصر|Esna in Luxor",
30
],
[
"e",
"أهرامات الجيزة لمين؟",
"Whose pyramids are at Giza?",
"خوفو وخفرع ومنقرع|Khufu, Khafre and Menkaure",
"سنفرو وأمنمحات|Sneferu and Amenemhat",
"زوسر وإمحوتب|Djoser and Imhotep",
"تحتمس ورعمسيس|Thutmose and Ramesses",
31
],
[
"e",
"هرم هوارة لمين؟",
"Whose pyramid is at Hawara?",
"أمنمحات التالت|Amenemhat III",
"خوفو|Khufu",
"سنفرو|Sneferu",
"نختنبو|Nectanebo",
32
],
[
"e",
"ثالوث طيبة كان مين؟",
"Who made up the Theban triad?",
"آمون رع وموت وخونسو|Amun-Ra, Mut and Khonsu",
"أوزوريس وإيزيس وحورس|Osiris, Isis and Horus",
"بتاح وسخمت ونفرتوم|Ptah, Sekhmet and Nefertem",
"رع وحتحور وباستت|Ra, Hathor and Bastet",
33
],
[
"e",
"مقابر بني حسن عددها كام؟",
"How many tombs are at Beni Hasan?",
"39|39",
"12|12",
"60|60",
"25|25",
34
],
[
"e",
"الكشري اتوصف إنه إيه في مصر؟",
"How is koshary described in Egypt?",
"الطبق القومي|The national dish",
"طبق صعيدي|An Upper Egyptian dish",
"طبق ساحلي|A coastal dish",
"حلوى|A dessert",
35
],
[
"e",
"خان الخليلي اتسمى على اسم مين؟",
"Who is Khan el-Khalili named after?",
"جهاركس الخليلي|Jaharkas al-Khalili",
"الخليفة المعز|Caliph al-Muizz",
"صلاح الدين|Saladin",
"قايتباي|Qaitbay",
36
],
[
"e",
"شارع المعز اتسمى على اسم مين؟",
"Who is Al-Muizz Street named after?",
"الخليفة المعز لدين الله|Caliph al-Muizz li-Din Allah",
"السلطان المعز|Sultan al-Muizz",
"الأمير معز الدين|Emir Muizz al-Din",
"الوزير المعز|Vizier al-Muizz",
37
],
[
"e",
"الأزهر اتأسس سنة كام؟",
"In which year was Al-Azhar founded?",
"970|970",
"969|969",
"975|975",
"990|990",
38
],
[
"e",
"بحيرة قارون في أي محافظة؟",
"Lake Qarun is in which governorate?",
"الفيوم|Fayoum",
"البحيرة|Beheira",
"كفر الشيخ|Kafr El Sheikh",
"الإسماعيلية|Ismailia",
39
],
[
"e",
"مين العالم اللي فك رموز الهيروغليفية؟",
"Who deciphered Egyptian hieroglyphs?",
"شامبليون|Champollion",
"هوارد كارتر|Howard Carter",
"بيتري|Petrie",
"مارييت|Mariette",
40
],
[
"e",
"مين القائد الفاطمي اللي بنى القاهرة؟",
"Which Fatimid commander built Cairo?",
"جوهر الصقلي|Jawhar al-Siqilli",
"صلاح الدين|Saladin",
"قايتباي|Qaitbay",
"بيبرس|Baibars",
41
],
[
"e",
"السادات زار إسرائيل سنة كام؟",
"In what year did Sadat visit Israel?",
"1977|1977",
"1979|1979",
"1973|1973",
"1981|1981",
42
],
[
"e",
"جبانة سيوة القديمة اسمها إيه؟",
"What is Siwa's old necropolis called?",
"جبل الموتى|Gebel el-Mawta",
"وادي الملوك|Valley of the Kings",
"جبانة البجوات|El Bagawat",
"تل العمارنة|Amarna",
43
],
[
"e",
"فنار بورسعيد ارتفاعه كام متر؟",
"How tall is the Port Said lighthouse?",
"56 متر|56 m",
"40 متر|40 m",
"70 متر|70 m",
"100 متر|100 m",
44
],
[
"e",
"عمود السواري موجود في أي حي؟",
"In which district is Pompey's Pillar?",
"كرموز|Karmouz",
"المنتزه|Montaza",
"زيزينيا|Zizinia",
"الشاطبي|Shatby",
45
],
[
"e",
"شارع المعز لدين الله بيرجع للعصر إيه؟",
"Al-Muizz Street dates from which era?",
"العصر الفاطمي|The Fatimid era",
"العصر الروماني|The Roman era",
"عصر محمد علي|Muhammad Ali's era",
"العصر البطلمي|The Ptolemaic era",
46
],
[
"e",
"خان الخليلي موجود في أي حي؟",
"Khan el-Khalili is in which district?",
"الحسين|El-Hussein",
"الزمالك|Zamalek",
"المعادي|Maadi",
"شبرا|Shubra",
47
],
[
"e",
"قناة السويس اتفتحت سنة كام؟",
"In what year did the Suez Canal open?",
"1869|1869",
"1859|1859",
"1882|1882",
"1956|1956",
48
],
[
"e",
"تأميم قناة السويس كان في أي تاريخ؟",
"When was the Suez Canal nationalised?",
"26 يوليو 1956|26 July 1956",
"23 يوليو 1952|23 July 1952",
"13 يونيو 1956|13 June 1956",
"5 يونيو 1967|5 June 1967",
49
],
[
"e",
"الهرم المنحني في دهشور اتبنى لمين؟",
"Who built the Bent Pyramid at Dahshur?",
"سنفرو|Sneferu",
"خوفو|Khufu",
"منقرع|Menkaure",
"توت عنخ آمون|Tutankhamun",
50
],
[
"e",
"إيه البحيرة اللي اتكونت ورا السد العالي؟",
"Which lake formed behind the High Dam?",
"بحيرة ناصر|Lake Nasser",
"بحيرة قارون|Lake Qarun",
"بحيرة المنزلة|Lake Manzala",
"بحيرة البرلس|Lake Burullus",
51
],
[
"e",
"الكنيسة المعلقة اتسمت كده ليه؟",
"Why is the Hanging Church called that?",
"مبنية فوق برجين من حصن بابليون|It sits on two towers of the Babylon fortress",
"فيها سقف معلق|It has a suspended roof",
"على تلة عالية|It stands on a high hill",
"بلا أعمدة|It has no columns",
52
],
[
"e",
"إيه تاريخ بداية حفر قناة السويس؟",
"When did work on the Suez Canal begin?",
"25 أبريل 1859|25 April 1859",
"1 يناير 1856|1 January 1856",
"10 مارس 1863|10 March 1863",
"15 مايو 1869|15 May 1869",
53
],
[
"e",
"مسجد ابن طولون موجود في أي حي؟",
"Ibn Tulun Mosque is in which district?",
"السيدة زينب|Sayyida Zeinab",
"المقطم|Muqattam",
"بولاق|Bulaq",
"مصر الجديدة|Heliopolis",
54
],
[
"e",
"المتحف القبطي موجود جوه إيه؟",
"What is the Coptic Museum built inside?",
"سور الحصن الروماني|The walls of the Roman fortress",
"قصر فاطمي|A Fatimid palace",
"دير قديم|An old monastery",
"معبد روماني|A Roman temple",
55
],
[
"e",
"دير أنبا سمعان موجود فين؟",
"Where is the Monastery of Saint Simeon?",
"الصحرا الغربية ورا مقابر النبلاء في أسوان|The Western Desert behind the Tombs of the Nobles in Aswan",
"وادي النطرون|Wadi El Natrun",
"جبل موسى|Mount Sinai",
"أسيوط|Asyut",
56
],
[
"e",
"معابد أبو سمبل اتنقلت في أي فترة؟",
"When were the Abu Simbel temples moved?",
"في الستينات بحملة يونسكو|In the 1960s under a UNESCO campaign",
"في الخمسينات|In the 1950s",
"في السبعينات|In the 1970s",
"في الأربعينات|In the 1940s",
57
],
[
"e",
"الكنيسة المعلقة اتبنت فوق إيه؟",
"What does the Hanging Church sit above?",
"حصن بابليون|Babylon Fortress",
"معبد روماني|A Roman temple",
"قصر فاطمي|A Fatimid palace",
"سور صلاح الدين|Saladin's wall",
58
],
[
"e",
"مين الملك اللي بنى تمثالي ممنون؟",
"Which king built the Colossi of Memnon?",
"أمنحتب التالت|Amenhotep III",
"رمسيس التاني|Ramesses II",
"تحتمس الرابع|Thutmose IV",
"أخناتون|Akhenaten",
59
],
[
"e",
"اللغة القبطية لسه بتستخدم في إيه؟",
"Where is the Coptic language still used?",
"في القداسات الكنسية|In church liturgy",
"في المدارس|In schools",
"في المحاكم|In courts",
"في الصحف|In newspapers",
60
],
[
"e",
"المصريين القدامى كانوا بيكتبوا على إيه؟",
"What did the ancient Egyptians write on?",
"ورق البردي|Papyrus",
"ورق مقوى|Cardboard",
"القماش القطني|Cotton cloth",
"الخشب المعالج|Treated wood",
61
],
[
"e",
"إيه ارتفاع الهرم الأكبر النهارده؟",
"What is the Great Pyramid's height today?",
"حوالي 138.5 متر|About 138.5 m",
"حوالي 146.6 متر|About 146.6 m",
"حوالي 130 متر|About 130 m",
"حوالي 150 متر|About 150 m",
62
],
[
"e",
"في أي سنة مات جمال عبد الناصر؟",
"In which year did Gamal Abdel Nasser die?",
"1970|1970",
"1969|1969",
"1971|1971",
"1967|1967",
63
],
[
"e",
"إيه الإلهة اللي كانت رمز العدل والحقيقة؟",
"Which goddess stood for justice and truth?",
"ماعت|Ma'at",
"حتحور|Hathor",
"نيت|Neith",
"باستت|Bastet",
64
],
[
"e",
"إيه تاريخ اغتيال أنور السادات؟",
"On what date was Anwar Sadat assassinated?",
"6 أكتوبر 1981|6 October 1981",
"6 أكتوبر 1980|6 October 1980",
"25 أبريل 1981|25 April 1981",
"11 فبراير 1981|11 February 1981",
65
],
[
"e",
"مين أبو الرهبنة في مصر؟",
"Who is the father of monasticism in Egypt?",
"الأنبا أنطونيوس|Saint Anthony",
"الأنبا شنودة|Shenoute",
"مارمرقس|Saint Mark",
"البابا كيرلس|Pope Cyril",
66
],
[
"e",
"مين إله الشمس اللي كان بيتعبد في أون (عين شمس)؟",
"Which sun god was worshipped at Heliopolis?",
"رع|Ra",
"أمون|Amun",
"أوزيريس|Osiris",
"سوبك|Sobek",
67
],
[
"e",
"إيه أصل الأيوبيين العرقي؟",
"What was the ethnic origin of the Ayyubids?",
"أكراد|Kurds",
"أتراك|Turks",
"مماليك شراكسة|Circassians",
"عرب من الحجاز|Hejazi Arabs",
68
],
[
"e",
"تفريعة قناة السويس الجديدة اتفتحت في شهر إيه؟",
"In which month did the New Suez Canal open?",
"أغسطس 2015|August 2015",
"يوليو 2014|July 2014",
"مارس 2016|March 2016",
"يناير 2015|January 2015",
69
],
[
"e",
"وادي النطرون فيه كام دير؟",
"How many monasteries are in Wadi El Natrun?",
"أربعة|Four",
"اثنين|Two",
"ستة|Six",
"تسعة|Nine",
70
],
[
"e",
"اللغة القبطية آخر مرحلة من إيه؟",
"Coptic is the last stage of which language?",
"المصرية القديمة|Ancient Egyptian",
"اليونانية|Greek",
"القبطية من اللاتينية|Latin",
"الآرامية|Aramaic",
71
],
[
"e",
"في أي سنة اتقتل أنور السادات؟",
"In which year was Anwar Sadat assassinated?",
"1981|1981",
"1979|1979",
"1984|1984",
"1978|1978",
72
],
[
"e",
"الأيوبيين حكموا مصر من كام لكام؟",
"The Ayyubids ruled Egypt from when to when?",
"1171 لـ1260|1171 to 1260",
"969 لـ1171|969 to 1171",
"1250 لـ1517|1250 to 1517",
"1517 لـ1798|1517 to 1798",
73
],
[
"e",
"إيه الدير القديم اللي في سيناء عند جبل موسى؟",
"Which ancient monastery sits at Mount Sinai?",
"سانت كاترين|Saint Catherine's",
"دير المحرق|Deir el-Muharraq",
"دير الأنبا أنطونيوس|St Anthony's Monastery",
"دير السريان|Deir al-Surian",
74
],
[
"e",
"مين الضابط المصري اللي قاد الثورة العرابية؟",
"Which Egyptian officer led the Urabi revolt?",
"أحمد عرابي|Ahmed Urabi",
"سعد زغلول|Saad Zaghloul",
"مصطفى كامل|Mustafa Kamil",
"عبد الله النديم|Abdullah al-Nadim",
75
],
[
"e",
"شجر الدر كانت مرات أي سلطان؟",
"Shajar al-Durr was the wife of which sultan?",
"الصالح أيوب|Al-Salih Ayyub",
"قلاوون|Qalawun",
"بيبرس|Baibars",
"الناصر محمد|Al-Nasir Muhammad",
76
],
[
"e",
"معبد دير الحجر مخصص لمين؟",
"Which deities is Deir el-Hagar dedicated to?",
"ثالوث طيبة والإله ست|The Theban triad and the god Seth",
"أوزوريس وإيزيس|Osiris and Isis",
"بتاح وسخمت|Ptah and Sekhmet",
"حتحور وحورس|Hathor and Horus",
77
],
[
"e",
"مين الملك اللي بنى الهرم الأحمر في دهشور؟",
"Which king built the Red Pyramid at Dahshur?",
"سنفرو|Sneferu",
"خوفو|Khufu",
"خفرع|Khafre",
"أمنمحات التالت|Amenemhat III",
78
],
[
"e",
"حملة نابليون على مصر بدأت سنة كام؟",
"When did Napoleon's campaign in Egypt begin?",
"1798|1798",
"1805|1805",
"1882|1882",
"1869|1869",
79
],
[
"e",
"إيه كان الارتفاع الأصلي للهرم الأكبر قبل ما يتآكل؟",
"What was the Great Pyramid's original height?",
"حوالي 146.6 متر|About 146.6 m",
"حوالي 138.5 متر|About 138.5 m",
"حوالي 120 متر|About 120 m",
"حوالي 160 متر|About 160 m",
80
],
[
"e",
"إيه تاريخ تأميم قناة السويس؟",
"On what date was the Suez Canal nationalised?",
"26 يوليو 1956|26 July 1956",
"23 يوليو 1956|23 July 1956",
"1 أغسطس 1956|1 August 1956",
"6 أكتوبر 1956|6 October 1956",
81
],
[
"e",
"الكنيسة المعلقة بتطلع لها كام سلمة؟",
"How many steps lead up to the Hanging Church?",
"29|29",
"12|12",
"50|50",
"7|7",
82
],
[
"e",
"إيه الإله اللي معبد إدفو مخصص ليه؟",
"Which god is the temple of Edfu dedicated to?",
"حورس|Horus",
"سوبك|Sobek",
"أوزيريس|Osiris",
"خنوم|Khnum",
83
],
[
"e",
"في أي سنة قصفت بريطانيا الإسكندرية؟",
"In which year did Britain bombard Alexandria?",
"1882|1882",
"1879|1879",
"1899|1899",
"1914|1914",
84
],
[
"e",
"مين الفرعون اللي بنى معبدي أبو سمبل؟",
"Which pharaoh built the temples of Abu Simbel?",
"رمسيس التاني|Ramesses II",
"تحتمس التالت|Thutmose III",
"أمنمحات التالت|Amenemhat III",
"سنوسرت الأول|Senusret I",
85
],
[
"e",
"إيه أقدم جامع في القاهرة لسه قايم؟",
"Which is the oldest surviving mosque in Cairo?",
"ابن طولون|Ibn Tulun",
"الأزهر|Al-Azhar",
"الحاكم|Al-Hakim",
"السلطان حسن|Sultan Hassan",
86
],
[
"e",
"مين المطربة اللي بيتقال عليها كوكب الشرق؟",
"Which singer is known as the Star of the East?",
"أم كلثوم|Umm Kulthum",
"أسمهان|Asmahan",
"فايزة أحمد|Fayza Ahmed",
"وردة|Warda",
87
],
[
"e",
"إيه الإله اللي كان بيتعبد في شكل عجل في سقارة؟",
"Which god was worshipped as a bull at Saqqara?",
"أبيس|Apis",
"أنوبيس|Anubis",
"سوبك|Sobek",
"تحوت|Thoth",
88
],
[
"e",
"الحملة الصليبية اللي قادها لويس التاسع على مصر كانت رقم كام؟",
"Which crusade did Louis IX lead against Egypt?",
"السابعة|The Seventh",
"الخامسة|The Fifth",
"السادسة|The Sixth",
"الثامنة|The Eighth",
89
],
[
"e",
"معبد فيلة اتنقل لجزيرة إيه؟",
"Which island was the temple of Philae moved to?",
"أجيليكا|Agilkia",
"إلفنتين|Elephantine",
"سهيل|Sehel",
"بيجة|Bigeh",
90
]
],
"medium": [
[
"m",
"المسرح الروماني في إسكندرية اسمه إيه؟",
"What is the Roman theatre in Alexandria called?",
"المسرح الروماني بكوم الدكة|The Kom el-Deka Roman Theatre",
"مسرح قايتباي|The Qaitbay Theatre",
"مسرح المكتبة|The Library Theatre",
"مسرح الأنفوشي|The Anfushi Theatre",
91
],
[
"m",
"صلاح الدين أنهى الدولة الفاطمية سنة كام؟",
"In what year did Saladin end the Fatimid state?",
"1171 م|1171 AD",
"1099 م|1099 AD",
"1250 م|1250 AD",
"1517 م|1517 AD",
92
],
[
"m",
"إيه أول مترو في أفريقيا واتفتح في القاهرة؟",
"Which was Africa's first metro, opened in Cairo?",
"مترو القاهرة|The Cairo Metro",
"مترو الإسكندرية|The Alexandria tram",
"مترو الجيزة|The Giza metro",
"القطار الكهربائي|The electric train",
93
],
[
"m",
"معبد دندرة مخصص لإلهة إيه؟",
"Which goddess is the Dendera temple dedicated to?",
"حتحور|Hathor",
"إيزيس|Isis",
"سخمت|Sekhmet",
"نيث|Neith",
94
],
[
"m",
"إيه الحجر اللي ساعد العلماء يفكوا الهيروغليفية؟",
"Which stone helped scholars decipher hieroglyphs?",
"حجر رشيد|The Rosetta Stone",
"حجر باليرمو|The Palermo Stone",
"حجر الجيزة|The Giza Stone",
"لوحة نارمر|The Narmer Palette",
95
],
[
"m",
"إيه نظام الكتابة اللي استخدمه المصريين القدماء؟",
"What writing system did the ancient Egyptians use?",
"الهيروغليفية|Hieroglyphs",
"المسمارية|Cuneiform",
"الأبجدية الفينيقية|Phoenician alphabet",
"الخط اللاتيني|Latin script",
96
],
[
"m",
"إيه الوادي اللي فيه مقابر ملوك الدولة الحديثة؟",
"Which valley holds the tombs of New Kingdom kings?",
"وادي الملوك|Valley of the Kings",
"وادي الحيتان|Wadi El Hitan",
"وادي النطرون|Wadi El Natrun",
"وادي الجمال|Wadi El Gemal",
97
],
[
"m",
"هرم ميدوم شكله النهارده كام درجة؟",
"How many steps does the Meidum pyramid show today?",
"تلات|Three",
"خمسة|Five",
"سبعة|Seven",
"درجتين|Two",
98
],
[
"m",
"إيه شكل مئذنة جامع ابن طولون؟",
"What shape is the minaret of the Ibn Tulun Mosque?",
"حلزوني|Spiral",
"مربع|Square",
"مثمن|Octagonal",
"أسطواني|Cylindrical",
99
],
[
"m",
"معبد سيتي الأول في أبيدوس موجود في أي محافظة؟",
"Seti I's temple at Abydos is in which governorate?",
"سوهاج|Sohag",
"قنا|Qena",
"أسيوط|Asyut",
"المنيا|Minya",
100
],
[
"m",
"أديرة وادي النطرون اشتهرت بإيه؟",
"What are the Wadi El Natrun monasteries known for?",
"إنها من أقدم المراكز الرهبانية|Being among the earliest monastic centres",
"إنها قصور ملكية|Being royal palaces",
"إنها حصون عسكرية|Being military forts",
"إنها أسواق قديمة|Being old markets",
101
],
[
"m",
"المتحف المصري الكبير اتفتح رسمياً امتى؟",
"When did the Grand Egyptian Museum officially open?",
"1 نوفمبر 2025|1 November 2025",
"1 يناير 2020|1 January 2020",
"15 مارس 2019|15 March 2019",
"1 يوليو 2024|1 July 2024",
102
],
[
"m",
"وادي المومياوات الذهبية في أي واحة؟",
"In which oasis is the Valley of the Golden Mummies?",
"الواحة البحرية|Bahariya Oasis",
"واحة سيوة|Siwa Oasis",
"الخارجة|Kharga",
"الفرافرة|Farafra",
103
],
[
"m",
"مين إله الموتى اللي كان بيتصور برأس ابن آوى؟",
"Which god of the dead was shown with a jackal head?",
"أنوبيس|Anubis",
"حورس|Horus",
"ست|Set",
"تحوت|Thoth",
104
],
[
"m",
"مين الإلهة اللي كانت مرات أوزيريس وأم حورس؟",
"Which goddess was Osiris's wife and Horus's mother?",
"إيزيس|Isis",
"نفتيس|Nephthys",
"سخمت|Sekhmet",
"حتحور|Hathor",
105
],
[
"m",
"الهرم المنحني زاويته اتغيرت من كام لكام؟",
"The Bent Pyramid's angle changed from what to what?",
"من 54 لـ43 درجة|From 54 to 43 degrees",
"من 60 لـ45|From 60 to 45",
"من 45 لـ30|From 45 to 30",
"من 50 لـ40|From 50 to 40",
106
],
[
"m",
"مين الملك اللي طرد الهكسوس ووحّد مصر تاني؟",
"Which king expelled the Hyksos and reunified Egypt?",
"أحمس الأول|Ahmose I",
"رمسيس التاني|Ramesses II",
"تحتمس التالت|Thutmose III",
"أمنحتب الأول|Amenhotep I",
107
],
[
"m",
"إيه الإلهة اللي معبد فيلة مخصص ليها؟",
"Which goddess is the temple of Philae dedicated to?",
"إيزيس|Isis",
"حتحور|Hathor",
"سخمت|Sekhmet",
"نيت|Neith",
108
],
[
"m",
"إيه المنطقة الأثرية اللي فيها هرم زوسر المدرج؟",
"Which archaeological site has Djoser's Step Pyramid?",
"سقارة|Saqqara",
"دهشور|Dahshur",
"ميدوم|Meidum",
"أبو رواش|Abu Rawash",
109
],
[
"m",
"إيه السوق القديم اللي بيرجع للعصر المملوكي في القاهرة؟",
"Which old bazaar in Cairo dates from the Mamluk era?",
"خان الخليلي|Khan el-Khalili",
"سوق العتبة|Attaba market",
"سوق التوفيقية|Tawfikiya",
"سوق واقف|Waqf market",
110
],
[
"m",
"إيه الجامع اللي بناه الحاكم بأمر الله في القاهرة؟",
"Which Cairo mosque was built by the caliph Al-Hakim?",
"جامع الحاكم|The Al-Hakim Mosque",
"جامع الأزهر|Al-Azhar Mosque",
"جامع ابن طولون|Ibn Tulun Mosque",
"جامع عمرو|Amr ibn al-As Mosque",
111
],
[
"m",
"في أي سنة خاطب السادات الكنيست الإسرائيلي؟",
"In which year did Sadat address the Israeli Knesset?",
"1977|1977",
"1978|1978",
"1979|1979",
"1973|1973",
112
],
[
"m",
"محمد علي خاض حربه التانية مع العثمانيين في الفترة إيه؟",
"When was Muhammad Ali's second war with the Ottomans?",
"1839-1841|1839-1841",
"1831-1833|1831-1833",
"1827-1830|1827-1830",
"1845-1848|1845-1848",
113
],
[
"m",
"كام شلال (جنادل) بين أسوان ومصر السفلى؟",
"How many cataracts lie along the Nile south of Aswan?",
"ستة|Six",
"ثلاثة|Three",
"أربعة|Four",
"ثمانية|Eight",
114
],
[
"m",
"مارمرقس بيرتبط بتأسيس كنيسة فين؟",
"Saint Mark is linked to founding the church of where?",
"الإسكندرية|Alexandria",
"أنطاكية|Antioch",
"القدس|Jerusalem",
"روما|Rome",
115
],
[
"m",
"مسجد السلطان حسن ومسجد الرفاعي في أي ميدان؟",
"Sultan Hassan and Al-Rifai mosques face which square?",
"ميدان صلاح الدين|Saladin Square",
"ميدان التحرير|Tahrir Square",
"ميدان العتبة|Ataba Square",
"ميدان الحسين|Hussein Square",
116
],
[
"m",
"مين السلطان المملوكي اللي وقف المغول في عين جالوت؟",
"Which Mamluk sultan stopped the Mongols at Ain Jalut?",
"قطز|Qutuz",
"بيبرس|Baibars",
"قلاوون|Qalawun",
"برقوق|Barquq",
117
],
[
"m",
"المعبد الصغير في أبو سمبل مخصص لمين؟",
"Who is the smaller temple at Abu Simbel dedicated to?",
"نفرتاري|Nefertari",
"إيزيس|Isis",
"حتحور|Hathor",
"موت|Mut",
118
],
[
"m",
"الهرم الأكبر في الجيزة اتبنى مقبرة لمين؟",
"Which pharaoh was the Great Pyramid of Giza built for?",
"خوفو|Khufu",
"زوسر|Djoser",
"سنفرو|Sneferu",
"رمسيس التاني|Ramesses II",
119
],
[
"m",
"مين إله العالم الآخر وأبو حورس؟",
"Which god ruled the underworld and was Horus's father?",
"أوزيريس|Osiris",
"رع|Ra",
"بتاح|Ptah",
"خنوم|Khnum",
120
],
[
"m",
"إيه اللغة اللي لسه بتتستخدم في طقوس الكنيسة القبطية؟",
"Which language is still used in Coptic church liturgy?",
"القبطية|Coptic",
"الهيروغليفية|Hieroglyphs",
"اليونانية الحديثة|Modern Greek",
"الآرامية|Aramaic",
121
],
[
"m",
"إيه الشارع اللي في القاهرة القديمة واللي بيضم مباني من العصر المملوكي؟",
"Which Cairo street is lined with Mamluk-era buildings?",
"المعز|Al-Muizz Street",
"قصر النيل|Qasr el-Nil",
"طلعت حرب|Talaat Harb",
"الهرم|Pyramids Road",
122
],
[
"m",
"في أي سنة بقى جمال عبد الناصر رئيس لمصر؟",
"In which year did Gamal Abdel Nasser become president?",
"1956|1956",
"1954|1954",
"1958|1958",
"1970|1970",
123
],
[
"m",
"إيه الإلهين اللي معبد كوم أمبو مخصص ليهم؟",
"Which two gods is the temple of Kom Ombo dedicated to?",
"سوبك وحورس|Sobek and Horus",
"إيزيس وأوزيريس|Isis and Osiris",
"آمون وموت|Amun and Mut",
"بتاح وسخمت|Ptah and Sekhmet",
124
],
[
"m",
"المعرض التاريخي لهيئة قناة السويس بيحكي الفترة من كام لكام؟",
"The Suez Canal Authority exhibition covers which years?",
"1859 لـ1869|1859 to 1869",
"1798 لـ1805|1798 to 1805",
"1882 لـ1922|1882 to 1922",
"1952 لـ1956|1952 to 1956",
125
],
[
"m",
"مقابر كوم الشقافة في إسكندرية من العصر إيه؟",
"The Catacombs of Kom el Shoqafa date from which period?",
"العصر الروماني|The Roman period",
"الدولة القديمة|The Old Kingdom",
"العصر الفاطمي|The Fatimid era",
"الدولة الحديثة|The New Kingdom",
126
],
[
"m",
"تل الفرما (بيلوزيوم) كانت إيه في العصر الروماني؟",
"What was Tell el-Farama (Pelusium) in the Roman period?",
"عاصمة مقاطعة رومانية|A Roman provincial capital",
"قرية صيد صغيرة|A small fishing village",
"ميناء فينيقي|A Phoenician port",
"حصن عثماني|An Ottoman fort",
127
],
[
"m",
"قرار حجر رشيد كان بيمجّد مين؟",
"Whose priestly decree is recorded on the Rosetta Stone?",
"بطليموس الخامس|Ptolemy V",
"كليوباترا السابعة|Cleopatra VII",
"بطليموس الأول|Ptolemy I",
"الإسكندر الأكبر|Alexander the Great",
128
],
[
"m",
"إيه السد اللي بنته مصر في أسوان قبل السد العالي؟",
"Which dam did Egypt build at Aswan before the High Dam?",
"السد القديم|The Old Aswan Dam",
"قناطر الدلتا|The Delta Barrage",
"سد إسنا|The Esna dam",
"سد نجع حمادي|The Nag Hammadi dam",
129
],
[
"m",
"إيه الكتاب اللي كان بيساعد الميت في العالم الآخر؟",
"Which text was meant to guide the dead in the afterlife?",
"كتاب الموتى|The Book of the Dead",
"كتاب الملوك|The Book of Kings",
"كتاب البقرة|The Book of the Cow",
"بردية تورين|The Turin Papyrus",
130
],
[
"m",
"مين الأديب المصري اللي خد نوبل في الأدب؟",
"Which Egyptian writer won the Nobel Prize in Literature?",
"نجيب محفوظ|Naguib Mahfouz",
"توفيق الحكيم|Tawfiq al-Hakim",
"يوسف إدريس|Yusuf Idris",
"طه حسين|Taha Hussein",
131
],
[
"m",
"إيه النهر اللي قامت عليه الحضارة المصرية القديمة؟",
"Which river did ancient Egyptian civilisation grow along?",
"النيل|The Nile",
"الأمازون|The Amazon",
"الدانوب|The Danube",
"الفرات|The Euphrates",
132
],
[
"m",
"إيه الكنيسة اللي اتبنت فوق برج من حصن روماني في القاهرة؟",
"Which Cairo church was built over a Roman fortress tower?",
"المعلقة|The Hanging Church",
"مار جرجس|St George",
"أبو سرجة|Abu Serga",
"المرقسية|St Mark's",
133
],
[
"m",
"مين أسس دير أبو مقار في وادي النطرون؟",
"Who founded the Monastery of Abu Maqar in Wadi El Natrun?",
"الأنبا مقار|Saint Macarius",
"الأنبا أنطونيوس|Saint Anthony",
"الأنبا بولا|Saint Paul",
"الأنبا شنودة|Shenouda",
134
],
[
"m",
"إيه أقدم عاصمة مصرية قديمة قريبة من ميت رهينة؟",
"Which early Egyptian capital stood near modern Mit Rahina?",
"منف|Memphis",
"طيبة|Thebes",
"أفاريس|Avaris",
"تل العمارنة|Amarna",
135
],
[
"m",
"إيه التمثالين الكبيرين اللي في الضفة الغربية للأقصر؟",
"What are the two huge statues on Luxor's west bank called?",
"تمثالا ممنون|The Colossi of Memnon",
"أبراج الكرنك|The Karnak pylons",
"تماثيل أبو سمبل|The Abu Simbel colossi",
"تماثيل حتشبسوت|The Hatshepsut statues",
136
],
[
"m",
"إيه الجامع والجامعة اللي أسسها الفاطميين في القاهرة؟",
"Which mosque and university did the Fatimids found in Cairo?",
"الأزهر|Al-Azhar",
"الحاكم بأمر الله|Al-Hakim",
"ابن طولون|Ibn Tulun",
"السلطان حسن|Sultan Hassan",
137
],
[
"m",
"مسجد عمرو بن العاص في دمياط بيتقال إنه إيه؟",
"The Amr ibn al-As Mosque in Damietta is reported to be what?",
"تاني أقدم جامع في مصر|The second oldest mosque in Egypt",
"أول جامع في أفريقيا|The first mosque in Africa",
"أكبر جامع في الدلتا|The largest mosque in the Delta",
"آخر جامع فاطمي|The last Fatimid mosque",
138
],
[
"m",
"إيه عاصمة مصر في عصر الدولة الوسطى الأولى؟",
"What was Egypt's capital at the start of the Middle Kingdom?",
"إتجتاوي|Itjtawy",
"طيبة|Thebes",
"منف|Memphis",
"أفاريس|Avaris",
139
],
[
"m",
"مسجد أبو العباس المرسي في أي حي إسكندراني؟",
"Abu al-Abbas al-Mursi Mosque is in which Alexandria district?",
"الأنفوشي|Anfushi",
"سيدي جابر|Sidi Gaber",
"العجمي|Agami",
"المعمورة|Maamoura",
140
],
[
"m",
"في أي سنة طرد السادات الخبراء السوفييت من مصر؟",
"In which year did Sadat expel the Soviet advisers from Egypt?",
"1972|1972",
"1970|1970",
"1975|1975",
"1977|1977",
141
],
[
"m",
"مين الفرعون اللي نقل العاصمة لأخيتاتون وعبد آتون؟",
"Which pharaoh moved the capital to Amarna and worshipped Aten?",
"أخناتون|Akhenaten",
"توت عنخ آمون|Tutankhamun",
"أمنحتب التالت|Amenhotep III",
"خفرع|Khafre",
142
],
[
"m",
"هرم زوسر المدرج اتبنى من كام مصطبة فوق بعض؟",
"How many mastabas were stacked to build Djoser's Step Pyramid?",
"ستة|Six",
"أربعة|Four",
"ثمانية|Eight",
"عشرة|Ten",
143
],
[
"m",
"إيه المدينة اللي أسسها العرب كأول عاصمة لهم في مصر؟",
"Which city did the Arabs found as their first capital in Egypt?",
"الفسطاط|Fustat",
"القاهرة|Cairo",
"الإسكندرية|Alexandria",
"المنصورة|Mansoura",
144
],
[
"m",
"دير سانت كاترين موجود عند سفح جبل إيه؟",
"Saint Catherine's Monastery sits at the foot of which mountain?",
"جبل موسى|Mount Sinai",
"جبل سيناء التاني|Jabal Serbal",
"جبل الحلال|Gebel Halal",
"جبل الموتى|Gebel el-Mawta",
145
],
[
"m",
"إيه الدولة اللي أعادت وحدة مصر بعد عصر الاضمحلال الأول؟",
"Which kingdom reunified Egypt after the First Intermediate Period?",
"الدولة الوسطى|The Middle Kingdom",
"الدولة الحديثة|The New Kingdom",
"الدولة القديمة|The Old Kingdom",
"العصر البطلمي|The Ptolemaic period",
146
],
[
"m",
"الهرم الأكبر هو عجيبة الدنيا القديمة الوحيدة اللي لسه واقفة، صح ولا غلط؟",
"Is the Great Pyramid the only surviving wonder of the ancient world?",
"صح، هو الوحيد الباقي|Yes, it is the only one left",
"لأ، فيه اتنين باقيين|No, two are left",
"لأ، كلهم باقيين|No, all of them survive",
"لأ، ولا واحد باقي|No, none survive",
147
],
[
"m",
"أقدم نصوص دينية مصرية معروفة لقيتها في هرم مين؟",
"In whose pyramid were the earliest known Egyptian religious texts found?",
"أوناس|Unas",
"خوفو|Khufu",
"زوسر|Djoser",
"سنفرو|Sneferu",
148
],
[
"m",
"إيه المعابد اللي اتنقلت من مكانها بسبب السد العالي؟",
"Which temples were moved from their original site because of the High Dam?",
"أبو سمبل|Abu Simbel",
"الكرنك|Karnak",
"الأقصر|Luxor",
"دندرة|Dendera",
149
],
[
"m",
"مين الفرعون اللي بنى معبد مدينة هابو وحارب شعوب البحر؟",
"Which pharaoh built the temple at Medinet Habu and fought the Sea Peoples?",
"رمسيس التالت|Ramesses III",
"رمسيس التاني|Ramesses II",
"سيتي التاني|Seti II",
"مرنبتاح|Merneptah",
150
],
[
"m",
"مين الملك اللي رجّع العاصمة من العمارنة لطيبة ورمم عبادة آمون؟",
"Which king moved the capital back from Amarna to Thebes and restored Amun?",
"توت عنخ آمون|Tutankhamun",
"حورمحب|Horemheb",
"رمسيس الأول|Ramesses I",
"سمنخ كا رع|Smenkhkare",
151
],
[
"m",
"مين اللي بنى العمارنة؟",
"Who built Amarna?",
"إخناتون|Akhenaten",
"رمسيس التاني|Ramesses II",
"تحتمس التالت|Thutmose III",
"أمنحتب التالت|Amenhotep III",
152
],
[
"m",
"مين الملكة اللي حكمت مصر كلبسة فرعون وبنى معبدها في الدير البحري؟",
"Which queen ruled Egypt as a female pharaoh and built her temple at Deir el-Bahari?",
"حتشبسوت|Hatshepsut",
"نفرتيتي|Nefertiti",
"كليوباترا|Cleopatra",
"تي|Tiye",
153
],
[
"m",
"مين اللي بنى قصر عابدين؟",
"Who built Abdeen Palace?",
"الخديوي إسماعيل|Khedive Ismail",
"محمد علي|Muhammad Ali",
"سعيد باشا|Said Pasha",
"الملك فاروق|King Farouk",
154
],
[
"m",
"مين ملك كوش اللي بنى في الكرنك في الأسرة 25؟",
"Which Kushite king built at Karnak during the 25th Dynasty?",
"طهارقا|Taharqa",
"بعنخي|Piye",
"شبتكو|Shebitku",
"أسبالتا|Aspelta",
155
],
[
"m",
"مين قائد الإسكندر اللي حكم مصر بعده وأسس الدولة البطلمية؟",
"Which of Alexander's generals took Egypt after his death and founded the Ptolemaic state?",
"بطليموس الأول|Ptolemy I",
"سلوقس|Seleucus",
"أنتيجونوس|Antigonus",
"كاساندر|Cassander",
156
],
[
"m",
"مين اللي صمم هرم زوسر المدرج؟",
"Who designed Djoser's Step Pyramid?",
"إمحوتب|Imhotep",
"سنفرو|Sneferu",
"خوفو|Khufu",
"أمنحتب|Amenhotep",
157
],
[
"m",
"رمسيس التاني حكم كام سنة؟",
"How many years did Ramesses II reign?",
"حوالي 66 سنة|About 66 years",
"حوالي 30 سنة|About 30 years",
"حوالي 45 سنة|About 45 years",
"حوالي 80 سنة|About 80 years",
158
],
[
"m",
"مين اللي بيتقال عليه أبو الرهبنة؟",
"Who is called the father of monasticism?",
"الأنبا أنطونيوس|Saint Anthony",
"الأنبا مقار|Saint Macarius",
"الأنبا باخوميوس|Saint Pachomius",
"الأنبا شنودة|Shenouda",
159
],
[
"m",
"مين أول سلطانة مملوكية في مصر؟",
"Who was the first Mamluk sultan of Egypt?",
"شجر الدر|Shajar al-Durr",
"شمسة|Shamsa",
"جلنار|Jullanar",
"خوند|Khawand",
160
],
[
"m",
"الدير الأحمر بيرجع للقرن الكام؟",
"The Red Monastery dates to which century?",
"الرابع|The 4th",
"السابع|The 7th",
"التاسع|The 9th",
"التاني|The 2nd",
161
],
[
"m",
"معبد أم عبيدة اتبنى في عهد مين؟",
"Under which king was Umm Ubeida temple built?",
"نكتانبو|Nectanebo",
"رمسيس التاني|Ramesses II",
"بطليموس الرابع|Ptolemy IV",
"أمنحتب التالت|Amenhotep III",
162
],
[
"m",
"مين مرات أخناتون المشهورة بتمثالها؟",
"Who was Akhenaten's wife, famous for her bust?",
"نفرتيتي|Nefertiti",
"حتشبسوت|Hatshepsut",
"إيزيس|Isis",
"كليوباترا|Cleopatra",
163
],
[
"m",
"إيه اسم إله الحكمة والكتابة عند المصريين القدماء؟",
"Who was the Egyptian god of wisdom and writing?",
"تحوت|Thoth",
"حورس|Horus",
"بتاح|Ptah",
"خنوم|Khnum",
164
],
[
"m",
"جامع ابن طولون اتبنى في القرن الهجري إيه؟",
"Which century was the Ibn Tulun Mosque built in?",
"التالت (876-879)|The third (876-879)",
"الأول|The first",
"الخامس|The fifth",
"السابع|The seventh",
165
],
[
"m",
"مين آخر حاكمة فعلية لمصر البطلمية؟",
"Who was the last active ruler of Ptolemaic Egypt?",
"كليوباترا السابعة|Cleopatra VII",
"أرسينوي|Arsinoe",
"برنيكي|Berenice",
"نفرتيتي|Nefertiti",
166
],
[
"m",
"مين اللي بنى جامع القلعة المشهور في القاهرة؟",
"Who built the famous mosque in the Cairo Citadel?",
"محمد علي|Muhammad Ali",
"صلاح الدين|Saladin",
"قايتباي|Qaitbay",
"الناصر محمد|Al-Nasir Muhammad",
167
],
[
"m",
"إيه الأسرة اللي حكمت مصر بعد موت الإسكندر؟",
"Which dynasty ruled Egypt after Alexander's death?",
"البطالمة|The Ptolemies",
"السلوقيين|The Seleucids",
"الأمويين|The Umayyads",
"الرومان|The Romans",
168
],
[
"m",
"دير الحجر اتبنى في عهد أي إمبراطور روماني؟",
"Deir el-Hagar was built under which Roman emperor?",
"نيرون|Nero",
"أغسطس|Augustus",
"هادريان|Hadrian",
"تراجان|Trajan",
169
],
[
"m",
"مين آخر سلطان مملوكي قبل العثمانيين؟",
"Who was the last Mamluk sultan before the Ottomans?",
"طومان باي|Tuman bay II",
"قانصوه الغوري|Qansuh al-Ghuri",
"قايتباي|Qaitbay",
"برسباي|Barsbay",
170
],
[
"m",
"إيه اسم العاصمة الجديدة اللي بناها أخناتون؟",
"What was the name of the new capital Akhenaten built?",
"أخيتاتون|Akhetaten",
"طيبة|Thebes",
"منف|Memphis",
"أفاريس|Avaris",
171
],
[
"m",
"قصر الداخلة بُني في القرن الكام وعلى إيه؟",
"Al-Qasr in Dakhla was built in which century, on what?",
"الـ12 على حصن روماني|The 12th, on a Roman fort",
"الـ15 على معبد|The 15th, on a temple",
"الـ9 على كنيسة|The 9th, on a church",
"الـ18 على قصر|The 18th, on a palace",
172
],
[
"m",
"مين اللي لقبوه رئيس المتوحدين؟",
"Who was known as the Archimandrite (head of the monks)?",
"الأنبا شنودة|Shenouda",
"الأنبا مقار|Macarius",
"الأنبا أثناسيوس|Athanasius",
"الأنبا باخوميوس|Pachomius",
173
],
[
"m",
"تانيس فيها المقابر الملكية السليمة الوحيدة، ومين اللي كشفها؟",
"Tanis holds the only intact royal burials, found by whom?",
"بيير مونتيه|Pierre Montet",
"هوارد كارتر|Howard Carter",
"أوجينيو ماريتي|Eugene Mariette",
"فليندرز بيتري|Flinders Petrie",
174
],
[
"m",
"مين آخر ملك مصري قبل الغزو الفارسي؟",
"Who was the last native king before the Persian conquest?",
"بسماتيك التالت|Psamtik III",
"أبريس|Apries",
"أحمس التاني|Amasis II",
"نكاو التاني|Necho II",
175
],
[
"m",
"الملوخية وصفة مكتوبة في كتاب طب من القرن الكام؟",
"A molokhia recipe appears in a cookbook from which century?",
"الـ14|The 14th",
"الـ10|The 10th",
"الـ19|The 19th",
"الـ7|The 7th",
176
],
[
"m",
"إيه الإمبراطور الروماني اللي بدأ من عهده تقويم الشهداء القبطي؟",
"Which Roman emperor's reign begins the Coptic Era of Martyrs?",
"دقلديانوس|Diocletian",
"نيرون|Nero",
"تراجان|Trajan",
"قسطنطين|Constantine",
177
],
[
"m",
"إيه اسم المسجد اللي بناه عمرو بن العاص في الفسطاط؟",
"What is the name of the mosque Amr ibn al-As built in Fustat?",
"جامع عمرو بن العاص|The Amr ibn al-As Mosque",
"جامع ابن طولون|Ibn Tulun Mosque",
"جامع الأزهر|Al-Azhar Mosque",
"جامع الحاكم|Al-Hakim Mosque",
178
],
[
"m",
"جبانة البجوات في الخارجة اشتغلت من القرن الكام للكام؟",
"El Bagawat cemetery at Kharga was in use from which centuries?",
"التالت للسابع الميلادي|The 3rd to the 7th century AD",
"الأول للتاني|The 1st to the 2nd",
"العاشر للحادي عشر|The 10th to the 11th",
"الخامس عشر|The 15th",
179
],
[
"m",
"مين وحّد مصر حوالي 3150 ق.م؟",
"Who unified Egypt around 3150 BC?",
"الملك نارمر|King Narmer",
"الملك خفرع|King Khafre",
"الملك أمنمحات التالت|King Amenemhat III",
"الملكة حتشبسوت|Queen Hatshepsut",
180
],
[
"m",
"إيه اسم الفترة اللي جاءت بعد انهيار الدولة القديمة؟",
"What is the period after the collapse of the Old Kingdom called?",
"عصر الاضمحلال الأول|The First Intermediate Period",
"عصر الاضمحلال التاني|The Second Intermediate Period",
"الدولة الحديثة|The New Kingdom",
"العصر المتأخر|The Late Period",
181
],
[
"m",
"ثورة 1952 عملها مين؟",
"Who carried out the 1952 revolution?",
"حركة الضباط الأحرار|The Free Officers Movement",
"حزب الوفد|The Wafd Party",
"الإخوان المسلمين|The Muslim Brotherhood",
"الجيش البريطاني|The British Army",
182
],
[
"m",
"إيه اسم عملية تحنيط الميت عند المصريين القدماء؟",
"What was the ancient Egyptian practice of preserving a body called?",
"التحنيط|Mummification",
"الدّفن الرملي|Sand burial",
"الحرق|Cremation",
"الغرق في النيل|Nile immersion",
183
],
[
"m",
"إيه المعركة اللي كسبها صلاح الدين سنة 1187؟",
"Which battle did Saladin win in 1187?",
"معركة حطين|The Battle of Hattin",
"معركة عين جالوت|The Battle of Ain Jalut",
"معركة المنصورة|The Battle of Mansoura",
"معركة أرسوف|The Battle of Arsuf",
184
],
[
"m",
"دستور 1923 عمل إيه؟",
"What did the 1923 constitution set up?",
"ملكية دستورية ببرلمان|A constitutional monarchy with a parliament",
"جمهورية رئاسية|A presidential republic",
"حكم عسكري|Military rule",
"اتحاد مع السودان|A union with Sudan",
185
],
[
"m",
"إيه المشروع اللي اتفتح سنة 2015 في قناة السويس؟",
"What opened in the Suez Canal in 2015?",
"تفريعة القناة الجديدة|The New Suez Canal branch",
"محور القناة|The Canal Axis road",
"أنفاق الإسماعيلية|The Ismailia tunnels",
"ميناء بورسعيد|The Port Said terminal",
186
],
[
"m",
"إيه الحرب اللي خاضتها مصر في أكتوبر 1973؟",
"Which war did Egypt fight in October 1973?",
"حرب أكتوبر|The October War",
"حرب 1948|The 1948 war",
"حرب 1967|The 1967 war",
"حرب الخليج|The Gulf War",
187
],
[
"m",
"مين الضابطين اللي قادوا ثورة 1952؟",
"Which two officers led the 1952 revolution?",
"محمد نجيب وجمال عبد الناصر|Muhammad Naguib and Gamal Abdel Nasser",
"سعد زغلول ومصطفى النحاس|Saad Zaghloul and Mustafa el-Nahhas",
"أنور السادات وحسني مبارك|Anwar Sadat and Hosni Mubarak",
"أحمد عرابي ومصطفى كامل|Ahmed Urabi and Mustafa Kamil",
188
],
[
"m",
"قناة السويس عدى فيها كام سفينة سنة 2021؟",
"How many ships passed the Suez Canal in 2021?",
"حوالي 20,600|About 20,600",
"حوالي 10,000|About 10,000",
"حوالي 30,000|About 30,000",
"حوالي 5,000|About 5,000",
189
],
[
"m",
"الملك فاروق عمل إيه في ثورة 1952؟",
"What did King Farouk do in the 1952 revolution?",
"تنازل عن العرش لابنه فؤاد|Abdicated in favour of his son Fuad",
"هرب من مصر على طول|Fled Egypt at once",
"قاوم واستمر في الحكم|Resisted and stayed in power",
"اتعدم|Was executed",
190
],
[
"m",
"إيه الفئة العسكرية اللي حكمت مصر من 1250؟",
"Which military group took power in Egypt in 1250?",
"المماليك|The Mamluks",
"الإنكشارية|The Janissaries",
"المغول|The Mongols",
"الصليبيين|The Crusaders",
191
],
[
"m",
"مين الملك اللي حكم مصر قبل ثورة 1952؟",
"Which king ruled Egypt before the 1952 revolution?",
"فاروق|King Farouk",
"فؤاد الأول|King Fuad I",
"أحمد فؤاد التاني|King Fuad II",
"عباس حلمي التاني|Abbas Hilmi II",
192
],
[
"m",
"إيه الميدان اللي كان مركز ثورة 2011؟",
"Which square was the centre of the 2011 revolution?",
"التحرير|Tahrir Square",
"رابعة العدوية|Rabaa Square",
"العتبة|Attaba Square",
"ساحة صلاح الدين|Saladin Square",
193
],
[
"m",
"مين الرئيس اللي أمّم قناة السويس سنة 1956؟",
"Which president nationalised the Suez Canal in 1956?",
"جمال عبد الناصر|Gamal Abdel Nasser",
"محمد نجيب|Muhammad Naguib",
"أنور السادات|Anwar Sadat",
"فاروق|King Farouk",
194
],
[
"m",
"مين الضابط اللي حكم مصر من 1805 وأسس دولة حديثة؟",
"Which officer ruled Egypt from 1805 and built a modern state?",
"محمد علي|Muhammad Ali",
"إبراهيم باشا|Ibrahim Pasha",
"سعيد باشا|Said Pasha",
"إسماعيل باشا|Ismail Pasha",
195
],
[
"m",
"مين الخديوي اللي حكم مصر وقت افتتاح قناة السويس سنة 1869؟",
"Which khedive ruled Egypt when the Suez Canal opened in 1869?",
"الخديوي إسماعيل|Khedive Ismail",
"الخديوي توفيق|Khedive Tawfiq",
"سعيد باشا|Said Pasha",
"عباس الأول|Abbas I",
196
],
[
"m",
"حرب أكتوبر كانت سنة كام؟",
"In what year was the October War?",
"1973|1973",
"1967|1967",
"1956|1956",
"1948|1948",
197
],
[
"m",
"أزمة السويس كانت سنة كام؟",
"In what year was the Suez Crisis?",
"1956|1956",
"1952|1952",
"1967|1967",
"1973|1973",
198
],
[
"m",
"الإسماعيلية اتأسست سنة كام؟",
"In what year was Ismailia founded?",
"1863|1863",
"1859|1859",
"1869|1869",
"1882|1882",
199
],
[
"m",
"بورسعيد اتأسست سنة كام؟",
"In what year was Port Said founded?",
"1859|1859",
"1869|1869",
"1863|1863",
"1900|1900",
200
],
[
"m",
"الملك فاروق تنازل عن العرش في أي يوم؟",
"On what day did King Farouk abdicate?",
"26 يوليو 1952|26 July 1952",
"23 يوليو 1952|23 July 1952",
"18 يونيو 1953|18 June 1953",
"1 أغسطس 1952|1 August 1952",
201
],
[
"m",
"إيه الاتفاق اللي قسم مياه النيل بين مصر والسودان سنة 1959؟",
"Which 1959 agreement shared the Nile waters between Egypt and Sudan?",
"اتفاقية مياه النيل|The Nile Waters Agreement",
"اتفاقية عنتيبي|The Entebbe Agreement",
"اتفاقية الخرطوم|The Khartoum Agreement",
"اتفاقية أسوان|The Aswan Agreement",
202
],
[
"m",
"إيه تاريخ إعلان استقلال مصر؟",
"When was Egypt's independence declared?",
"28 فبراير 1922|28 February 1922",
"28 فبراير 1936|28 February 1936",
"13 نوفمبر 1918|13 November 1918",
"15 مارس 1923|15 March 1923",
203
],
[
"m",
"معاهدة السلام المصرية الإسرائيلية كانت سنة كام؟",
"When was the Egypt-Israel peace treaty?",
"1979|1979",
"1973|1973",
"1977|1977",
"1981|1981",
204
],
[
"m",
"في أي يوم تنحى حسني مبارك؟",
"On what day did Hosni Mubarak step down?",
"11 فبراير 2011|11 February 2011",
"25 يناير 2011|25 January 2011",
"3 يوليو 2013|3 July 2013",
"28 يناير 2011|28 January 2011",
205
],
[
"m",
"كامب ديفيد اتفقوا عليها في شهر وسنة إيه؟",
"When were the Camp David Accords reached?",
"سبتمبر 1978|September 1978",
"مارس 1979|March 1979",
"نوفمبر 1977|November 1977",
"أكتوبر 1978|October 1978",
206
],
[
"m",
"مجمع خلقيدونية كان سنة كام؟",
"In what year was the Council of Chalcedon?",
"451 م|451 AD",
"325 م|325 AD",
"381 م|381 AD",
"787 م|787 AD",
207
],
[
"m",
"العثمانيين ضموا مصر سنة كام؟",
"In what year did the Ottomans annex Egypt?",
"1517|1517",
"1250|1250",
"1798|1798",
"1882|1882",
208
],
[
"m",
"الحاكم بأمر الله مسك الحكم وعنده كام سنة؟",
"How old was al-Hakim when he became caliph?",
"11 سنة|11 years",
"18 سنة|18 years",
"25 سنة|25 years",
"7 سنوات|7 years",
209
],
[
"m",
"مصر اتعملت مستقلة بإعلان من بريطانيا في أي تاريخ؟",
"When did Britain declare Egypt independent?",
"22 فبراير 1922|22 February 1922",
"28 فبراير 1922|28 February 1922",
"1 يناير 1922|1 January 1922",
"23 يوليو 1952|23 July 1952",
210
]
],
"hard": [
[
"h",
"مئذنة قصر الداخلة تاريخها كام؟",
"What date is the minaret at Al-Qasr, Dakhla?",
"924 م|924 AD",
"1171 م|1171 AD",
"1517 م|1517 AD",
"641 م|641 AD",
211
],
[
"h",
"الفتح العربي لمصر كان سنة كام؟",
"In what year was the Arab conquest of Egypt?",
"641 م|641 AD",
"969 م|969 AD",
"1171 م|1171 AD",
"1517 م|1517 AD",
212
],
[
"h",
"الفاطميين دخلوا مصر سنة كام؟",
"In what year did the Fatimids conquer Egypt?",
"969 م|969 AD",
"641 م|641 AD",
"1250 م|1250 AD",
"1798 م|1798 AD",
213
],
[
"h",
"المماليك سيطروا على الحكم حوالي سنة كام؟",
"Around what year did the Mamluks take power?",
"1250|1250",
"1171|1171",
"1517|1517",
"1798|1798",
214
],
[
"h",
"السد القديم في أسوان اكتمل سنة كام؟",
"In which year was the Old Aswan Dam completed?",
"1902|1902",
"1889|1889",
"1920|1920",
"1936|1936",
215
],
[
"h",
"الخديوي إسماعيل بدأ حكمه سنة كام؟",
"In which year did Khedive Ismail's rule begin?",
"1863|1863",
"1848|1848",
"1879|1879",
"1854|1854",
216
],
[
"h",
"الثورة العرابية قامت سنة كام؟",
"In which year did the Urabi revolt take place?",
"1881|1881",
"1879|1879",
"1882|1882",
"1899|1899",
217
],
[
"h",
"الاضطهاد الروماني للمسيحيين وصل قمته سنة كام؟",
"When did Roman persecution of Christians peak?",
"303 م|303 AD",
"451 م|451 AD",
"641 م|641 AD",
"70 م|70 AD",
218
],
[
"h",
"الاحتلال البريطاني لمصر بدأ سنة كام؟",
"When did the British occupation of Egypt begin?",
"1882|1882",
"1869|1869",
"1914|1914",
"1922|1922",
219
],
[
"h",
"في أي سنة بقت مصر ولاية رومانية؟",
"In which year did Egypt become a Roman province?",
"30 ق.م|30 BC",
"31 ق.م|31 BC",
"47 ق.م|47 BC",
"14 م|14 AD",
220
],
[
"h",
"في أي يوم اتشال محمد مرسي من الحكم؟",
"On what day was Mohamed Morsi removed from power?",
"3 يوليو 2013|3 July 2013",
"30 يونيو 2013|30 June 2013",
"11 فبراير 2011|11 February 2011",
"18 يناير 2014|18 January 2014",
221
],
[
"h",
"الإسكندر الأكبر دخل مصر سنة كام؟",
"In what year did Alexander the Great enter Egypt?",
"332 ق.م|332 BC",
"525 ق.م|525 BC",
"30 ق.م|30 BC",
"641 م|641 AD",
222
],
[
"h",
"معبد هيبس اتبنى حوالي سنة كام قبل الميلاد؟",
"Around what year BC was the Temple of Hibis built?",
"500 ق.م|500 BC",
"300 ق.م|300 BC",
"1000 ق.م|1000 BC",
"700 م|700 AD",
223
],
[
"h",
"محمد علي اتولى حكم مصر سنة كام؟",
"In what year did Muhammad Ali take power in Egypt?",
"1805|1805",
"1798|1798",
"1848|1848",
"1882|1882",
224
],
[
"h",
"في أي سنة انفصلت سوريا عن الوحدة مع مصر؟",
"In which year did Syria leave the union with Egypt?",
"1961|1961",
"1958|1958",
"1963|1963",
"1967|1967",
225
],
[
"h",
"الحملة الفرنسية على مصر انتهت سنة كام؟",
"In which year did the French campaign in Egypt end?",
"1801|1801",
"1798|1798",
"1805|1805",
"1811|1811",
226
],
[
"h",
"وادي الحيتان دخل قايمة اليونسكو سنة كام؟",
"In what year did Wadi El Hitan join the UNESCO list?",
"2005|2005",
"1995|1995",
"2010|2010",
"1985|1985",
227
],
[
"h",
"معبد الوحي في سيوة اتبنى حوالي سنة كام؟",
"Around what year was the Oracle Temple at Siwa built?",
"570 ق.م|570 BC",
"330 ق.م|330 BC",
"100 م|100 AD",
"800 ق.م|800 BC",
228
],
[
"h",
"في أي سنة رجعت سيناء كاملة لمصر؟",
"In which year was the whole of Sinai back with Egypt?",
"1982|1982",
"1979|1979",
"1975|1975",
"1989|1989",
229
],
[
"h",
"السد العالي بدأ بناؤه سنة كام؟",
"In which year did construction of the High Dam begin?",
"1960|1960",
"1956|1956",
"1964|1964",
"1970|1970",
230
],
[
"h",
"أقدم مبنى حجري كامل في التاريخ موجود فين؟",
"Where is the oldest complete stone building in history?",
"هرم زوسر المدرج في سقارة|Djoser's Step Pyramid at Saqqara",
"الهرم الأكبر في الجيزة|The Great Pyramid at Giza",
"معبد الكرنك|Karnak Temple",
"معبد فيلة|Philae Temple",
231
],
[
"h",
"في أي سنة اتوقعت معاهدة السلام بين مصر وإسرائيل؟",
"In which year was the Egypt-Israel peace treaty signed?",
"1979|1979",
"1973|1973",
"1978|1978",
"1981|1981",
232
],
[
"h",
"في أي سنة اكتمل الفتح العربي لمصر؟",
"In which year was the Arab conquest of Egypt completed?",
"642|642",
"639|639",
"645|645",
"656|656",
233
],
[
"h",
"مقابر تانيس الملكية السليمة اتكشفت سنة كام؟",
"In what year were the intact royal tombs at Tanis found?",
"1939|1939",
"1922|1922",
"1900|1900",
"1954|1954",
234
],
[
"h",
"معاهدة السلام بين مصر وإسرائيل اتوقعت في شهر إيه؟",
"In which month was the Egypt-Israel peace treaty signed?",
"مارس 1979|March 1979",
"سبتمبر 1978|September 1978",
"مايو 1980|May 1980",
"يناير 1979|January 1979",
235
],
[
"h",
"العمارنة اتبنت سنة كام واتسابت سنة كام؟",
"Amarna was built in which year and abandoned in which year?",
"اتبنت 1346 ق.م واتسابت 1332 ق.م|Built 1346 BC, abandoned 1332 BC",
"اتبنت 1500 واتسابت 1450|Built 1500, abandoned 1450",
"اتبنت 1200 واتسابت 1100|Built 1200, abandoned 1100",
"اتبنت 1000 واتسابت 950|Built 1000, abandoned 950",
236
],
[
"h",
"في أي سنة نقل الفاطميين مقر الخلافة للقاهرة؟",
"In which year did the Fatimids move the caliphate to Cairo?",
"973|973",
"969|969",
"975|975",
"980|980",
237
],
[
"h",
"الجبنة في مصر القديمة اتلقت في جرار من سقارة بترجع لحوالي سنة كام ق.م؟",
"Cheese was found in Saqqara jars dating to about what year BC?",
"3000 ق.م|3000 BC",
"1000 ق.م|1000 BC",
"500 ق.م|500 BC",
"1500 م|1500 AD",
238
],
[
"h",
"معركتين العلمين في الحرب العالمية التانية كانوا سنة كام؟",
"The two El Alamein battles of WWII were fought in which years?",
"1942|1942",
"1939|1939",
"1945|1945",
"1948|1948",
239
],
[
"h",
"في أي سنة استقلت مصر استقلال شكلي عن بريطانيا؟",
"In which year did Egypt gain nominal independence from Britain?",
"1922|1922",
"1882|1882",
"1936|1936",
"1952|1952",
240
],
[
"h",
"القوات البريطانية سلمت منطقة القناة في أي تاريخ؟",
"When did British forces complete their withdrawal from the canal zone?",
"13 يونيو 1956|13 June 1956",
"26 يوليو 1956|26 July 1956",
"23 يوليو 1952|23 July 1952",
"1 يناير 1955|1 January 1955",
241
],
[
"h",
"مين الرئيس اللي حكم مصر من 1981 لـ 2011؟",
"Who was president of Egypt from 1981 to 2011?",
"حسني مبارك|Hosni Mubarak",
"أنور السادات|Anwar Sadat",
"جمال عبد الناصر|Gamal Abdel Nasser",
"عدلي منصور|Adly Mansour",
242
],
[
"h",
"لحد أي سنة فضلت مصر معروفة رسميًا باسم الجمهورية العربية المتحدة؟",
"Until which year was Egypt still officially known as the United Arab Republic?",
"1971|1971",
"1961|1961",
"1967|1967",
"1975|1975",
243
],
[
"h",
"مين الأسرة النوبية اللي حكمت مصر في الأسرة 25؟",
"Which Nubian dynasty ruled Egypt as the 25th Dynasty?",
"الكوشيين|The Kushites",
"الليبين|The Libyans",
"الهكسوس|The Hyksos",
"الآشوريين|The Assyrians",
244
],
[
"h",
"إيه الدولة اللي حكمت مصر من 868 على إيد أحمد بن طولون؟",
"Which dynasty ruled Egypt from 868 under Ahmad ibn Tulun?",
"الطولونيين|The Tulunids",
"الإخشيديين|The Ikhshidids",
"الفاطميين|The Fatimids",
"الأيوبيين|The Ayyubids",
245
],
[
"h",
"مين أول رئيس لمصر بعد ثورة 1952؟",
"Who was Egypt's first president after the 1952 revolution?",
"محمد نجيب|Muhammad Naguib",
"جمال عبد الناصر|Gamal Abdel Nasser",
"أنور السادات|Anwar Sadat",
"حسني مبارك|Hosni Mubarak",
246
],
[
"h",
"مين اللي قاد وفد 1919 وطالب باستقلال مصر؟",
"Who led the 1919 delegation that demanded Egypt's independence?",
"سعد زغلول|Saad Zaghloul",
"عدلي يكن|Adly Yakan",
"حسين رشدي|Hussein Rushdi",
"مصطفى النحاس|Mustafa el-Nahhas",
247
],
[
"h",
"إيه الجامع اللي بناه السلطان حسن في القاهرة في القرن 14؟",
"Which Cairo mosque was built by Sultan Hassan in the 14th century?",
"جامع السلطان حسن|The Sultan Hassan Mosque",
"جامع المؤيد|The Al-Muayyad Mosque",
"جامع قايتباي|The Qaitbay Mosque",
"جامع الأزهر|Al-Azhar Mosque",
248
],
[
"h",
"إيه اسم تنظيم الضباط اللي قاد ثورة 1952؟",
"What was the name of the officers' group that led the 1952 revolution?",
"الضباط الأحرار|The Free Officers",
"الجمعية الوطنية|The National Assembly",
"حرس مصر|The Egyptian Guard",
"الاتحاد الاشتراكي|The Socialist Union",
249
],
[
"h",
"الطاعون الأسود في القرن الـ14 قتل حوالي كام في المية من السكان؟",
"The 14th century Black Death killed roughly what share of the population?",
"40%|40%",
"5%|5%",
"80%|80%",
"20%|20%",
250
],
[
"h",
"إيه اسم أول مترو أنفاق في أفريقيا وسنة افتتاحه؟",
"Which was Africa's first metro and when did it open?",
"مترو القاهرة 1987|The Cairo Metro, 1987",
"مترو القاهرة 1999|The Cairo Metro, 1999",
"ترام الإسكندرية 1860|The Alexandria tram, 1860",
"مترو الجيزة 2005|The Giza metro, 2005",
251
],
[
"h",
"إيه القناة اللي اتفتحت سنة 1869؟",
"Which canal opened in 1869?",
"قناة السويس|The Suez Canal",
"قناة بنما|The Panama Canal",
"قناة كورنث|The Corinth Canal",
"قناة كيل|The Kiel Canal",
252
],
[
"h",
"مين اللي أسس الأسرة 19؟",
"Who founded the 19th Dynasty?",
"رمسيس الأول|Ramesses I",
"سيتي الأول|Seti I",
"رمسيس التاني|Ramesses II",
"حورمحب|Horemheb",
253
],
[
"h",
"إيه الحرب اللي دخلتها مصر سنة 1948؟",
"Which war did Egypt enter in 1948?",
"حرب فلسطين|The 1948 Arab-Israeli war",
"حرب السويس|The Suez war",
"حرب 1967|The 1967 war",
"حرب اليمن|The Yemen war",
254
],
[
"h",
"إيه الإمبراطورية اللي ضمت مصر سنة 1517؟",
"Which empire annexed Egypt in 1517?",
"العثمانية|The Ottoman Empire",
"البرتغالية|The Portuguese Empire",
"البريطانية|The British Empire",
"الفرنسية|The French Empire",
255
],
[
"h",
"إيه الثورة اللي قامت سنة 1919؟",
"What was the 1919 uprising against?",
"الحكم البريطاني|British rule",
"الحكم العثماني|Ottoman rule",
"الحملة الفرنسية|The French campaign",
"حكم المماليك|Mamluk rule",
256
],
[
"h",
"حرب 1967 بدأت في أي يوم؟",
"On what day did the 1967 war begin?",
"5 يونيو|5 June",
"6 أكتوبر|6 October",
"15 مايو|15 May",
"11 يونيو|11 June",
257
],
[
"h",
"مين الملك اللي مسك الحكم سنة 1936؟",
"Which king took the throne in 1936?",
"فاروق|Farouk",
"فؤاد الأول|Fuad I",
"عباس حلمي التاني|Abbas Hilmi II",
"أحمد فؤاد التاني|Fuad II",
258
],
[
"h",
"إيه الحرب اللي خسرت فيها مصر سيناء سنة 1967؟",
"Which war cost Egypt Sinai in 1967?",
"حرب 1967|The 1967 war",
"حرب 1973|The 1973 war",
"حرب الاستنزاف|The War of Attrition",
"حرب 1956|The 1956 war",
259
],
[
"h",
"مين الرئيس اللي انتخب سنة 2014؟",
"Which president was elected in 2014?",
"عبد الفتاح السيسي|Abdel Fattah el-Sisi",
"محمد مرسي|Mohamed Morsi",
"عدلي منصور|Adly Mansour",
"أحمد شفيق|Ahmed Shafik",
260
],
[
"h",
"إيه الدولة اللي احتلت مصر سنة 1882؟",
"Which country occupied Egypt in 1882?",
"بريطانيا|Britain",
"فرنسا|France",
"إيطاليا|Italy",
"الدولة العثمانية|The Ottoman Empire",
261
],
[
"h",
"مين الدول اللي هاجمت مصر سنة 1956؟",
"Which countries attacked Egypt in 1956?",
"بريطانيا وفرنسا وإسرائيل|Britain, France and Israel",
"بريطانيا وأمريكا|Britain and the US",
"فرنسا وإيطاليا|France and Italy",
"إسرائيل وأمريكا|Israel and the US",
262
],
[
"h",
"إيه السد اللي اكتمل سنة 1970 في أسوان؟",
"Which dam was completed at Aswan in 1970?",
"السد العالي|The Aswan High Dam",
"السد القديم|The Old Aswan Dam",
"سد قناطر الخيرية|The Delta Barrage",
"سد وادي الريان|Wadi El Rayan dam",
263
],
[
"h",
"حجر رشيد اتلقي فين سنة 1799؟",
"Where was the Rosetta Stone found in 1799?",
"في قلعة جوليان جنب رشيد|At Fort Julien near Rosetta",
"في الأقصر|At Luxor",
"في سقارة|At Saqqara",
"في أسوان|At Aswan",
264
],
[
"h",
"مين القائد الفرنسي اللي دخل مصر سنة 1798؟",
"Which French leader invaded Egypt in 1798?",
"نابليون بونابرت|Napoleon Bonaparte",
"لويس التاسع|Louis IX",
"كليبر|Kleber",
"دي مينو|Menou",
265
],
[
"h",
"مين آخر ملوك الأسرة 18؟",
"Who was the last king of the 18th Dynasty?",
"حورمحب|Horemheb",
"توت عنخ آمون|Tutankhamun",
"آي|Ay",
"أخناتون|Akhenaten",
266
],
[
"h",
"مين السلطان المملوكي اللي فتح عكا سنة 1291؟",
"Which Mamluk sultan captured Acre in 1291?",
"الأشرف خليل|Al-Ashraf Khalil",
"قلاوون|Qalawun",
"الناصر محمد|Al-Nasir Muhammad",
"حسن|Hassan",
267
],
[
"h",
"إيه الوحدة اللي جمعت مصر وسوريا سنة 1958؟",
"Which union joined Egypt and Syria in 1958?",
"الجمهورية العربية المتحدة|The United Arab Republic",
"اتحاد المغرب العربي|The Arab Maghreb Union",
"جامعة الدول العربية|The Arab League",
"الوحدة العربية الهاشمية|The Hashemite union",
268
],
[
"h",
"في أي يوم بدأت حرب أكتوبر 1973؟",
"On what day did the October 1973 war begin?",
"6 أكتوبر|6 October",
"5 يونيو|5 June",
"23 يوليو|23 July",
"10 رمضان|10 Ramadan",
269
],
[
"h",
"مين السلطان العثماني اللي ضم مصر سنة 1517؟",
"Which Ottoman sultan annexed Egypt in 1517?",
"سليم الأول|Selim I",
"سليمان القانوني|Suleiman the Magnificent",
"بايزيد التاني|Bayezid II",
"مراد الثالث|Murad III",
270
],
[
"h",
"مين القائد العربي اللي فتح مصر سنة 641؟",
"Which Arab commander conquered Egypt in 641?",
"عمرو بن العاص|Amr ibn al-As",
"خالد بن الوليد|Khalid ibn al-Walid",
"سعد بن أبي وقاص|Saad ibn Abi Waqqas",
"عقبة بن نافع|Uqba ibn Nafi",
271
],
[
"h",
"مين الملك الفارسي اللي غزا مصر سنة 525 ق.م؟",
"Which Persian king conquered Egypt in 525 BC?",
"قمبيز التاني|Cambyses II",
"داريوس الأول|Darius I",
"خشايارشا|Xerxes",
"أردشير|Artaxerxes",
272
],
[
"h",
"إيه المتحف اللي اتبنى سنة 1902 في التحرير؟",
"Which museum building opened on Tahrir in 1902?",
"المتحف المصري|The Egyptian Museum",
"المتحف القبطي|The Coptic Museum",
"متحف الفن الإسلامي|The Museum of Islamic Art",
"المتحف الحربي|The Military Museum",
273
],
[
"h",
"إيه اللي اتعمل في مصر سنة 1914 مع بريطانيا؟",
"What happened between Egypt and Britain in 1914?",
"بريطانيا فرضت الحماية على مصر|Britain declared a protectorate over Egypt",
"اتفاقية استقلال|An independence agreement",
"انسحاب بريطاني|A British withdrawal",
"اتفاقية قناة|A canal agreement",
274
],
[
"h",
"الدير الأبيض في سوهاج أسسه مين سنة 442؟",
"Who founded the White Monastery in Sohag in 442?",
"بيجول|Pigol",
"شنودة|Shenoute",
"الأنبا أنطونيوس|Saint Anthony",
"الأنبا بولا|Saint Paul",
275
],
[
"h",
"إيه المذبحة اللي عملها محمد علي للمماليك سنة 1811؟",
"What did Muhammad Ali do to the Mamluks in 1811?",
"مذبحة القلعة|The Citadel massacre",
"معركة الأهرام|The Battle of the Pyramids",
"حصار عكا|The siege of Acre",
"مذبحة المنصورة|The Mansoura massacre",
276
],
[
"h",
"في أي تاريخ قامت ثورة 1952؟",
"On what date did the 1952 revolution take place?",
"23 يوليو|23 July",
"26 يوليو|26 July",
"18 يونيو|18 June",
"1 مايو|1 May",
277
],
[
"h",
"إيه المجمع الكنسي اللي حدد قانون الإيمان سنة 325؟",
"Which church council set the Nicene Creed in 325?",
"مجمع نيقية|The Council of Nicaea",
"مجمع خلقيدونية|The Council of Chalcedon",
"مجمع أفسس|The Council of Ephesus",
"مجمع القسطنطينية|The Council of Constantinople",
278
],
[
"h",
"المماليك حكموا مصر من سنة 1250 لحد سنة كام؟",
"The Mamluks ruled Egypt from 1250 until which year?",
"1517|1517",
"1453|1453",
"1492|1492",
"1600|1600",
279
],
[
"h",
"مين ملك الفراعنة اللي اكتشف هوارد كارتر مقبرته سنة 1922؟",
"Which pharaoh's tomb did Howard Carter find in 1922?",
"توت عنخ آمون|Tutankhamun",
"رمسيس التاني|Ramesses II",
"تحتمس التالت|Thutmose III",
"سيتي الأول|Seti I",
280
],
[
"h",
"محمد علي حكم مصر من 1805 لحد سنة كام؟",
"Muhammad Ali ruled Egypt from 1805 until which year?",
"1848|1848",
"1839|1839",
"1854|1854",
"1863|1863",
281
],
[
"h",
"معركة المنصورة سنة 1250 كانت ضد مين؟",
"The 1250 Battle of Mansoura was fought against whom?",
"لويس التاسع ملك فرنسا|Louis IX of France",
"الإنجليز|The English",
"العثمانيين|The Ottomans",
"المغول|The Mongols",
282
],
[
"h",
"إيه الهيئة اللي أنشأتها مصر سنة 1956 لإدارة القناة؟",
"Which body did Egypt create in 1956 to run the canal?",
"هيئة قناة السويس|The Suez Canal Authority",
"شركة القناة العالمية|The Universal Canal Company",
"ميناء بورسعيد|The Port Said authority",
"المؤسسة البحرية|The Maritime Foundation",
283
],
[
"h",
"إيه المعركة البحرية اللي دمرت الأسطول الفرنسي سنة 1798؟",
"Which naval battle destroyed the French fleet in 1798?",
"معركة النيل (أبو قير)|The Battle of the Nile (Aboukir Bay)",
"معركة طرابلس|Battle of Tripoli",
"معركة نافارين|Battle of Navarino",
"معركة العلمين|Battle of El Alamein",
284
],
[
"h",
"إيه اللي حصل بعد تأميم القناة سنة 1956؟",
"What followed the nationalisation of the canal in 1956?",
"عدوان ثلاثي على مصر|A tripartite attack on Egypt",
"اتفاقية سلام|A peace agreement",
"وحدة مع السودان|A union with Sudan",
"انسحاب بريطانيا من السودان|Britain leaving Sudan",
285
],
[
"h",
"الجيش المصري دخل حرب فلسطين في شهر إيه سنة 1948؟",
"In which month did the Egyptian army enter the 1948 war?",
"مايو|May",
"يناير|January",
"أكتوبر|October",
"مارس|March",
286
],
[
"h",
"إيه اللي حصل للأسطول المصري في نافارين سنة 1827؟",
"What happened to the Egyptian fleet at Navarino in 1827?",
"اتدمر|It was destroyed",
"كسب معركة|It won a battle",
"انسحب من غير خسائر|It withdrew unharmed",
"اتحتجز|It was impounded",
287
],
[
"h",
"الجمهورية العربية المتحدة كانت اتحاد بين مصر ومين سنة 1958؟",
"The United Arab Republic of 1958 united Egypt with whom?",
"سوريا|Syria",
"ليبيا|Libya",
"السودان|Sudan",
"العراق|Iraq",
288
],
[
"h",
"إيه الاتفاق اللي رعته أمريكا سنة 1978 ومهد لمعاهدة السلام؟",
"Which US-brokered accords in 1978 led to the peace treaty?",
"كامب ديفيد|The Camp David Accords",
"اتفاقية أوسلو|The Oslo Accords",
"اتفاقية واشنطن|The Washington Agreement",
"مؤتمر مدريد|The Madrid Conference",
289
],
[
"h",
"إيه المعاهدة اللي نظمت وجود بريطانيا في مصر سنة 1936؟",
"Which treaty regulated Britain's presence in Egypt in 1936?",
"المعاهدة Anglo-Egyptian Treaty|The Anglo-Egyptian Treaty",
"معاهدة 1922|The 1922 treaty",
"اتفاقية السودان|The Sudan agreement",
"معاهدة لوزان|The Treaty of Lausanne",
290
],
[
"h",
"إيه المعركة اللي حسمت الاحتلال البريطاني لمصر سنة 1882؟",
"Which battle sealed the British occupation of Egypt in 1882?",
"التل الكبير|Tel el-Kebir",
"كفر الدوار|Kafr El Dawwar",
"القصاصين|El Qassasin",
"دنشواي|Denshawai",
291
],
[
"h",
"تأميم القناة سنة 1956 اتزامن مع إغلاق مضيق إيه؟",
"The 1956 nationalisation came with the closure of which strait?",
"تيران|Tiran",
"جبل طارق|Gibraltar",
"البوسفور|The Bosphorus",
"هرمز|Hormuz",
292
],
[
"h",
"فنار بورسعيد من سنة 1869 كان أول مبنى في العالم بإيه؟",
"The 1869 Port Said lighthouse was the world's first building in what?",
"الخرسانة المسلحة|Reinforced concrete",
"الحديد الصلب|Steel",
"الزجاج|Glass",
"الألومنيوم|Aluminium",
293
],
[
"h",
"إيه المعركة اللي كسبها تحتمس التالت سنة 1457 ق.م وثبّت بيها نفوذه في الشام؟",
"Which battle did Thutmose III win in 1457 BC, securing his hold on the Levant?",
"معركة مجدو|The Battle of Megiddo",
"معركة قادش|The Battle of Kadesh",
"معركة حماة|The Battle of Hamath",
"معركة يافا|The Battle of Jaffa",
294
],
[
"h",
"إيه المنظمة العربية اللي مصر كانت من مؤسسيها سنة 1945 ومقرها القاهرة؟",
"Which Arab organisation did Egypt co-found in 1945, with its headquarters in Cairo?",
"جامعة الدول العربية|The Arab League",
"منظمة التعاون الإسلامي|The OIC",
"مجلس التعاون الخليجي|The Gulf Cooperation Council",
"اتحاد المغرب العربي|The Arab Maghreb Union",
295
],
[
"h",
"إيه الدولة اللي أسست القاهرة سنة 969؟",
"Which dynasty founded Cairo in 969?",
"الفاطميين|The Fatimids",
"الأيوبيين|The Ayyubids",
"المماليك|The Mamluks",
"الأمويين|The Umayyads",
296
],
[
"h",
"مين اللي أنهى الدولة الفاطمية سنة 1171؟",
"Who ended the Fatimid state in 1171?",
"صلاح الدين|Saladin",
"بيبرس|Baibars",
"قطز|Qutuz",
"نور الدين|Nur al-Din",
297
],
[
"h",
"مين اللي وقف زحف المغول في عين جالوت سنة 1260؟",
"Who stopped the Mongol advance at Ain Jalut in 1260?",
"المماليك|The Mamluks",
"الأيوبيين|The Ayyubids",
"العثمانيين|The Ottomans",
"الفاطميين|The Fatimids",
298
],
[
"h",
"إيه الدولة اللي جت من تونس ودخلت مصر سنة 969؟",
"Which dynasty came from Tunisia and entered Egypt in 969?",
"الفاطميين|The Fatimids",
"الأمويين|The Umayyads",
"العباسيين|The Abbasids",
"المرابطين|The Almoravids",
299
],
[
"h",
"إيه اسم خط التحصينات الإسرائيلي على الضفة الشرقية للقناة سنة 1973؟",
"What was the name of the Israeli fortification line on the canal's east bank in 1973?",
"خط بارليف|The Bar Lev Line",
"خط ماجينو|The Maginot Line",
"خط سيجفريد|The Siegfried Line",
"خط غور|The Gur Line",
300
]
]
};

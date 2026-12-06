/* firsthour.js — أول ساعة بعد الهبوط / First hour after landing */
(function () {
  if (window.__m2landing) return; window.__m2landing = 1;

  var AR_DATA = {"feature": "first_hour_after_landing", "version": "1.1", "airport": "CAI", "verified": "2026-12-06", "offline_ready": true, "rate_usd_egp": {"buy": 53.87, "sell": 53.97, "date": "2026-12-03", "source": "Central Bank of Egypt"}, "title": "أول ساعة بعد الهبوط", "lead": "هبطت في مصر؟ اطمن، الموضوع أبسط مما سمعت. من باب الطيارة لباب الفندق خمس خطوات بالترتيب، من ساعة لساعتين ونص. مش محتاج حد يساعدك، ومش محتاج تدفع لحد أكتر من حقه.", "prep_title": "قبل ما تنزل من الطيارة", "prep": ["جواز سفر صالح ٦ شهور على الأقل بعد وصولك، وفيه صفحة فاضية.", "٣٠ دولار كاش ورق نضيف، يفضل ٦ ورقات من فئة ٥ و١٠ دولار.", "عنوان فندقك الأول مكتوب، إنجليزي أو عربي.", "قلم صغير في شنطة اليد."], "steps": [{"id": "visa", "order": 1, "title": "التأشيرة", "minutes": "5-15", "cost": {"usd": 30, "egp": 1620}, "cost_label": "٣٠ دولار كاش", "where": "في صالة الوصول، على أكشاك البنوك اللي على الحيطة قبل كاونترات الجوازات. الأكشاك دي مكتوب عليها أسماء بنوك مش «مكتب تأشيرات»، وده اللي بيلخبط الناس. لو رحت طابور الجوازات الأول، الضابط هيرجعك تاني.", "do": ["اطلع الجواز والفلوس.", "ادفع ٣٠ دولار لكل شخص. الأطفال بنفس السعر، وكل طفل بجوازه.", "خد الاستيكر وحطه في صفحة فاضية في الجواز.", "خد الإيصال واحتفظ بيه، وصوّر صفحة التأشيرة بالموبايل."], "options": [{"type": "sticker", "name": "ستيكر من كشك البنك في المطار", "usd": 30, "note": "دخول واحد، إقامة لحد ٣٠ يوم. الأرخص والأسرع لو معاك دولارات."}, {"type": "digital_qr", "name": "تأشيرة ديجيتال QR", "usd": 36, "note": "بالكارت، مطار القاهرة بس، شغالة من ١ أغسطس ٢٠٢٦. من ماكينة أو أب أو الموقع."}, {"type": "evisa_single", "name": "إي-فيزا دخول واحد من النت", "usd": 30, "note": "من البوابة الرسمية visa2egypt.gov.eg. قدم قبلها ٧ أيام على الأقل، وصالحة للدخول ٣ شهور."}, {"type": "evisa_multiple", "name": "إي-فيزا متعدد الدخول", "usd": 65, "note": "لو هترجع مصر أكتر من مرة."}, {"type": "sinai_stamp", "name": "ختم سينا المجاني", "usd": 0, "note": "لحد ١٥ يوم، ولسهولة جنوب سينا بس: شرم ودهب ونويبع وطابا. أي خروج من جنوب سينا محتاج تأشيرة كاملة."}], "warnings": ["ادفع في الكشك بس. أي حد في الصالة يقولك إنه هيخلصلك التأشيرة بياخد أكتر من ٣٠ دولار. لو حد ضايقك، فيه شرطة سياحية في صالة الشنط وعند مكتب المعلومات.", "الكاش هو الأضمن. ماكينات الكارت بتفشل أحيانًا.", "خد ورق دولار نضيف من غير قطع أو لزق، والفكة الصغيرة بتوفر وقت."], "fee_change": "من ١ يناير ٢٠٢٧ الرسم بيبقى ٣٣ دولار بدل ٣٠. القرار صادر من مجلس الوزراء في ١٣ أغسطس ٢٠٢٦، ومنشور في الكتاب الدوري ١٧٣ لسنة ٢٠٢٦ لغرفة شركات السياحة، ومؤكد في تنويه السفارة التشيكية بالقاهرة في ٢٤ نوفمبر ٢٠٢٦. في مطار القاهرة التأشيرة الديجيتال بتبقى ٣٩ دولار. الإي-فيزا لسه ٣٠ و٦٥ دولار."}, {"id": "passport", "order": 2, "title": "الجوازات والشنط والجمارك", "minutes": "20-60", "cost": {"usd": 0, "egp": 0}, "do": ["اقف في طابور الجوازات. الضابط بيبص على الاستيكر والجواز ويسأل سؤالين: مدة الإقامة، وعنوانك.", "استلم شنطك، وبعدها الجمارك من البوابة الخضراء لو مش معاك حاجة تستاهل تصريح.", "خلي الجواز وبطاقة الطيارة في إيدك لحد ما تخرج من المنطقة الأمنية."], "note": "مسافر نزل من رحلة باريس مسائية خد ٢٠ دقيقة في التأشيرة و١٥ في الجوازات و٢٠ للشنط والجمارك، يعني حوالي ساعة من باب الطيارة لباب الخروج. في أوقات ذروة الرحلات خد ساعة ونص.", "warn": "متسيبش حد يشيل شنطتك. اللي بيشيل من غير ما تطلب بيطلب بقشيش كبير."}, {"id": "money", "order": 3, "title": "الصرافة", "minutes": "5-10", "cost": {"usd": 0, "egp": [2000, 8000]}, "cost_label": "اسحب ٢٠٠٠–٨٠٠٠ جنيه في المرة", "rate_note": "١ دولار = ٥٣.٨٧ جنيه شراء و٥٣.٩٧ بيع (البنك المركزي، ٣ ديسمبر ٢٠٢٦)، يعني حوالين ٥٤ جنيه. أي عرض حوالين ٥٤ معقول. لو حد بيديك ٤٥ أو ٤٨ جنيه للدولار، ده مش سعر.", "do": ["اسحب من ماكينة ATM لبنك كبير جوه الصالة: بنك مصر أو الأهلي أو CIB. أحسن سعر، ومعظم ماكينات البنوك مش بتاخد عمولة على الكارت الأجنبي.", "اسحب مرة واحدة كبيرة بدل خمس مرات صغيرة.", "لو الشاشة سألت تحاسب بعملتك ولا بالجنيه، اختار الجنيه المصري."], "avoid": ["ماكينات ATM المستقلة وأجهزة الفنادق: عمولة ممكن توصل ٢٠٠ جنيه للسحبة.", "أي حد في الشارع يعرض سعر أحسن من البنك.", "صرافة مبلغ كبير في كشك المطار. سعر المطار عادة أضعف من البنوك في المدينة."], "limits": ["الحد المسموح بيه من الجنيه المصري دخول وخروج ٥٠٠٠ جنيه.", "لو معاك ١٠٠٠٠ دولار أو أكتر لازم تصرح بيهم."], "note": "فك ورقة ١٠٠ أو ٢٠٠ جنيه في الاستقبال أو سوبر ماركت. الفكة الصغيرة بتحل أغلب المشاكل اليومية."}, {"id": "sim", "order": 4, "title": "خط الموبايل", "minutes": "10-20", "cost": {"usd": [2, 11], "egp": [100, 600]}, "cost_label": "١٠٠–٦٠٠ جنيه حسب الباقة", "where": "مطار القاهرة: ڤودافون في صالة ١ وصالة ٣ بعد الجمارك، أورانج في صالة ٢، وe& وWE عندهم كونترات في صالة ٣. الأكشاك دي رسمية وبتسجّل الشريحة بجوازك.", "operators": [{"name": "WE", "plans": [{"data_gb": 5, "minutes": 60, "price_egp": 100}, {"data_gb": 20, "minutes": 120, "price_egp": 300}]}, {"name": "e&", "plans": [{"data_gb": 7, "minutes": 100, "price_egp": 200}, {"data_gb": 12, "minutes": 250, "price_egp": 300}, {"data_gb": 25, "minutes": 250, "price_egp": 450}, {"data_gb": 40, "minutes": 400, "price_egp": 600}]}], "airport_paid_reported": {"date": "2026-09-29", "terminal": "T3", "plans": [{"operator": "Vodafone", "data_gb": 5, "price_egp": 230}, {"operator": "Vodafone", "data_gb": 9, "price_egp": 316}, {"operator": "Vodafone", "data_gb": 21, "price_egp": 558}, {"operator": "Orange", "data_gb": 12.7, "price_egp": 395}, {"operator": "Orange", "data_gb": 57, "price_egp": 559}]}, "difference": "في القاهرة والمحافظات كلهم شغالين كويس. بره المدن وعلى الطرق الطويلة الناس بتقول ڤودافون وWE أحسن شوية، وأورانج أسعارها كويسة في العروض. مفيش شركة أحسن مطلقًا.", "do": ["ادخل الكشك بجوازك.", "اسأل على أرخص باقة تكفي ٥–١٠ أيام، مش أكبر باقة.", "خلي الموظف يركّب الشريحة ويجرب النت قدامك قبل ما تمشي."], "alt": "لو مش عايز تقف في طابور: اشترِ eSIM قبل السفر. أغلى شوية في الجيجا، بس النت يشتغل أول ما تنزل."}, {"id": "taxi", "order": 5, "title": "التاكسي والمواصلات", "minutes": "30-60", "cost": {"usd": [3, 6], "egp": [150, 300]}, "cost_label": "١٥٠–٣٠٠ جنيه لوسط البلد", "distance_km": 20.2, "time_note": "من المطار لوسط البلد حوالي ٢٠ كم. من غير زحمة ١٩ دقيقة، في الأحوال العادية ٣٠–٤٥ دقيقة، وفي الزحمة ساعة أو أكتر.", "options": [{"type": "app", "name": "أوبر أو كريم", "egp": [150, 300], "note": "السعر ثابت في الأب قبل الرحلة ومفيش فصال. الالتقاء: صالة ١ هول ١ أو ٣، صالة ٢ بوابة ٧، صالة ٣ مساحة B6 في الجراج."}, {"type": "white_taxi", "name": "تاكسي أبيض", "egp": [150, 200], "note": "بالعداد. تعريفة القاهرة الرسمية (مارس ٢٠٢٦): ١٥ جنيه فتح العداد شاملة أول كيلو، وبعدها ٤ جنيه لكل كيلو. اطلب العداد يتفتح قبل ما تتحرك."}, {"type": "old_taxi", "name": "تاكسي أسود أو أبيض قديم", "egp": null, "note": "من غير عداد. اتفق على السعر بالجنيه قبل ما تركب."}, {"type": "limousine", "name": "ليموزين المطار", "egp": null, "note": "سعر ثابت حسب الفئة والمنطقة، من الكونترات. اطلبه مكتوب على ورقة قبل ما تدفع."}, {"type": "bus", "name": "باص المدينة", "egp": [5, 25], "note": "من محطة الباصات قدام صالة ١، ٥٠–١٢٠ دقيقة، ومش خيار بعد ١١ بالليل. محتاج شنطة خفيفة."}], "avoid": ["«العداد خربان»: انزل وخد عربية تانية.", "«الأوبر مش بيشتغل هنا»: بيشتغل.", "عروض التوصيل من اللي في الصالة.", "عربية مش مطابقة للي في الأب. طابق الاسم واللوحة قبل ما تفتح الباب."], "note": "خد فكة صغيرة للبقشيش، ٥–٢٠ جنيه مقبولة في العرف المحلي. ومفيش مترو للمطار: خط ٣ لسه تحت الدراسة."}, {"id": "hotel", "order": 6, "title": "الوصول للفندق", "minutes": "30-60", "cost": {"usd": 0, "egp": 0}, "time_note": "من المطار لوسط البلد ٣٠–٦٠ دقيقة، وللجيزة والأهرامات ٤٥–٩٠ دقيقة حسب الزحمة.", "do": ["راجع حجزك في الاستقبال، وصوّر ورقة التسجيل.", "حط الجواز والفلوس الزيادة والكروت في خزنة الأوضة.", "فك ورقة ١٠٠ جنيه لفكة صغيرة من الاستقبال.", "اسأل عن ميعاد الفطار وآخر ميعاد ليه، وعن باسورد الواي فاي.", "اطلب مياه شرب. مياه الحنفية مش للشرب.", "قولهم لو هتعمل تشيك أوت بدري أو عايز تسيب شنط بعد الخروج."], "note": "لو رحلتك هبطت الفجر، اسأل الفندق قبل السفر لو ينفع تدخل الأوضة بدري أو تسيب شنطك لحد ميعاد التشيك إن."}], "timeline_title": "الجدول الكامل (مثال: هبوط ٢ الظهر)", "timeline": [{"phase": "نزول من الطيارة والمشي للصالة", "minutes": "5-10", "clock": "2:10"}, {"phase": "كشك التأشيرة", "minutes": "5-15", "clock": "2:25"}, {"phase": "الجوازات", "minutes": "15-45", "clock": "3:10"}, {"phase": "الشنط والجمارك", "minutes": "20-40", "clock": "3:50"}, {"phase": "الصرافة", "minutes": "5-10", "clock": "4:00"}, {"phase": "خط الموبايل", "minutes": "10-20", "clock": "4:20"}, {"phase": "أوبر للفندق", "minutes": "30-60", "clock": "5:20"}], "total_time": "ساعة ونص لساعتين ونص من باب الطيارة لباب الفندق. في وقت الذروة زوّد ساعة.", "budget_title": "ميزانية أول ساعة، للشخص الواحد", "budget": [{"item": "التأشيرة", "usd": [30, 30], "egp": [1620, 1620]}, {"item": "خط الموبايل", "usd": [2, 11], "egp": [100, 600]}, {"item": "التاكسي أو الأوبر", "usd": [3, 6], "egp": [150, 300]}, {"item": "بقشيش وفكة", "usd": [1, 2], "egp": [50, 100]}], "budget_total": {"usd": [36, 49], "egp": [1920, 2620]}, "mistakes_title": "أخطاء شائعة", "mistakes": ["رحت طابور الجوازات قبل ما تشتري التأشيرة، فرجّعوك تاني. التأشيرة الأول.", "معاك كارت بس ومفيش دولارات كاش. خد ٣٠ دولار كاش على الأقل.", "صرفت مبلغ كبير في كشك المطار. اسحب من ماكينة بنك، واصرف مبلغ صغير بس في المطار.", "مشيت ورا حد في الصالة عرض توصيل رخيص. الأب أو التاكسي الأبيض بالعداد.", "قبلت سعر ثابت من غير ما تتأكد من العداد. العداد مفتوح، أو اتفق قبل الركوب.", "خدت أكبر باقة نت وإنت داخل ٤ أيام. أصغر باقة تكفي.", "دفعت فيزا QR في مطار القاهرة ورحت الغردقة أو شرم. الـ QR في القاهرة بس.", "خدت ختم سينا المجاني وبعدها عملت رحلة للقاهرة أو الأقصر. الختم ده جنوب سينا بس."], "problems_title": "لو حصلت مشكلة", "problems": [{"problem": "حد طلب منك فلوس زيادة أو ضايقك.", "fix": "فيه شرطة سياحية في صالة الشنط وعند مكتب المعلومات في المطار."}, {"problem": "ماكينة ATM بلعت الكارت.", "fix": "كلم البنك صاحب الماكينة على طول، وخلي معاك كارت تاني من شبكة مختلفة: فيزا وماستركارد."}, {"problem": "السواق طلب أكتر من السعر المتفق عليه.", "fix": "في الأب بلّغ من التطبيق. في التاكسي ادفع المتفق عليه بس، وبلّغ الشرطة السياحية لو حاول يوقفك."}, {"problem": "النت مش شغال بعد الشريحة.", "fix": "ارجع لكشك الشركة. أغلب المشاكل في إعدادات الشريحة وبتتظبط في دقايق."}], "other_airports_title": "الغردقة وشرم", "other_airports": [{"code": "HRG", "city": "الغردقة", "visa": "٣٠ دولار كاش من أكشاك البنوك قبل الجوازات. مفيش ختم سينا مجاني في الغردقة، ومفيش تأشيرة QR ديجيتال (القاهرة بس). الإي-فيزا من النت بنفس السعر ٣٠ دولار.", "transport": "المطار للمدينة ١٠–٢٥ دقيقة، والجونة وسهل حشيش وسوما باي من ٣٦ لـ ٤٤ دقيقة. مفيش تعريفة رسمية للتاكسي في مصر.", "fares": [{"to": "مركز الغردقة", "usd": [10, 15]}, {"to": "سهل حشيش", "usd": [15, 25]}, {"to": "الجونة", "usd": [25, 35]}, {"to": "ترانسفير محجوز مسبقًا", "eur": [15, 30]}], "tip": "أوبر وكريم موجودين على الورق في الغردقة، والتقارير متضاربة عن توفرهم في المطار، فاحجز ترانسفير من بلدك أو من الفندق. ولو هتاخد تاكسي اتفق على السعر قبل الركوب. ومطار الغردقة فيه صالتين متباعدين حوالي ١.٥ كم ومفيش باص بينهم، فاتأكد من صالتك وقولها للسواق.", "note_2027": "من ١ يوليو ٢٠٢٧ (حسب الجدول المعلن) الغردقة تتحول للتأشيرة الديجيتال، وتبقى ٣٩ دولار بعد إضافة رسوم خدمة ٦ دولارات."}, {"code": "SSH", "city": "شرم الشيخ", "visa": "لو هتقعد ١٥ يوم أو أقل في شرم أو دهب أو نويبع أو طابا، بتاخد ختم سينا مجاني على المطار. الختم ده مايغطيش القاهرة ولا الأقصر ولا الغردقة ولا راس محمد ولا سانت كاترين، وأي خروج من جنوب سينا محتاج تأشيرة كاملة بـ٣٠ دولار. راجع خطتك قبل ما تختار.", "transport": "مفيش أوبر ولا كريم في شرم حسب المصادر المتاحة. المسافة لنعمة باي حوالي ١٥ كم و١٦ دقيقة.", "fares": [{"to": "نعمة باي، تاكسي", "egp": [150, 700], "note": "المصادر متضاربة: ١٥٠–٢٥٠ جنيه في دليل سبتمبر ٢٠٢٥، و٤٠٠–٧٠٠ جنيه في كشك بسعر ثابت في دليل يوليو ٢٠٢٦."}, {"to": "ترانسفير محجوز مسبقًا", "usd": [8, 25]}], "tip": "في شرم بالتحديد احجز ترانسفير من بلدك قبل السفر. الفرق بين الأسعار المبلّغة تلات أضعاف، والسعر الثابت قبل السفر بيحل الموضوع.", "note_2027": "موعد تحول شرم للتأشيرة الديجيتال لسه ما اتحددش في الجدول المعلن."}], "visa_rollout_title": "جدول تحول المطارات للتأشيرة الديجيتال (معلن، ومحتاج متابعة)", "visa_rollout": [{"airport": "القاهرة", "date": "2026-08-01", "status": "شغال"}, {"airport": "سفنكس والإسكندرية", "date": "2027-03-01", "status": "معلن"}, {"airport": "العلمين ومرسى مطروح", "date": "2027-05-01", "status": "معلن"}, {"airport": "الغردقة", "date": "2027-07-01", "status": "معلن"}, {"airport": "مرسى علم", "date": "2027-09-01", "status": "معلن"}, {"airport": "الأقصر وأسوان", "date": "2027-10-01", "status": "معلن"}, {"airport": "شرم الشيخ", "date": null, "status": "لسه ما اتحددش"}], "visa_rollout_note": "لما المنظومة الجديدة تبدأ في أي مطار، ملصق التأشيرة الورقي بيتوقف وبيتحل محله ملصق مميكن بـ QR، وبتتضاف رسوم خدمة ٦ دولارات. رمز الـ QR صالح ٧ أيام من إصداره.", "sources_title": "المصادر", "sources": [{"n": 1, "name": "GOV.UK, Egypt entry requirements", "url": "https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements", "used_for": "تأشيرة الوصول ٣٠ دولار كاش من أكشاك قبل الجوازات، QR ديجيتال ٣٦ دولار بالكارت في القاهرة من ١ أغسطس ٢٠٢٦، ختم سينا المجاني، جواز صالح ٦ شهور، متشتريش من وسيط، شرطة سياحية", "checked": "2026-12-06"}, {"n": 2, "name": "Egypt e-Visa portal (official)", "url": "https://visa2egypt.gov.eg/eVisa/FAQ", "used_for": "رسم الإي-فيزا: ٣٠ دولار دخول واحد و٦٥ دولار متعدد", "checked": "2026-12-06"}, {"n": 3, "name": "Experience Egypt, Egyptian Tourism Authority", "url": "https://www.experienceegypt.eg/en/usefulinfo", "used_for": "تأشيرة الوصول ٣٠ دولار من كشك البنك في منطقة الجوازات، ختم سينا المجاني ١٥ يوم", "checked": "2026-12-06"}, {"n": 4, "name": "VisasNews, visa on arrival fee increase", "url": "https://visasnews.com/en/egypt-visa-on-arrival-fee-has-officially-increased/", "used_for": "رفع الرسم من ٢٥ لـ٣٠ دولار من ١ مارس ٢٠٢٦", "checked": "2026-12-06"}, {"n": 5, "name": "egyptairports.net, visa on arrival", "url": "https://egyptairports.net/egypt-visa-on-arrival/", "used_for": "أماكن الأكشاك في كل مطار، وقت الكشك ٥–١٥ دقيقة وطابور الجوازات ١٥–٩٠، كاش بس، الأطفال بنفس السعر، الشرطة السياحية في صالة الشنط", "checked": "2026-11-28"}, {"n": 6, "name": "Central Bank of Egypt, exchange rates", "url": "https://www.cbe.org.eg/en/economic-research/statistics/exchange-rates", "used_for": "١ دولار = ٥٣.٨٧ شراء و٥٣.٩٧ بيع", "checked": "2026-12-03"}, {"n": 7, "name": "Cairo Airport Company, move from and to the airport", "url": "https://www.cairo-airport.com/en-us/Services/Passenger-Guide/Move-From-To-Airport", "used_for": "التاكسي الأبيض بالعداد، الأسود من غير عداد، سواقين غير رسميين بيستهدفوا السياح، فئات الليموزين، الباصات من صالة ١", "checked": "2026-12-06"}, {"n": 8, "name": "Cairo Airport Company, banks and ATMs", "url": "https://www.cairo-airport.com/en-us/Services/Passenger-Guide/Banks-ATM", "used_for": "بنوك وماكينات ATM ومكاتب صرافة في الصالات التلاتة", "checked": "2026-12-06"}, {"n": 9, "name": "egyptairports.net, Cairo airport to downtown", "url": "https://egyptairports.net/cairo-airport-to-downtown-cairo/", "used_for": "٢٠.٢ كم، الأوقات، أوبر ١٥٠–٣٠٠ جنيه، تاكسي بالعداد مقابل التفاوض، أماكن التقاء أوبر، الباص، مفيش مترو", "checked": "2026-11-28"}, {"n": 10, "name": "Cairo Governorate, white taxi tariff", "url": "https://www.cairo.gov.eg/media/i0dhrtqy/taxiiii.pdf", "used_for": "١٥ جنيه فتح العداد شاملة أول كيلو، و٤ جنيه لكل كيلو بعدها", "checked": "2026-03-12"}, {"n": 11, "name": "egyptairports.net, Egypt currency", "url": "https://egyptairports.net/egypt-currency/", "used_for": "حدود السحب، عمولة الماكينات، اختيار الجنيه مش العملة الأجنبية، حد ٥٠٠٠ جنيه، تصريح ١٠٠٠٠ دولار، سعر المطار أضعف من المدينة", "checked": "2026-11-28"}, {"n": 12, "name": "The Traveler, Cairo airport visa, SIM and money guide", "url": "https://www.thetraveler.org/cairo-airport-visa-on-arrival-sim-money-guide-2026/", "used_for": "تجربة مسافر: ٢٠ دقيقة تأشيرة و١٥ جوازات و٢٠ شنط وجمارك، الشريحة بتحتاج الجواز", "checked": "2026-08-04"}, {"n": 13, "name": "Vodafone Egypt, tourist line", "url": "https://web.vodafone.com.eg/en/tourist-line", "used_for": "خط السياح، بيتباع في محلات المطار، سعر خارج الباقة ٠.١٩ جنيه للدقيقة والميجا", "checked": "2026-12-06"}, {"n": 14, "name": "e& Egypt, travelling to Egypt", "url": "https://www.etisalat.eg/StaticFiles/portal/etisalat/pages/services/traveling_to_egypt_en.html", "used_for": "باقات Traveler: ٧ و١٢ و٢٥ و٤٠ جيجا بـ٢٠٠ و٣٠٠ و٤٥٠ و٦٠٠ جنيه", "checked": "2026-12-06"}, {"n": 15, "name": "NileRoam, Egypt SIM prices", "url": "https://nileroam.co.uk/egypt-sim-card", "used_for": "أسعار WE الرسمية: ٥ جيجا/١٠٠ و٢٠ جيجا/٣٠٠ جنيه، مقارنة الشركات", "checked": "2026-09-17"}, {"n": 16, "name": "Tripadvisor Egypt forum, SIM prices at Cairo airport", "url": "https://www.tripadvisor.ie/ShowTopic-g294200-i9124-k15587660-Current_SIM_prices_at_CAI_September_2026-Egypt.html", "used_for": "أسعار فعلية مدفوعة في صالة ٣ لڤودافون وأورانج", "checked": "2026-09-29"}, {"n": 17, "name": "egyptairports.net, Hurghada airport transfers", "url": "https://egyptairports.net/hurghada-airport-transfers/", "used_for": "مفيش تعريفة رسمية، تكاليف مبلّغة للمركز وسهل حشيش والجونة، أوبر متاح بس التقارير متضاربة، الصالتين متباعدين", "checked": "2026-11-28"}, {"n": 18, "name": "egyptairports.net, Sharm El Sheikh airport transfers", "url": "https://egyptairports.net/sharm-el-sheikh-airport-transfers/", "used_for": "١٤.٨ كم لنعمة باي، تاكسي ١٥٠–٧٠٠ جنيه، أوبر وكريم مش شغالين، ترانسفير ٨–٢٥ دولار", "checked": "2026-11-28"}, {"n": 19, "name": "Embassy of the Czech Republic in Cairo, visa fee change", "url": "https://mzv.gov.cz/cairo/cz/viza_a_konzularni_informace/novinky/zmena_ceny_vstupniho_viza_do_egyptske.html", "used_for": "تأكيد حكومي: ٣٣ دولار من ١ يناير ٢٠٢٧، الديجيتال ٣٩ دولار، الإي-فيزا لسه ٣٠ و٦٥", "checked": "2026-11-24"}, {"n": 20, "name": "Masrawy, travel agents chamber circular 229 of 2026", "url": "https://www.masrawy.com/news/news_egypt/details/2026/12/2/3088064", "used_for": "رسوم خدمة ٦ دولارات، جدول تحول المطارات، رمز QR صالح ٧ أيام، وقف ملصق التأشيرة الورقي في كل مطار عند التحول", "checked": "2026-12-02"}, {"n": 21, "name": "ATTA, Egypt single entry visa fee to thirty-three dollars", "url": "https://atta.travel/resource/egypt-to-raise-single-entry-visa-fee-to-33-from-january-2027.html", "used_for": "قرار مجلس الوزراء ١٣ أغسطس ٢٠٢٦ والكتاب الدوري ١٧٣ لسنة ٢٠٢٦", "checked": "2026-12-06"}], "needs_confirmation": ["أسعار الموبايل في أكشاك المطار بتتغير كل شهور. الأسعار الرسمية من الشركات أدق، وأسعار الكشك لازم تتراجع قبل كل تحديث للتطبيق.", "أسعار التاكسي في الغردقة وشرم مبنية على تقارير مسافرين مش تعريفة رسمية، لأن مصر مش بتعلن تعريفة رسمية للمطار.", "موعد تحول شرم للتأشيرة الديجيتال لسه ما اتحددش، والجدول المعلن لبقية المطارات قابل للتغيير."], "lang": "ar"};
  var EN_DATA = {"feature": "first_hour_after_landing", "version": "1.1", "airport": "CAI", "verified": "2026-12-06", "offline_ready": true, "rate_usd_egp": {"buy": 53.87, "sell": 53.97, "date": "2026-12-03", "source": "Central Bank of Egypt"}, "title": "Your first hour after landing", "lead": "Just landed in Egypt? Here is the short version. From the plane door to your hotel door is five steps in order, about ninety minutes to two and a half hours. You do not need anyone to help you, and you do not need to pay anyone more than the fair price.", "prep_title": "Before you get off the plane", "prep": ["A passport valid for at least six months after you arrive, with one blank page.", "Thirty US dollars in clean notes. Six fives and tens are easier than one large note.", "The address of your first hotel, written down.", "A small pen in your hand luggage."], "steps": [{"id": "visa", "order": 1, "title": "The visa", "minutes": "5-15", "cost": {"usd": 30, "egp": 1620}, "cost_label": "30 US dollars cash", "where": "In the arrivals hall, at the bank counters along the wall before the passport booths. They carry bank names rather than a sign saying visa office, which is what confuses first-time visitors. If you join the passport queue first, the officer sends you back.", "do": ["Have your passport and cash ready.", "Pay thirty dollars per person. Children pay the same, and each child needs their own passport.", "Take the sticker and put it on a blank page in your passport.", "Keep the receipt, and photograph the visa page with your phone."], "options": [{"type": "sticker", "name": "Sticker from a bank kiosk at the airport", "usd": 30, "note": "Single entry, up to thirty days. The cheapest and fastest option if you carry dollars."}, {"type": "digital_qr", "name": "Digital QR visa", "usd": 36, "note": "Card only, Cairo airport only, running since 1 August 2026. From a self-service machine, the app or the portal."}, {"type": "evisa_single", "name": "e-Visa, single entry", "usd": 30, "note": "From the official portal visa2egypt.gov.eg. Apply at least seven days ahead; it is valid for entry for three months."}, {"type": "evisa_multiple", "name": "e-Visa, multiple entry", "usd": 65, "note": "Worth it only if you will enter Egypt more than once."}, {"type": "sinai_stamp", "name": "Free Sinai stamp", "usd": 0, "note": "Up to fifteen days, for South Sinai resorts only: Sharm, Dahab, Nuweiba and Taba. Leaving South Sinai needs a full visa."}], "warnings": ["Pay at the kiosk only. Anyone in the hall offering to sort out your visa for you charges more than thirty dollars. If someone harasses you, there is tourist police in the baggage area and near the information desk.", "Cash is the safe option. Card machines fail from time to time.", "Bring clean dollar notes with no tears or tape, and carry small denominations so nobody has to make change."], "fee_change": "From 1 January 2027 the fee becomes thirty-three dollars. It follows a Cabinet decision of 13 August 2026, published in travel agents chamber circular 173 of 2026 and confirmed by the Czech Embassy in Cairo on 24 November 2026. At Cairo the digital visa becomes thirty-nine dollars. The e-visa stays at thirty and sixty-five dollars."}, {"id": "passport", "order": 2, "title": "Passport control, bags and customs", "minutes": "20-60", "cost": {"usd": 0, "egp": 0}, "do": ["Join the passport queue. The officer checks the sticker and your passport and asks two things: how long you are staying, and where.", "Collect your bags, then take the green channel at customs if you have nothing to declare.", "Keep your passport and boarding pass in hand until you are out of the secure area."], "note": "One traveller on an evening flight from Paris reported twenty minutes for the visa, fifteen at passport control and twenty for bags and customs, about an hour from the plane door to the exit. In peak arrival waves allow ninety minutes.", "warn": "Do not let anyone carry your bags. People who pick them up unasked expect a large tip."}, {"id": "money", "order": 3, "title": "Money", "minutes": "5-10", "cost": {"usd": 0, "egp": [2000, 8000]}, "cost_label": "Withdraw 2,000 to 8,000 pounds at a time", "rate_note": "One dollar was 53.87 to buy and 53.97 to sell at the Central Bank on 3 December 2026, so about fifty-four pounds. A rate near fifty-four is normal. Forty-five or forty-eight pounds to the dollar is not a rate.", "do": ["Withdraw from a big bank ATM inside the hall: Banque Misr, National Bank of Egypt or CIB. That is the best rate, and most bank machines charge foreign cards no fee.", "Make one bigger withdrawal instead of several small ones.", "If the screen offers to charge you in your home currency or in pounds, choose Egyptian pounds."], "avoid": ["Standalone ATMs and hotel machines, where the fee can reach two hundred pounds per withdrawal.", "Anyone in the street offering a better rate than the bank.", "Changing a large amount at the airport counter. Airport rates are usually weaker than banks in town."], "limits": ["You may carry no more than five thousand Egyptian pounds in or out.", "Ten thousand dollars or more in foreign cash must be declared."], "note": "Break a hundred or two hundred pound note at reception or a supermarket. Small change solves most everyday problems."}, {"id": "sim", "order": 4, "title": "A local SIM", "minutes": "10-20", "cost": {"usd": [2, 11], "egp": [100, 600]}, "cost_label": "100 to 600 pounds depending on the plan", "where": "At Cairo airport: Vodafone in Terminal 1 and Terminal 3 after customs, Orange in Terminal 2, and e& and WE counters in Terminal 3. These are official shops and they register the line against your passport.", "operators": [{"name": "WE", "plans": [{"data_gb": 5, "minutes": 60, "price_egp": 100}, {"data_gb": 20, "minutes": 120, "price_egp": 300}]}, {"name": "e&", "plans": [{"data_gb": 7, "minutes": 100, "price_egp": 200}, {"data_gb": 12, "minutes": 250, "price_egp": 300}, {"data_gb": 25, "minutes": 250, "price_egp": 450}, {"data_gb": 40, "minutes": 400, "price_egp": 600}]}], "airport_paid_reported": {"date": "2026-09-29", "terminal": "T3", "plans": [{"operator": "Vodafone", "data_gb": 5, "price_egp": 230}, {"operator": "Vodafone", "data_gb": 9, "price_egp": 316}, {"operator": "Vodafone", "data_gb": 21, "price_egp": 558}, {"operator": "Orange", "data_gb": 12.7, "price_egp": 395}, {"operator": "Orange", "data_gb": 57, "price_egp": 559}]}, "difference": "In Cairo and the main cities all four work well. Outside cities and on long road trips travellers report Vodafone and WE are a little stronger, and Orange runs good promotions. No operator is best everywhere.", "do": ["Walk into the shop with your passport.", "Ask for the cheapest plan that covers five to ten days, not the biggest one.", "Have the staff member fit the SIM and test the data in front of you before you leave."], "alt": "If you would rather skip the queue, buy an eSIM before you fly. It costs a little more per gigabyte and works the moment you land."}, {"id": "taxi", "order": 5, "title": "Taxi and transport", "minutes": "30-60", "cost": {"usd": [3, 6], "egp": [150, 300]}, "cost_label": "150 to 300 pounds to downtown", "distance_km": 20.2, "time_note": "About twenty kilometres from the airport to downtown. Nineteen minutes with no traffic, thirty to forty-five in normal traffic, an hour or more at rush hour.", "options": [{"type": "app", "name": "Uber or Careem", "egp": [150, 300], "note": "The price is fixed in the app before you ride, with nothing to argue about. Pickup: Terminal 1 hall 1 or 3, Terminal 2 gate 7, Terminal 3 space B6 in the car park."}, {"type": "white_taxi", "name": "White taxi", "egp": [150, 200], "note": "On the meter. The official Cairo tariff of March 2026 is fifteen pounds to start, covering the first kilometre, then four pounds a kilometre. Ask for the meter before you move."}, {"type": "old_taxi", "name": "Old black and white taxi", "egp": null, "note": "Usually no meter. Agree the price in pounds before you get in."}, {"type": "limousine", "name": "Airport limousine", "egp": null, "note": "A fixed price by car category and destination, from the counters. Ask for it written down before you pay."}, {"type": "bus", "name": "City bus", "egp": [5, 25], "note": "From the bus station in front of Terminal 1, fifty to a hundred and twenty minutes, and not an option after about eleven at night. Light luggage only."}], "avoid": ["A driver saying the meter is broken. Get out and take another car.", "A driver saying the app does not work here. It does.", "Ride offers from people inside the hall.", "A car that does not match the app. Match the name and plate before you open the door."], "note": "Keep small change for tips; five to twenty pounds is the local custom. There is no metro to the airport: the Line 3 extension is still under study."}, {"id": "hotel", "order": 6, "title": "Getting to the hotel", "minutes": "30-60", "cost": {"usd": 0, "egp": 0}, "time_note": "Thirty to sixty minutes from the airport to downtown, forty-five to ninety to Giza and the pyramids depending on traffic.", "do": ["Confirm your booking at reception and photograph the registration slip.", "Put your passport, spare cash and cards in the room safe.", "Break a hundred pound note into small change at reception.", "Ask about breakfast times and the wifi password.", "Ask for drinking water. Tap water is not for drinking.", "Tell them if you will check out early or leave bags after checkout."], "note": "If you land before dawn, ask the hotel in advance whether you can have the room early or leave your bags until check-in."}], "timeline_title": "The whole run, timed (example: landing at 2 pm)", "timeline": [{"phase": "Off the plane and into the hall", "minutes": "5-10", "clock": "2:10"}, {"phase": "Visa kiosk", "minutes": "5-15", "clock": "2:25"}, {"phase": "Passport control", "minutes": "15-45", "clock": "3:10"}, {"phase": "Bags and customs", "minutes": "20-40", "clock": "3:50"}, {"phase": "ATM", "minutes": "5-10", "clock": "4:00"}, {"phase": "SIM", "minutes": "10-20", "clock": "4:20"}, {"phase": "App ride to the hotel", "minutes": "30-60", "clock": "5:20"}], "total_time": "Ninety minutes to two and a half hours from the plane door to the hotel door. Add an hour at peak times.", "budget_title": "What the first hour costs, per person", "budget": [{"item": "Visa", "usd": [30, 30], "egp": [1620, 1620]}, {"item": "Local SIM", "usd": [2, 11], "egp": [100, 600]}, {"item": "Taxi or app ride", "usd": [3, 6], "egp": [150, 300]}, {"item": "Tips and change", "usd": [1, 2], "egp": [50, 100]}], "budget_total": {"usd": [36, 49], "egp": [1920, 2620]}, "mistakes_title": "Common mistakes", "mistakes": ["Joining the passport queue before buying the visa, then being sent back. Visa first.", "Carrying only a card. Bring at least thirty dollars in cash.", "Changing a large amount at the airport counter. Use a bank ATM and change only a small amount at the airport.", "Following someone in the hall offering a cheap ride. Use the app or a metered white taxi.", "Accepting a fixed price without checking the meter. Meter on, or agree the price first.", "Buying the biggest data plan for a four-day stay. The smallest one is enough.", "Buying a QR visa at Cairo and expecting it at Hurghada or Sharm. The QR visa is Cairo only.", "Taking the free Sinai stamp and then visiting Cairo or Luxor. That stamp covers South Sinai only."], "problems_title": "If something goes wrong", "problems": [{"problem": "Someone overcharges you or harasses you.", "fix": "There is tourist police in the baggage area and near the information desk."}, {"problem": "An ATM keeps your card.", "fix": "Call the bank that owns the machine straight away, and carry a second card on a different network, one Visa and one Mastercard."}, {"problem": "A driver asks for more than the agreed price.", "fix": "In an app ride, report it in the app. In a taxi, pay only the agreed fare, and report it to the tourist police if the driver blocks you."}, {"problem": "The data does not work after the SIM.", "fix": "Go back to the operator shop. Most problems are settings, fixed in minutes."}], "other_airports_title": "Hurghada and Sharm", "other_airports": [{"code": "HRG", "city": "Hurghada", "visa": "Thirty dollars cash from the bank kiosks before passport control. Hurghada has no free Sinai stamp and no QR visa, which is Cairo only. The online e-visa costs the same thirty dollars.", "transport": "Ten to twenty-five minutes from the airport to the city, and thirty-six to forty-four minutes to El Gouna, Sahl Hasheesh or Soma Bay. Egypt publishes no official airport taxi tariff.", "fares": [{"to": "Hurghada centre", "usd": [10, 15]}, {"to": "Sahl Hasheesh", "usd": [15, 25]}, {"to": "El Gouna", "usd": [25, 35]}, {"to": "Pre-booked transfer", "eur": [15, 30]}], "tip": "Uber and Careem are listed for Hurghada but reports on airport availability disagree, so book a transfer before you fly or through the hotel. If you take a taxi, agree the price first. Hurghada has two terminals about 1.5 km apart with no shuttle, so check which one you land at and tell the driver.", "note_2027": "Under the announced schedule Hurghada switches to the digital visa on 1 July 2027, which brings the total to thirty-nine dollars with the six dollar service fee."}, {"code": "SSH", "city": "Sharm El Sheikh", "visa": "If you stay fifteen days or less in Sharm, Dahab, Nuweiba or Taba you get a free Sinai stamp at the airport. That stamp does not cover Cairo, Luxor, Hurghada, Ras Mohammed or St Catherine, and leaving South Sinai needs a full thirty dollar visa. Check your plans before you choose.", "transport": "Uber and Careem are reported not to operate in Sharm. Naama Bay is about fifteen kilometres and sixteen minutes away.", "fares": [{"to": "Naama Bay by taxi", "egp": [150, 700], "note": "Sources disagree: 150 to 250 pounds in a September 2025 guide, 400 to 700 at a fixed-rate kiosk in a July 2026 guide."}, {"to": "Pre-booked transfer", "usd": [8, 25]}], "tip": "In Sharm more than anywhere, book a transfer before you fly. Published fares differ by a factor of three, and a price fixed before you travel settles it.", "note_2027": "The announced schedule does not set a date for Sharm yet."}], "visa_rollout_title": "Digital visa rollout by airport (announced, worth watching)", "visa_rollout": [{"airport": "Cairo", "date": "2026-08-01", "status": "Live"}, {"airport": "Sphinx and Alexandria", "date": "2027-03-01", "status": "Announced"}, {"airport": "Alamein and Marsa Matrouh", "date": "2027-05-01", "status": "Announced"}, {"airport": "Hurghada", "date": "2027-07-01", "status": "Announced"}, {"airport": "Marsa Alam", "date": "2027-09-01", "status": "Announced"}, {"airport": "Luxor and Aswan", "date": "2027-10-01", "status": "Announced"}, {"airport": "Sharm El Sheikh", "date": null, "status": "Not set"}], "visa_rollout_note": "When the new system starts at an airport, the paper sticker is retired and replaced by a machine-readable QR visa, and a six dollar service fee is added. The QR code is valid for seven days from issue.", "sources_title": "Sources", "sources": [{"n": 1, "name": "GOV.UK, Egypt entry requirements", "url": "https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements", "used_for": "Visa on arrival thirty dollars cash at kiosks before passport control, thirty-six dollar card-only QR visa at Cairo from 1 August 2026, free Sinai stamp, six month passport validity, no agent needed, tourist police", "checked": "2026-12-06"}, {"n": 2, "name": "Egypt e-Visa portal (official)", "url": "https://visa2egypt.gov.eg/eVisa/FAQ", "used_for": "e-Visa fees: thirty dollars single entry, sixty-five multiple", "checked": "2026-12-06"}, {"n": 3, "name": "Experience Egypt, Egyptian Tourism Authority", "url": "https://www.experienceegypt.eg/en/usefulinfo", "used_for": "Thirty dollar visa on arrival at the bank counter in the passport area, free fifteen day Sinai stamp", "checked": "2026-12-06"}, {"n": 4, "name": "VisasNews, visa on arrival fee increase", "url": "https://visasnews.com/en/egypt-visa-on-arrival-fee-has-officially-increased/", "used_for": "Fee raised from twenty-five to thirty dollars on 1 March 2026", "checked": "2026-12-06"}, {"n": 5, "name": "egyptairports.net, visa on arrival", "url": "https://egyptairports.net/egypt-visa-on-arrival/", "used_for": "Kiosk positions at each airport, five to fifteen minutes at the kiosk and fifteen to ninety in the queue, cash only, children pay the same, tourist police in the baggage area", "checked": "2026-11-28"}, {"n": 6, "name": "Central Bank of Egypt, exchange rates", "url": "https://www.cbe.org.eg/en/economic-research/statistics/exchange-rates", "used_for": "One dollar at 53.87 to buy and 53.97 to sell", "checked": "2026-12-03"}, {"n": 7, "name": "Cairo Airport Company, move from and to the airport", "url": "https://www.cairo-airport.com/en-us/Services/Passenger-Guide/Move-From-To-Airport", "used_for": "White taxis metered, old black and white taxis without meters, unofficial drivers targeting tourists, limousine categories, buses from Terminal 1", "checked": "2026-12-06"}, {"n": 8, "name": "Cairo Airport Company, banks and ATMs", "url": "https://www.cairo-airport.com/en-us/Services/Passenger-Guide/Banks-ATM", "used_for": "Banks, ATMs and exchange offices in all three terminals", "checked": "2026-12-06"}, {"n": 9, "name": "egyptairports.net, Cairo airport to downtown", "url": "https://egyptairports.net/cairo-airport-to-downtown-cairo/", "used_for": "20.2 km, journey times, app rides 150 to 300 pounds, metered versus negotiated taxi, app pickup points, bus, no metro", "checked": "2026-11-28"}, {"n": 10, "name": "Cairo Governorate, white taxi tariff", "url": "https://www.cairo.gov.eg/media/i0dhrtqy/taxiiii.pdf", "used_for": "Fifteen pounds to start including the first kilometre, then four pounds a kilometre", "checked": "2026-03-12"}, {"n": 11, "name": "egyptairports.net, Egypt currency", "url": "https://egyptairports.net/egypt-currency/", "used_for": "Withdrawal limits, machine fees, choosing pounds over home currency, five thousand pound limit, ten thousand dollar declaration, airport rates weaker than town", "checked": "2026-11-28"}, {"n": 12, "name": "The Traveler, Cairo airport visa, SIM and money guide", "url": "https://www.thetraveler.org/cairo-airport-visa-on-arrival-sim-money-guide-2026/", "used_for": "Traveller report: twenty minutes visa, fifteen passport control, twenty bags and customs, passport needed for a SIM", "checked": "2026-08-04"}, {"n": 13, "name": "Vodafone Egypt, tourist line", "url": "https://web.vodafone.com.eg/en/tourist-line", "used_for": "Tourist line, sold in airport shops, out of bundle rate 0.19 pounds a minute or megabyte", "checked": "2026-12-06"}, {"n": 14, "name": "e& Egypt, travelling to Egypt", "url": "https://www.etisalat.eg/StaticFiles/portal/etisalat/pages/services/traveling_to_egypt_en.html", "used_for": "Traveler plans: seven, twelve, twenty-five and forty gigabytes at 200, 300, 450 and 600 pounds", "checked": "2026-12-06"}, {"n": 15, "name": "NileRoam, Egypt SIM prices", "url": "https://nileroam.co.uk/egypt-sim-card", "used_for": "Official WE prices: five gigabytes for 100 pounds and twenty for 300, operator comparison", "checked": "2026-09-17"}, {"n": 16, "name": "Tripadvisor Egypt forum, SIM prices at Cairo airport", "url": "https://www.tripadvisor.ie/ShowTopic-g294200-i9124-k15587660-Current_SIM_prices_at_CAI_September_2026-Egypt.html", "used_for": "Actual prices paid at Terminal 3 for Vodafone and Orange", "checked": "2026-09-29"}, {"n": 17, "name": "egyptairports.net, Hurghada airport transfers", "url": "https://egyptairports.net/hurghada-airport-transfers/", "used_for": "No official tariff, reported fares to the centre, Sahl Hasheesh and El Gouna, app availability disputed, terminals far apart", "checked": "2026-11-28"}, {"n": 18, "name": "egyptairports.net, Sharm El Sheikh airport transfers", "url": "https://egyptairports.net/sharm-el-sheikh-airport-transfers/", "used_for": "14.8 km to Naama Bay, taxi 150 to 700 pounds, no app rides, transfers eight to twenty-five dollars", "checked": "2026-11-28"}, {"n": 19, "name": "Embassy of the Czech Republic in Cairo, visa fee change", "url": "https://mzv.gov.cz/cairo/cz/viza_a_konzularni_informace/novinky/zmena_ceny_vstupniho_viza_do_egyptske.html", "used_for": "Government confirmation: thirty-three dollars from 1 January 2027, digital thirty-nine, e-visa unchanged at thirty and sixty-five", "checked": "2026-11-24"}, {"n": 20, "name": "Masrawy, travel agents chamber circular 229 of 2026", "url": "https://www.masrawy.com/news/news_egypt/details/2026/12/2/3088064", "used_for": "Six dollar service fee, airport rollout schedule, QR valid seven days, paper sticker retired at each airport on switchover", "checked": "2026-12-02"}, {"n": 21, "name": "ATTA, Egypt single entry visa fee to thirty-three dollars", "url": "https://atta.travel/resource/egypt-to-raise-single-entry-visa-fee-to-33-from-january-2027.html", "used_for": "Cabinet decision of 13 August 2026 and circular 173 of 2026", "checked": "2026-12-06"}], "needs_confirmation": ["Airport SIM prices change every few months. Official operator prices are the steadier figure, and the kiosk prices need re-checking before each app update.", "Taxi fares in Hurghada and Sharm come from traveller reports, not an official tariff, because Egypt publishes no airport tariff.", "The date for Sharm switching to the digital visa is not set, and the announced schedule for the other airports can move."], "lang": "en"};

  var CSS =
    "#m2landing{position:fixed;inset:0;z-index:2147482970;background:#0b1630;display:flex;flex-direction:column;color:#f7eed8;font-family:inherit}" +
    "#m2landing[hidden]{display:none}" +
    "#m2landingh{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:#08101f;border-bottom:1px solid rgba(217,178,100,.28)}" +
    "#m2landingh .tt{flex:1;min-width:0}" +
    "#m2landingh .t{font-size:17px;font-weight:800;color:#d9b264;line-height:1.25}" +
    "#m2landingh .s{font-size:11px;color:rgba(247,238,216,.62);margin-top:3px}" +
    "#m2landingx{flex:0 0 auto;border:0;background:transparent;color:#f7eed8;padding:4px 6px;cursor:pointer;line-height:0}" +
    "#m2landingap{flex:0 0 auto;display:flex;gap:8px;overflow-x:auto;padding:10px 14px 6px;-webkit-overflow-scrolling:touch}" +
    "#m2landingap button{flex:0 0 auto;border:1px solid rgba(217,178,100,.35);background:#0f1a30;color:#f7eed8;border-radius:999px;padding:8px 13px;font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}" +
    "#m2landingap button.on{background:#d9b264;border-color:#d9b264;color:#1a1206;font-weight:800}" +
    "#m2landingb{flex:1 1 auto;overflow-y:auto;padding:6px 14px 110px;-webkit-overflow-scrolling:touch}" +
    "#m2landingb .lead{font-size:14px;line-height:1.85;color:rgba(247,238,216,.9);margin:6px 0 12px}" +
    "#m2landingb .rate{font-size:11.5px;color:rgba(247,238,216,.55);margin:0 0 14px}" +
    "#m2landingb h3{font-size:14.5px;color:#d9b264;margin:18px 0 8px;font-weight:800}" +
    "#m2landingb .card{background:#0f1a30;border:1px solid rgba(217,178,100,.22);border-radius:14px;padding:12px 13px;margin:0 0 10px}" +
    "#m2landingb .stp{background:#0f1a30;border:1px solid rgba(217,178,100,.22);border-radius:14px;padding:12px 13px;margin:0 0 12px}" +
    "#m2landingb .sh{display:flex;align-items:center;gap:8px;margin-bottom:6px}" +
    "#m2landingb .n{flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:#d9b264;color:#1a1206;font-weight:800;font-size:12.5px;display:flex;align-items:center;justify-content:center}" +
    "#m2landingb .st{flex:1;font-size:14.5px;font-weight:800;color:#f7eed8}" +
    "#m2landingb .mt{flex:0 0 auto;font-size:11.5px;color:#d9b264;border:1px solid rgba(217,178,100,.4);border-radius:999px;padding:2px 8px}" +
    "#m2landingb .cost{font-size:12.5px;color:#d9b264;margin:0 0 7px;font-weight:700}" +
    "#m2landingb .wh{font-size:13px;line-height:1.8;color:rgba(247,238,216,.86);margin:0 0 8px}" +
    "#m2landingb ul{margin:6px 0 0;padding-inline-start:18px}" +
    "#m2landingb li{font-size:13px;line-height:1.75;color:rgba(247,238,216,.88);margin:0 0 4px}" +
    "#m2landingb .opt{background:#0a1426;border-radius:10px;padding:9px 11px;margin:7px 0 0}" +
    "#m2landingb .opt .on1{font-size:12.5px;font-weight:700;color:#f7eed8}" +
    "#m2landingb .opt .od{font-size:12px;line-height:1.7;color:rgba(247,238,216,.7);margin-top:3px}" +
    "#m2landingb .warn{background:rgba(217,178,100,.10);border:1px solid rgba(217,178,100,.35);border-radius:10px;padding:9px 11px;margin-top:8px;font-size:12.5px;line-height:1.7;color:#f4e3bd}" +
    "#m2landingb .row{display:flex;gap:8px;font-size:12.5px;line-height:1.7;padding:7px 0;border-bottom:1px solid rgba(217,178,100,.12)}" +
    "#m2landingb .row:last-child{border-bottom:0}" +
    "#m2landingb .row .k{flex:1;color:rgba(247,238,216,.9)}" +
    "#m2landingb .row .v{flex:0 0 auto;color:#d9b264;font-weight:700}" +
    "#m2landingb .tot{display:flex;gap:8px;font-size:13px;font-weight:800;color:#d9b264;padding:10px 0 2px}" +
    "#m2landingb .tot .k{flex:1}" +
    "#m2landingb .src{font-size:11.5px;line-height:1.6;color:rgba(247,238,216,.6);padding:5px 0;border-bottom:1px solid rgba(217,178,100,.1)}" +
    "#m2landingb .src a{color:#9fc3ff;text-decoration:none}" +
    "#m2landingb .note{font-size:11.5px;line-height:1.7;color:rgba(247,238,216,.55);margin-top:8px}" +
    "#h4cFh{cursor:pointer}";

  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; });
  }
  function isEn() { return (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function money(v, en) {
    if (!v) return "";
    var s;
    if (Object.prototype.toString.call(v) === "[object Array]") s = v[0] === v[1] ? String(v[0]) : v[0] + "-" + v[1];
    else s = String(v);
    return en ? s : ar(s);
  }
  function range(v, unit, en) {
    if (!v) return "";
    var t = money(v, en);
    return en ? t + " " + unit : t + " " + unit;
  }

  var panel, body, apRow, hTitle, hSub, ready = false, curAp = "CAI";

  function svgX() {
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z" fill="#f7eed8"/></svg>';
  }

  function build() {
    var st = document.createElement("style"); st.id = "m2landingcss"; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
    panel = el("div", null); panel.id = "m2landing"; panel.hidden = true;
    var h = el("div", null); h.id = "m2landingh";
    var tt = el("div", "tt");
    hTitle = el("div", "t"); hSub = el("div", "s");
    tt.appendChild(hTitle); tt.appendChild(hSub);
    var x = el("button"); x.id = "m2landingx"; x.type = "button"; x.innerHTML = svgX(); x.setAttribute("aria-label", "close");
    x.onclick = function () { panel.hidden = true; };
    h.appendChild(tt); h.appendChild(x);
    apRow = el("div", null); apRow.id = "m2landingap";
    body = el("div", null); body.id = "m2landingb";
    panel.appendChild(h); panel.appendChild(apRow); panel.appendChild(body);
    document.body.appendChild(panel);
    ready = true;
  }

  function renderAirports(D, en) {
    apRow.innerHTML = "";
    var list = [{ code: "CAI", city: D.airport }];
    (D.other_airports || []).forEach(function (a) { list.push({ code: a.code, city: a.city }); });
    list.forEach(function (a) {
      var b = el("button", a.code === curAp ? "on" : null);
      b.type = "button";
      b.textContent = a.code === "CAI" ? (en ? "Cairo (CAI)" : "القاهرة (CAI)") : a.city + " (" + a.code + ")";
      b.onclick = function () { curAp = a.code; render(); };
      apRow.appendChild(b);
    });
  }

  function sec(title) { body.appendChild(el("h3", null, title)); }

  function render() {
    var en = isEn();
    var D = en ? EN_DATA : AR_DATA;
    hTitle.textContent = D.title;
    hSub.textContent = en
      ? "Cairo International (CAI) · checked " + D.verified
      : "مطار القاهرة الدولي (CAI) · متأكد منه " + D.verified;
    renderAirports(D, en);
    body.innerHTML = "";
    body.setAttribute("dir", en ? "ltr" : "rtl");

    body.appendChild(el("div", "lead", D.lead));

    var r = D.rate_usd_egp || {};
    body.appendChild(el("div", "rate", en
      ? "US dollar: buy " + r.buy + " / sell " + r.sell + " EGP · " + r.date + " · " + r.source
      : "سعر الدولار: شراء " + ar(r.buy) + " / بيع " + ar(r.sell) + " جنيه · " + r.date + " · البنك المركزي المصري"));

    if (curAp !== "CAI") {
      var ap = null;
      (D.other_airports || []).forEach(function (a) { if (a.code === curAp) ap = a; });
      if (ap) {
        sec(ap.city + " (" + ap.code + ")");
        var c = el("div", "card");
        c.appendChild(el("div", "wh", ap.visa));
        c.appendChild(el("div", "wh", ap.transport));
        if (ap.fares && ap.fares.length) {
          ap.fares.forEach(function (f) {
            var row = el("div", "row");
            row.appendChild(el("div", "k", f.to));
            var v = f.usd ? money(f.usd, en) + (en ? " USD" : " دولار") : (f.eur ? money(f.eur, en) + (en ? " EUR" : " يورو") : "");
            row.appendChild(el("div", "v", v));
            c.appendChild(row);
          });
        }
        if (ap.tip) c.appendChild(el("div", "warn", ap.tip));
        if (ap.note_2027) c.appendChild(el("div", "note", ap.note_2027));
        body.appendChild(c);
        if (D.visa_rollout_title) sec(D.visa_rollout_title);
        if (D.visa_rollout) {
          var vr = el("div", "card");
          D.visa_rollout.forEach(function (x) {
            var row = el("div", "row");
            row.appendChild(el("div", "k", x.airport + " · " + x.date));
            row.appendChild(el("div", "v", x.status));
            vr.appendChild(row);
          });
          if (D.visa_rollout_note) vr.appendChild(el("div", "note", D.visa_rollout_note));
          body.appendChild(vr);
        }
        return;
      }
    }

    sec(D.prep_title);
    var pc = el("div", "card");
    var ul = el("ul");
    (D.prep || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });
    pc.appendChild(ul); body.appendChild(pc);

    (D.steps || []).forEach(function (s) {
      var c = el("div", "stp");
      var sh = el("div", "sh");
      sh.appendChild(el("div", "n", en ? String(s.order) : ar(s.order)));
      sh.appendChild(el("div", "st", s.title));
      if (s.minutes) sh.appendChild(el("div", "mt", en ? s.minutes + " min" : ar(s.minutes) + " دقيقة"));
      c.appendChild(sh);
      if (s.cost_label) c.appendChild(el("div", "cost", s.cost_label));
      if (s.where) c.appendChild(el("div", "wh", s.where));
      if (s["do"] && s["do"].length) {
        var u = el("ul");
        s["do"].forEach(function (d) { u.appendChild(el("li", null, d)); });
        c.appendChild(u);
      }
      (s.options || []).forEach(function (o) {
        var b = el("div", "opt");
        b.appendChild(el("div", "on1", o.name + (o.usd != null ? " · " + money(o.usd, en) + (en ? " USD" : " دولار") : "")));
        if (o.note) b.appendChild(el("div", "od", o.note));
        c.appendChild(b);
      });
      (s.warnings || []).forEach(function (w) { c.appendChild(el("div", "warn", w)); });
      if (s.fee_change) c.appendChild(el("div", "warn", s.fee_change));
      body.appendChild(c);
    });

    if (D.timeline_title) sec(D.timeline_title);
    if (D.timeline) {
      var tc = el("div", "card");
      D.timeline.forEach(function (t) {
        var row = el("div", "row");
        row.appendChild(el("div", "k", t.phase));
        row.appendChild(el("div", "v", (en ? t.minutes + " min" : ar(t.minutes) + " د") + " · " + (en ? t.clock : ar(t.clock))));
        tc.appendChild(row);
      });
      if (D.total_time) tc.appendChild(el("div", "note", D.total_time));
      body.appendChild(tc);
    }

    if (D.budget_title) sec(D.budget_title);
    if (D.budget) {
      var bc = el("div", "card");
      D.budget.forEach(function (b) {
        var row = el("div", "row");
        row.appendChild(el("div", "k", b.item));
        row.appendChild(el("div", "v", money(b.usd, en) + (en ? " USD" : " دولار") + " · " + money(b.egp, en) + (en ? " EGP" : " جنيه")));
        bc.appendChild(row);
      });
      if (D.budget_total) {
        var tr = el("div", "tot");
        tr.appendChild(el("div", "k", en ? "Total" : "الإجمالي"));
        tr.appendChild(el("div", null, money(D.budget_total.usd, en) + (en ? " USD" : " دولار") + " · " + money(D.budget_total.egp, en) + (en ? " EGP" : " جنيه")));
        bc.appendChild(tr);
      }
      body.appendChild(bc);
    }

    if (D.mistakes_title) sec(D.mistakes_title);
    if (D.mistakes) {
      var mc = el("div", "card");
      var mu = el("ul");
      D.mistakes.forEach(function (m) { mu.appendChild(el("li", null, m)); });
      mc.appendChild(mu); body.appendChild(mc);
    }

    if (D.problems_title) sec(D.problems_title);
    if (D.problems) {
      var prc = el("div", "card");
      D.problems.forEach(function (p) {
        var b = el("div", "opt");
        b.appendChild(el("div", "on1", p.problem));
        if (p.fix) b.appendChild(el("div", "od", p.fix));
        prc.appendChild(b);
      });
      body.appendChild(prc);
    }

    if (D.other_airports_title) sec(D.other_airports_title);
    if (D.other_airports) {
      var oc = el("div", "card");
      D.other_airports.forEach(function (a) {
        var b = el("div", "opt");
        b.appendChild(el("div", "on1", a.city + " (" + a.code + ")"));
        if (a.visa) b.appendChild(el("div", "od", a.visa));
        oc.appendChild(b);
      });
      body.appendChild(oc);
    }

    if (D.visa_rollout_title) sec(D.visa_rollout_title);
    if (D.visa_rollout) {
      var vc = el("div", "card");
      D.visa_rollout.forEach(function (x) {
        var row = el("div", "row");
        row.appendChild(el("div", "k", x.airport + " · " + (en ? x.date : ar(x.date))));
        row.appendChild(el("div", "v", x.status));
        vc.appendChild(row);
      });
      if (D.visa_rollout_note) vc.appendChild(el("div", "note", D.visa_rollout_note));
      body.appendChild(vc);
    }

    if (D.sources_title) sec(D.sources_title);
    if (D.sources) {
      var sc = el("div", "card");
      D.sources.forEach(function (s) {
        var d = el("div", "src");
        d.innerHTML = "";
        var a = el("a", null, (en ? "" : ar(s.n) + ". ") + s.name);
        a.href = s.url; a.target = "_blank"; a.rel = "noopener";
        d.appendChild(a);
        sc.appendChild(d);
      });
      body.appendChild(sc);
    }

    if (D.needs_confirmation && D.needs_confirmation.length) {
      var nc = el("div", "card");
      nc.appendChild(el("div", "note", en ? "Needs checking before each update:" : "لازم تتراجع قبل كل تحديث:"));
      var nu = el("ul");
      D.needs_confirmation.forEach(function (x) { nu.appendChild(el("li", null, x)); });
      nc.appendChild(nu); body.appendChild(nc);
    }

    body.scrollTop = 0;
  }

  function open() {
    if (!ready) build();
    render();
    panel.hidden = false;
  }
  window.M2_FIRST_HOUR = open;

  function tile() {
    return true; // أول ساعة بقت جوه «معلومات مفيدة»
    var host = document.getElementById("h4cards");
    var ref = document.getElementById("h4cMu") || document.getElementById("h4cThen") || document.getElementById("h4cTr");
    if (!host || !ref) return false;
    if (document.getElementById("h4cFh")) return true;
    try {
      var t = ref.cloneNode(true);
      t.id = "h4cFh";
      var lb = t.querySelector(".lb");
      if (lb) lb.textContent = isEn() ? "First hour" : "أول ساعة بعد الهبوط";
      var ic = t.querySelector(".ic");
      if (ic) ic.style.display = "none";
      t.style.backgroundImage = 'linear-gradient(180deg,rgba(11,22,48,.10),rgba(11,22,48,.74)),url("then/3.jpg")';
      t.style.backgroundSize = "cover,cover";
      t.style.backgroundPosition = "center,center";
      t.style.backgroundRepeat = "no-repeat";
      t.style.color = "#f7eed8";
      if (lb) { lb.style.color = "#f7eed8"; lb.style.textShadow = "0 1px 6px rgba(0,0,0,.55)"; }
      t.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
      ref.insertAdjacentElement("afterend", t);
    } catch (e) {}
    return true;
  }
  function panel() {
    var host = document.getElementById("tools");
    if (!host) return false;
    var want = isEn() ? "The first hour after landing" : "أول ساعة بعد الهبوط";
    var b = document.getElementById("m2fhB");
    var g0 = document.getElementById("m2fhG");
    if (b) {
      if (b.textContent !== want) b.textContent = want;
      b.style.order = -2;
      if (g0) g0.style.order = -3;
      try {
        if (!g0 || host.firstElementChild !== g0 || g0.nextElementSibling !== b) {
          host.insertBefore(b, host.firstChild);
          if (g0) host.insertBefore(g0, host.firstChild);
        }
      } catch (e) {}
      return true;
    }
    try {
      var g = document.createElement("div");
      g.className = "tg"; g.id = "m2fhG";
      g.setAttribute("data-ar", "🕐 أول ساعة");
      g.setAttribute("data-en", "🕐 First hour");
      g.textContent = isEn() ? "🕐 First hour" : "🕐 أول ساعة";
      g.style.order = -3;
      b = document.createElement("button");
      b.type = "button"; b.id = "m2fhB"; b.textContent = want;
      b.style.order = -2;
      b.addEventListener("click", function (e) { e.preventDefault(); try { open(); } catch (x) {} }, true);
      host.insertBefore(b, host.firstChild);
      host.insertBefore(g, host.firstChild);
    } catch (e) {}
    return true;
  }
  function boot() {
    tile();
    panel();
    setTimeout(function () { tile(); panel(); }, 1500);
    setInterval(function () { try { tile(); } catch (e) {} try { panel(); } catch (e) {} }, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

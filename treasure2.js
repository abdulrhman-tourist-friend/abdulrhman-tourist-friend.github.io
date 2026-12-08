/* سر الكنز — النسخة الجديدة: ٥ مراحل، ٣ ألغاز + سؤال الكنز في كل مرحلة */
(function () {
  if (window.__m2tg) return;
  window.__m2tg = 1;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isEn() { try { return localStorage.getItem("lang") === "en"; } catch (e) { return false; } }
  function T(ar, en) { return isEn() ? en : ar; }
  function num(n) { return isEn() ? String(n) : ad(n); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }

  var KEY = "m2tg_v1";

  /* ====== المحطات ======
     كل محطة: ٤ أسماء من نفس المحافظة، أول ٣ فيهم ألغاز، والرابع سؤال الكنز.
     p = رقم المكان في M2_PLACES عشان «شوف المكان» يفتح قصته الحقيقية. */
  var STAGES = [
    {
      id: "giza", govAr: "الجيزة وسقارة", govEn: "Giza and Saqqara", badgeAr: "مستكشف الجيزة", badgeEn: "Giza Explorer",
      names: [
        { p: 1, ar: "الهرم الأكبر", en: "The Great Pyramid" },
        { p: 2, ar: "أبو الهول", en: "The Sphinx" },
        { p: 3, ar: "سقارة", en: "Saqqara" },
        { p: 4, ar: "دهشور", en: "Dahshur" }
      ],
      qs: [
        { c: 0, q: { ar: "مبنى قديم فضل واقف أكتر من ٤٥٠٠ سنة، بناه خوفو، وكان متغطي بكسوة ناعمة جت من طرة واتشالت على مر القرون. مين ده؟", en: "A building that has stood for more than 4,500 years, built by Khufu and once covered in smooth casing brought from Tura and stripped away over the centuries. What is it?" },
          why: { ar: "الهرم الأكبر كان طوله حوالي ١٤٦.٦ متر، ودلوقتي حوالي ١٣٨.٥ متر، لأن الكسوة اتشالت واتبنى بيها القاهرة. الحجر اللي فيه بيقرب من ٢.٣ مليون بلوكة، والجرانيت اللي جوه جاي من أسوان على بعد ٨٠٠ كيلومتر.", en: "The Great Pyramid was about 146.6 metres tall and is now about 138.5, because the casing was taken away and used to build Cairo. It holds close to 2.3 million blocks, and the granite inside came from Aswan, 800 kilometres away." } },
        { c: 1, q: { ar: "تمثال مالاتحتش من بلوكة جابت من محجر: النحاتين لقوا كتلة صخرية طالعة من الأرض في وسط الهضبة، وقشطوا فيها لحد ما طلع وش ملك على جسم أسد. مين؟", en: "A statue never cut from a block hauled out of a quarry: sculptors found bedrock rising out of the plateau and carved into it until a king's face came out on a lion's body. What is it?" },
          why: { ar: "طوله حوالي ٧٣ متر وارتفاعه حوالي ٢٠ متر، وعلى رأسه غطاء الرأس الملكي المخطط. يعني اتولد من الصخر اللي حواليه، مش اتبنى فوقه.", en: "It runs about 73 metres long and 20 metres high, with the striped royal headdress on top. It was born from the stone around it, not built on top of anything." } },
        { c: 2, q: { ar: "قبل المكان ده، الملوك كانوا بيتدفنوا في مصاطب مسطحة. وبعدها جه إمحوتب وقال: ليه نخليها مسطحة؟ خلينا نبني فوق بعض. أول هرم في مصر وأول مبنى ضخم في التاريخ من الحجر المنحوت.", en: "Before this place, kings were buried in flat mastabas. Then Imhotep asked: why keep it flat? Let us stack one on another. The first pyramid in Egypt and the first large building in history made of cut stone." },
          why: { ar: "هرم زوسر في سقارة: ستة مدرجات فوق بعض، ارتفاعه حوالي ٦٢ متر، وحوالين سنة ٢٦٧٠ قبل الميلاد.", en: "Djoser's pyramid at Saqqara: six steps stacked, about 62 metres high, around 2670 BC." } },
        { treasure: true, c: 0, q: { ar: "إيه أهم حاجة حصلت في المرحلة دي؟", en: "What is the biggest first that happened in this stage?" },
          why: { ar: "سقارة شافت أول مبنى ضخم في التاريخ اتبنى من الحجر المنحوت، وأول هرم في مصر، على إيد إمحوتب.", en: "Saqqara saw the first large building in history made of cut stone, and the first pyramid in Egypt, by Imhotep." } }
      ],
      tr: { ar: "أول مبنى ضخم في التاريخ اتبنى من الحجر المنحوت", en: "The first large building in history made of cut stone" }
    },
    {
      id: "luxor", govAr: "الأقصر", govEn: "Luxor", badgeAr: "مستكشف الأقصر", badgeEn: "Luxor Explorer",
      names: [
        { p: 6, ar: "معبد الكرنك", en: "Karnak" },
        { p: 7, ar: "معبد الأقصر", en: "Luxor Temple" },
        { p: 8, ar: "وادي الملوك", en: "Valley of the Kings" },
        { p: 9, ar: "الدير البحري", en: "Deir el-Bahari" }
      ],
      qs: [
        { c: 0, q: { ar: "مش معبد واحد، ده مدينة معابد اتبنت على مدى حوالي ألفين سنة، كل ملك زوّد فيها حاجة، واسمها القديم «إيبت إيسوت» يعني أخص الأماكن. مين؟", en: "Not one temple but a city of temples built over about two thousand years, each king adding something, its ancient name Ipet-isut, the most select of places. What is it?" },
          why: { ar: "الكرنك مكرس لآمون رع، ومعه موت وخونسو. كل جيل حط بصمته فوق بصمة اللي قبله.", en: "Karnak is dedicated to Amun-Re, with Mut and Khonsu. Each generation pressed its mark onto the one before." } },
        { c: 1, q: { ar: "معبد في وسط المدينة، البيوت والكافيهات حواليه والناس بتعدي جنبه كل يوم، اسمه القديم «إيبت ريسيت» يعني الحرم الجنوبي، بدأه أمنحتب التالت وزوّد فيه رمسيس التاني.", en: "A temple in the middle of the city, houses and cafes around it, people walking past daily. Its ancient name Ipet-resyt, the southern sanctuary. Amenhotep III began it and Ramesses II added to it." },
          why: { ar: "معبد الأقصر مش نسخة أصغر من الكرنك، ده معبد ليه وظيفة تانية خالص، والمسلة بتاعته من أشهر حاجات فيه.", en: "Luxor Temple is not a smaller Karnak. It had a different job altogether, and its obelisk is one of its best known features." } },
        { c: 2, q: { ar: "ملوك الدولة الحديثة عملوا عكس الأهرامات: دخلوا جوه الجبل عشان يختفوا. المكان فيه ٦٣ مقبرة معروفة بترقيم من KV1.", en: "New Kingdom kings did the opposite of the pyramids: they went into the mountain so they would disappear. The place holds 63 known tombs numbered from KV1." },
          why: { ar: "وادي الملوك اتحفرت فيه مقابر لملوك ونبلاء لحوالي ٥٠٠ سنة، من القرن الستاشر قبل الميلاد.", en: "Tombs were cut in the Valley of the Kings for kings and nobles for about 500 years, from the sixteenth century BC." } },
        { treasure: true, c: 0, q: { ar: "إيه الكنز الحقيقي في المرحلة دي؟", en: "What is the real treasure of this stage?" },
          why: { ar: "مدينة معابد اتبنت على مدى ألفين سنة، كل ملك زوّد فيها حاجة، وده اللي بيخلي الكرنك حاجة مالهاش زي.", en: "A city of temples built over two thousand years, each king adding to it, which is what makes Karnak unlike anything else." } }
      ],
      tr: { ar: "مدينة معابد اتبنت على مدى ألفين سنة", en: "A city of temples built over two thousand years" }
    },
    {
      id: "aswan", govAr: "أسوان", govEn: "Aswan", badgeAr: "مستكشف أسوان", badgeEn: "Aswan Explorer",
      names: [
        { p: 14, ar: "معبد فيلة", en: "Philae" },
        { p: 15, ar: "أبو سمبل", en: "Abu Simbel" },
        { p: 13, ar: "معبد كوم أمبو", en: "Kom Ombo" },
        { p: 12, ar: "معبد إدفو", en: "Edfu" }
      ],
      qs: [
        { c: 0, q: { ar: "معبد اتنقل من جزيرة لجزيرة، حجر حجر، عشان مايغرقش، ومكرس لإيزيس اللي عبادتها انتشرت في كل البحر المتوسط.", en: "A temple moved from one island to another, stone by stone, so it would not drown. It is dedicated to Isis, whose worship spread across the Mediterranean." },
          why: { ar: "فيلة كان اسمه «الجوهرة»، وبقى رمز لأكبر عملية إنقاذ أثري في التاريخ. بنائه الأساسي من العصر البطلمي واتزود في العصر الروماني.", en: "Philae was called the jewel, and it became the symbol of the greatest archaeological rescue in history. Its core is Ptolemaic and it was extended in Roman times." } },
        { c: 1, q: { ar: "معبد اتبنى عشان يخوّف الناس على حدود مصر الجنوبية، واجهته حوالي ٣٣ متر وفيها أربع تماثيل ضخمة لرمسيس التاني.", en: "A temple built to intimidate on Egypt's southern border, its facade about 33 metres wide with four colossal statues of Ramesses II." },
          why: { ar: "أبو سمبل اتبنى حوالي ١٢٦٤ قبل الميلاد، ومكرس لآمون رع ورع حوراختي وبتاح ولممسيس نفسه كإله.", en: "Abu Simbel was built around 1264 BC and dedicated to Amun-Re, Re-Horakhti, Ptah and to Ramesses himself as a god." } },
        { c: 2, q: { ar: "المعبد الوحيد في مصر المكرس لإلهين في نفس الوقت، كل واحد ليه قدس أقداس، وواقف على النيل مباشرة، ونصه لسوبيك التمساح.", en: "The only temple in Egypt dedicated to two gods at once, each with its own sanctuary, standing directly on the Nile, half of it for Sobek the crocodile." },
          why: { ar: "كوم أمبو اسمه القديم «نبو» يعني الذهب، واتبنى في العصر البطلمي بين ١٨٠ و٤٧ قبل الميلاد، والنص التاني لحورس الأكبر.", en: "Kom Ombo's ancient name was Nebo, meaning gold. It was built in the Ptolemaic period between 180 and 47 BC, and its other half is for Horus the Elder." } },
        { treasure: true, c: 0, q: { ar: "إيه أهم حكاية في المرحلة دي؟", en: "What is the biggest story in this stage?" },
          why: { ar: "أكبر عملية إنقاذ أثري في التاريخ: معبد فيلة اتنقل حجر حجر عشان مايغرقش.", en: "The greatest archaeological rescue in history: Philae was moved stone by stone so it would not drown." } }
      ],
      tr: { ar: "أكبر عملية إنقاذ أثري في التاريخ", en: "The greatest archaeological rescue in history" }
    },
    {
      id: "sinai", govAr: "سيناء والبحر الأحمر", govEn: "Sinai and the Red Sea", badgeAr: "مستكشف سيناء", badgeEn: "Sinai Explorer",
      names: [
        { p: 23, ar: "دير سانت كاترين", en: "Saint Catherine's" },
        { p: 45, ar: "سرابيط الخادم", en: "Serabit el-Khadim" },
        { p: 145, ar: "دير الأنبا أنطونيوس", en: "Monastery of St Anthony" },
        { p: 133, ar: "وادي مغارة", en: "Wadi Maghareh" }
      ],
      qs: [
        { c: 0, q: { ar: "دير تحت جبل موسى، بقاله أكتر من ١٤٠٠ سنة شغال من غير ما يتوقف، وأقدم دير مسيحي مأهول في العالم.", en: "A monastery below Mount Moses that has run for more than 1,400 years without a break, the oldest continuously inhabited Christian monastery in the world." },
          why: { ar: "دير سانت كاترين اتبنى بين ٥٤٨ و٥٦٥ ميلادية في عهد الإمبراطور جستنيان، على موقع «العليقة المشتعلة».", en: "Saint Catherine's was built between 548 and 565 AD under Emperor Justinian, on the site of the Burning Bush." } },
        { c: 1, q: { ar: "معبد صغير للإلهة حتحور على ارتفاع حوالي ٧٥٠ متر في وسط سيناء، حواليه مناجم فيروز، وفيه نقوش بيقول العلماء إنها أصل الحروف الأبجدية.", en: "A small temple to the goddess Hathor about 750 metres up in the middle of Sinai, turquoise mines around it, with carvings scholars say may be the origin of the alphabet." },
          why: { ar: "المصريين كانوا بيبعتوا بعثات تعدين لسيناء من عصر الدولة القديمة، ومن هنا جت فكرة الحروف.", en: "The Egyptians sent mining expeditions to Sinai from the Old Kingdom, and that is where the idea of letters came from." } },
        { c: 2, q: { ar: "في عمق جبال البحر الأحمر، على ٣٣٤ كيلومتر من القاهرة، أسسه أتباع أنطونيوس الكبير أبو الرهبنة المسيحية، ومن أقدم الأديرة في العالم.", en: "Deep in the Red Sea mountains, 334 kilometres from Cairo, founded by followers of Anthony the Great, the father of Christian monasticism, and among the oldest monasteries in the world." },
          why: { ar: "الاختيار كان مقصود: الدير مخفي في وادي بعيد عن البحر، لأن الرهبنة المصرية بدأت بالانفراد في الصحرا.", en: "The choice was deliberate: the monastery is hidden in a valley away from the sea, because Egyptian monasticism began with solitude in the desert." } },
        { treasure: true, c: 0, q: { ar: "إيه الكنز اللي في المرحلة دي؟", en: "What is the treasure of this stage?" },
          why: { ar: "أصل الحروف الأبجدية: نقوش صغيرة على الصخر في سرابيط الخادم، مش الفيروز، هي اللي خلت المكان مهم للعالم كله.", en: "The origin of the alphabet: small carvings on rock at Serabit el-Khadim, not the turquoise, are what made the place matter to the world." } }
      ],
      tr: { ar: "أصل الحروف الأبجدية", en: "The origin of the alphabet" }
    },
    {
      id: "alex", govAr: "إسكندرية والساحل", govEn: "Alexandria and the coast", badgeAr: "مستكشف إسكندرية", badgeEn: "Alexandria Explorer",
      names: [
        { p: 24, ar: "قلعة قايتباي", en: "Citadel of Qaitbay" },
        { p: 20, ar: "سرابيوم", en: "Serapeum" },
        { p: 46, ar: "مقابر كوم الشقافة", en: "Catacombs of Kom el Shoqafa" },
        { p: 81, ar: "فاروس", en: "Pharos" }
      ],
      qs: [
        { c: 0, q: { ar: "قلعة بناها السلطان قايتباي بين ١٤٧٧ و١٤٨٠ على موقع فنار الإسكندرية، واحد من عجائب الدنيا السبع، والحجر بتاعه دخل في بنائها.", en: "A fortress built by Sultan Qaitbay between 1477 and 1480 on the site of the Lighthouse of Alexandria, one of the seven wonders, whose stone went into its walls." },
          why: { ar: "السبب كان أمني: الإسكندرية كانت ميناء مهم، والقلعة اتبنت على أشهر مكان ضاع في التاريخ.", en: "The reason was security: Alexandria was a major port, and the citadel stands on the most famous lost site in history." } },
        { c: 1, q: { ar: "عمود جرانيت أحمر طوله حوالي ٢٧ متر ووزنه بيقرب من ١٠٠ طن، أكبر عمود من نوعه خارج روما، والناس بتسميه عمود السواري.", en: "A red granite column about 27 metres tall and close to 100 tonnes, the largest of its kind outside Rome, known as Pompey's Pillar." },
          why: { ar: "العمود روماني، اتبنى حوالي سنة ٣٠٠ ميلادية، والاسم اللي اتعلق بيه غلط، والسبب حكاية طويلة.", en: "The column is Roman, set up around 300 AD. The name attached to it is wrong, for a long story's worth of reasons." } },
        { c: 2, q: { ar: "مقبرة رومانية اتكشفت سنة ١٩٠٠ بالصدفة لما حمار وقع في حفرة، وفضلت مخفية أكتر من ١٧٠٠ سنة.", en: "A Roman tomb found by accident in 1900 when a donkey fell into a hole, after being hidden for more than 1,700 years." },
          why: { ar: "الاسم جاي من كلمة «شقافة» يعني قطع فخار، لأن المكان كان مليان شقف. المقبرة من القرن التاني الميلادي.", en: "The name comes from shuqafa, meaning pottery shards, because the spot was full of them. The tomb is from the second century AD." } },
        { treasure: true, c: 0, q: { ar: "إيه الكنز اللي في المرحلة دي؟", en: "What is the treasure of this stage?" },
          why: { ar: "فنار الإسكندرية، واحد من عجائب الدنيا السبع، اللي اتهدم بسبب زلازل، وحجره اتبنى بيه قلعة قايتباي.", en: "The Lighthouse of Alexandria, one of the seven wonders, brought down by earthquakes, its stone reused to build the citadel of Qaitbay." } }
      ],
      tr: { ar: "فنار الإسكندرية، واحد من عجائب الدنيا السبع", en: "The Lighthouse of Alexandria, one of the seven wonders" }
    }
  ];

  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!d || typeof d !== "object") d = {};
    if (!d.done) d.done = [];
    if (!d.badges) d.badges = [];
    if (typeof d.score !== "number") d.score = 0;
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

  var st = { screen: "map", stage: 0, qi: 0, tries: 0, picked: -1, revealed: false, order: null };

  function css() {
    if (document.getElementById("m2tg-css")) return;
    var s = document.createElement("style");
    s.id = "m2tg-css";
    s.textContent =
      "#m2tg{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;font-family:inherit;" +
      "background:linear-gradient(180deg,#0b1630,#12224a 55%,#0b1630);color:#f7eed8;overflow:auto;-webkit-overflow-scrolling:touch}" +
      "#m2tg.on{display:flex}" +
      "#m2tg .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 8px}" +
      "#m2tg .hd h2{margin:0;font-size:17px;font-weight:800;color:#e6c88a}" +
      "#m2tg .x{background:rgba(250,244,228,.12);border:0;color:#f7eed8;width:34px;height:34px;border-radius:50%;font-size:16px;cursor:pointer}" +
      "#m2tg .bd{padding:6px 16px calc(28px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:12px}" +
      "#m2tg .lead{margin:0;font-size:13px;line-height:1.7;color:#cfd8ea}" +
      "#m2tg .st{background:linear-gradient(180deg,rgba(230,200,138,.14),rgba(230,200,138,.05));border:1px solid rgba(230,200,138,.35);" +
      "border-radius:16px;padding:14px;display:flex;align-items:center;gap:12px;cursor:pointer}" +
      "#m2tg .st.lock{opacity:.45;cursor:default}" +
      "#m2tg .st.done{border-color:#2fa8a0}" +
      "#m2tg .st .no{width:38px;height:38px;border-radius:50%;background:#e6c88a;color:#0b1630;display:flex;align-items:center;" +
      "justify-content:center;font-weight:800;font-size:16px;flex:0 0 38px}" +
      "#m2tg .st .tx{flex:1;min-width:0}" +
      "#m2tg .st .tx b{display:block;font-size:14.5px;color:#f7eed8}" +
      "#m2tg .st .tx span{display:block;font-size:11.5px;color:#a9b6cc;margin-top:3px}" +
      "#m2tg .dots{display:flex;gap:6px;justify-content:center}" +
      "#m2tg .dots i{width:8px;height:8px;border-radius:50%;background:rgba(247,238,216,.25)}" +
      "#m2tg .dots i.on{background:#e6c88a}" +
      "#m2tg .dots i.ok{background:#2fa8a0}" +
      "#m2tg .hearts{font-size:15px;letter-spacing:2px}" +
      "#m2tg .qc{background:#fdf6e6;color:#14213d;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px}" +
      "#m2tg .qq{font-size:15px;font-weight:700;line-height:1.75}" +
      "#m2tg .opt{text-align:right;border:1px solid #e3d3ab;background:#fff;color:#14213d;border-radius:14px;padding:13px 14px;" +
      "font:700 14px inherit;font-family:inherit;cursor:pointer}" +
      "#m2tg .opt:disabled{opacity:.9;cursor:default}" +
      "#m2tg .opt.good{background:#e8f6ee;border-color:#2fa8a0;color:#146b3a}" +
      "#m2tg .opt.bad{background:#fdeaea;border-color:#e08b8b;color:#9c2222}" +
      "#m2tg .fb{border-radius:14px;padding:13px 14px;font-size:13.5px;line-height:1.75}" +
      "#m2tg .fb.ok{background:#e8f6ee;color:#146b3a;border:1px solid #b9e3c9}" +
      "#m2tg .fb.no{background:#fdf3dc;color:#8a5a10;border:1px solid #f0dcae}" +
      "#m2tg .row{display:flex;gap:8px}" +
      "#m2tg .row button{flex:1;border:0;border-radius:14px;padding:13px;font:800 14px inherit;font-family:inherit;cursor:pointer}" +
      "#m2tg .p1{background:linear-gradient(180deg,#e2c27a,#c9a24a);color:#14213d}" +
      "#m2tg .p2{background:rgba(250,244,228,.12);color:#f7eed8;border:1px solid rgba(250,244,228,.25)}" +
      "#m2tg .win{text-align:center;padding:20px 10px}" +
      "#m2tg .win .em{font-size:44px}" +
      "#m2tg .win h3{margin:10px 0 6px;font-size:18px;color:#e6c88a}" +
      "#m2tg .win p{margin:0;font-size:13px;color:#cfd8ea;line-height:1.7}" +
      "#m2tg .src{font-size:11px;color:#8fa0bb;line-height:1.7;word-break:break-word;overflow-wrap:anywhere}" +
      "#m2tg .qc .p2,#m2tg .ps .p2{background:#eef2f9;color:#14213d;border:1px solid #d6dfec}" +
      "#m2tg .hint{font-size:12.5px;color:#8a5a10;background:#fdf3dc;border:1px solid #f0dcae;border-radius:12px;padding:9px 12px;line-height:1.6}" +
      "#m2tg .ps{background:#fdf6e6;color:#14213d;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px}" +
      "#m2tg .ps h4{margin:0;font-size:15px}" +
      "#m2tg .ps p{margin:0;font-size:13px;line-height:1.8;color:#3c4a63;max-height:46vh;overflow:auto}";
    document.head.appendChild(s);
  }

  function host() { return document.getElementById("m2tg"); }

  function open() {
    css();
    var o = host();
    if (!o) {
      o = el("div");
      o.id = "m2tg";
      o.setAttribute("dir", isEn() ? "ltr" : "rtl");
      document.body.appendChild(o);
    }
    o.classList.add("on");
    st.screen = "map";
    render();
  }
  function close() { var o = host(); if (o) o.classList.remove("on"); }

  /* إغلاق مضمون من أول لمسة: بعض الطبقات تعيد رسم الصفحة على pointerdown قبل ما حدث click يوصل للزرار */
  try {
    window.addEventListener("pointerdown", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (!t.closest("#m2tg .x")) return;
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      e.preventDefault();
      close();
    }, true);
  } catch (err) {}

  function stageOpen(i, d) { return i === 0 || d.done.indexOf(STAGES[i - 1].id) >= 0; }

  function render() {
    var o = host(); if (!o) return;
    o.setAttribute("dir", isEn() ? "ltr" : "rtl");
    var d = load();
    o.innerHTML = "";

    var hd = el("div", "hd");
    var h2 = el("h2", null, T("سر الكنز الفرعوني", "The Pharaoh's Treasure"));
    var x = el("button", "x", "✕");
    x.setAttribute("aria-label", T("قفل", "Close"));
    x.addEventListener("click", close);
    hd.appendChild(x); hd.appendChild(h2);
    o.appendChild(hd);

    var bd = el("div", "bd");
    o.appendChild(bd);

    if (st.screen === "map") return mapScreen(bd, d);
    if (st.screen === "q") return qScreen(bd, d);
    if (st.screen === "win") return winScreen(bd, d);
  }

  function mapScreen(bd, d) {
    var lead = el("p", "lead", T("٥ مراحل، كل مرحلة ٣ ألغاز وسؤال كنز. ٣ محاولات في كل لغز، ومفيش وقت. اجمع النقاط وخد أوسمة المحافظات.", "Five stages, each with three riddles and a treasure question. Three tries per riddle, no timer. Collect points and governorate badges."));
    bd.appendChild(lead);
    var sc = el("div", "row");
    var c1 = el("div", "p2");
    c1.style.cssText = "flex:1;border-radius:14px;padding:10px;text-align:center;font-weight:800;font-size:13px;border:1px solid rgba(250,244,228,.25)";
    c1.textContent = T("نقاطك: ", "Points: ") + num(d.score);
    sc.appendChild(c1);
    bd.appendChild(sc);

    for (var i = 0; i < STAGES.length; i++) {
      var S = STAGES[i];
      var openOk = stageOpen(i, d);
      var doneOk = d.done.indexOf(S.id) >= 0;
      var row = el("div", "st" + (openOk ? "" : " lock") + (doneOk ? " done" : ""));
      var no = el("div", "no", doneOk ? "✓" : num(i + 1));
      var tx = el("div", "tx");
      var b = el("b", null, T(S.govAr, S.govEn));
      var sp = el("span", null, doneOk ? T("خلصت · " + S.badgeAr, "Done · " + S.badgeEn) : (openOk ? T("٣ ألغاز + سؤال الكنز", "3 riddles + treasure question") : T("مقفولة لحد ما تخلص اللي قبلها", "Locked until the one before is done")));
      tx.appendChild(b); tx.appendChild(sp);
      row.appendChild(no); row.appendChild(tx);
      if (openOk) {
        (function (idx) {
          row.addEventListener("click", function () { startStage(idx); });
        })(i);
      }
      bd.appendChild(row);
    }

    var reset = el("button", "p2", T("ابدأ من الأول", "Start over"));
    reset.style.cssText = "margin-top:6px;border-radius:14px;padding:12px;font:800 13px inherit;font-family:inherit;cursor:pointer";
    reset.addEventListener("click", function () {
      if (!confirm(T("هتمسح تقدمك ونقاطك. متأكد؟", "This clears your progress and points. Sure?"))) return;
      save({ done: [], badges: [], score: 0 });
      render();
    });
    bd.appendChild(reset);
  }

  function startStage(i) {
    st.screen = "q"; st.stage = i; st.qi = 0; st.tries = 0; st.picked = -1; st.revealed = false;
    st.order = null;
    render();
  }

  function shuffle4(seed) {
    var a = [0, 1, 2, 3], x = seed * 7919 + 13;
    for (var i = 3; i > 0; i--) {
      x = (x * 1103515245 + 12345) & 0x7fffffff;
      var j = x % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function qScreen(bd, d) {
    var S = STAGES[st.stage], Q = S.qs[st.qi];
    var dots = el("div", "dots");
    for (var k = 0; k < S.qs.length; k++) {
      dots.appendChild(el("i", k < st.qi ? "ok" : (k === st.qi ? "on" : "")));
    }
    bd.appendChild(dots);

    var meta = el("div");
    meta.style.cssText = "display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#a9b6cc";
    meta.appendChild(el("span", null, T(S.govAr, S.govEn) + " · " + T("سؤال ", "Question ") + num(st.qi + 1) + T(" من ", " of ") + num(S.qs.length)));
    var hearts = el("span", "hearts");
    var h = "";
    for (var q = 0; q < 3; q++) h += (q < 3 - st.tries ? "❤" : "♡");
    hearts.textContent = h;
    meta.appendChild(hearts);
    bd.appendChild(meta);

    var optText = [], correctIdx = 0;
    if (Q.treasure) {
      optText.push(T(S.tr.ar, S.tr.en));
      for (var z = 0; z < STAGES.length; z++) {
        if (STAGES[z].id !== S.id) optText.push(T(STAGES[z].tr.ar, STAGES[z].tr.en));
      }
      optText = optText.slice(0, 4);
      correctIdx = 0;
    } else {
      for (var y = 0; y < S.names.length; y++) optText.push(T(S.names[y].ar, S.names[y].en));
      correctIdx = Q.c;
    }

    var card = el("div", "qc");
    card.appendChild(el("div", "qq", T(Q.q.ar, Q.q.en)));

    if (!st.order) st.order = shuffle4(st.qi + st.stage * 5);
    var opts = st.order;

    for (var oi = 0; oi < opts.length; oi++) {
      (function (idx) {
        var btn = el("button", "opt", optText[idx]);
        var isCorrect = idx === correctIdx;
        if (st.revealed) {
          btn.disabled = true;
          if (isCorrect) btn.className = "opt good";
          else if (idx === st.picked) btn.className = "opt bad";
        } else if (idx === st.picked) {
          btn.disabled = true;
          btn.className = "opt bad";
        }
        btn.addEventListener("click", function () { answer(idx); });
        card.appendChild(btn);
      })(opts[oi]);
    }

    if (!st.revealed && st.tries > 0 && st.picked > -1) {
      var left = 3 - st.tries;
      var hint = el("div", "hint");
      hint.textContent = T("مش دي. جرب تاني، فاضل لك " + ad(left) + (left === 1 ? " محاولة" : " محاولات"),
        "Not that one. Try again, " + left + (left === 1 ? " try left" : " tries left"));
      card.appendChild(hint);
    }

    if (st.revealed) {
      var ok = st.picked === correctIdx;
      var fb = el("div", "fb " + (ok ? "ok" : "no"));
      fb.innerHTML = "<b>" + (ok ? T("صح.", "Correct.") : T("الإجابة الصح: ", "The answer: ") + optText[correctIdx] + ".") + "</b><br>" + T(Q.why.ar, Q.why.en);
      card.appendChild(fb);

      var row = el("div", "row");
      var see = el("button", "p2", T("شوف المكان", "See the place"));
      var pid = Q.treasure ? S.names[0].p : S.names[Q.c].p;
      see.addEventListener("click", function () { showPlace(pid); });
      var nxt = el("button", "p1", st.qi + 1 >= S.qs.length ? T("خلصت المرحلة", "Finish stage") : T("اللي بعده", "Next"));
      nxt.addEventListener("click", function () { nextQ(); });
      row.appendChild(see); row.appendChild(nxt);
      card.appendChild(row);
    }

    bd.appendChild(card);
  }

  function answer(idx) {
    var S = STAGES[st.stage], Q = S.qs[st.qi], d = load();
    if (st.revealed) return;
    var correctIdx = Q.treasure ? 0 : Q.c;
    if (idx === correctIdx) {
      var gain = st.tries === 0 ? 10 : (st.tries === 1 ? 5 : 3);
      d.score += gain;
      save(d);
      st.picked = idx; st.revealed = true;
      render();
      return;
    }
    st.picked = idx;
    st.tries++;
    if (st.tries >= 3) { st.revealed = true; }
    render();
  }

  function nextQ() {
    var S = STAGES[st.stage];
    if (st.qi + 1 < S.qs.length) {
      st.qi++; st.tries = 0; st.picked = -1; st.revealed = false; st.order = null;
      render();
      return;
    }
    var d = load();
    if (d.done.indexOf(S.id) < 0) d.done.push(S.id);
    if (d.badges.indexOf(S.badgeAr) < 0) d.badges.push(S.badgeAr);
    d.score += 5;
    save(d);
    st.screen = "win";
    render();
  }

  function winScreen(bd, d) {
    var S = STAGES[st.stage];
    var all = d.done.length >= STAGES.length;
    var w = el("div", "win");
    w.innerHTML = "<div class='em'>" + (all ? "🏆" : "🗝️") + "</div>" +
      "<h3>" + (all ? T("بقيت صائد الكنز", "You are the Treasure Hunter") : T("لقيت كنز المرحلة", "Stage treasure found")) + "</h3>" +
      "<p>" + T(S.govAr, S.govEn) + " · " + T(S.tr.ar, S.tr.en) + "</p>" +
      "<p style='margin-top:8px'>" + T("وسام جديد: ", "New badge: ") + T(S.badgeAr, S.badgeEn) + " · " + T("نقاطك: ", "Points: ") + num(d.score) + "</p>";
    bd.appendChild(w);

    var row = el("div", "row");
    var back = el("button", "p2", T("المراحل", "Stages"));
    back.addEventListener("click", function () { st.screen = "map"; render(); });
    row.appendChild(back);
    if (!all) {
      var nx = el("button", "p1", T("المرحلة اللي بعدها", "Next stage"));
      nx.addEventListener("click", function () { startStage(st.stage + 1); });
      row.appendChild(nx);
    }
    bd.appendChild(row);
  }

  function showPlace(pid) {
    var P = (window.M2_PLACES || []).filter(function (p) { return p.i === pid; })[0];
    var o = host(); if (!o) return;
    var old = document.getElementById("m2tg-ps");
    if (old) old.parentNode.removeChild(old);
    var box = el("div", "ps");
    box.id = "m2tg-ps";
    box.style.margin = "0 0 10px";
    if (!P) {
      box.innerHTML = "<h4>" + T("المكان", "Place") + "</h4><p>" + T("القصة مش محمّلة دلوقتي.", "The story is not loaded right now.") + "</p>";
    } else {
      var body = isEn() ? (P.se || P.s || "") : (P.s || P.se || "");
      var html = "<h4>" + T(P.ti || P.ar, P.te || P.en) + "</h4><p>" + body.replace(/</g, "&lt;") + "</p>";
      if (P.sr) html += "<div class='src'>" + T("المصدر: ", "Source: ") + P.sr + "</div>";
      box.innerHTML = html;
    }
    var cl = el("button", "p2", T("اقفل القصة", "Close story"));
    cl.style.cssText = "border-radius:12px;padding:10px;font:800 13px inherit;font-family:inherit;cursor:pointer";
    cl.addEventListener("click", function () { box.parentNode.removeChild(box); });
    box.appendChild(cl);
    var bd = o.querySelector(".bd");
    if (bd) bd.insertBefore(box, bd.firstChild);
  }

  /* ====== خانة في الرئيسية ====== */
  function homeCard() {
    try {
      var grid = document.getElementById("h4cards");
      if (!grid) return false;
      var old = document.getElementById("m2tgCard");
      if (old) {
        if (grid.contains(old)) return true;
        try { old.parentNode.removeChild(old); } catch (e) {}
      }
      var ref = null;
      var cands = ["h4cMap", "h4cTour"];
      for (var ci = 0; ci < cands.length && !ref; ci++) {
        var el2 = document.getElementById(cands[ci]);
        if (el2 && grid.contains(el2) && el2.querySelector(".lb")) ref = el2;
      }
      if (!ref) {
        var bs = grid.querySelectorAll("button");
        for (var i = 0; i < bs.length; i++) {
          if (bs[i].offsetParent !== null && bs[i].querySelector(".lb")) { ref = bs[i]; break; }
        }
      }
      if (!ref) return false;
      var t = ref.cloneNode(true);
      t.id = "m2tgCard";
      t.style.display = "";
      t.removeAttribute("aria-hidden");
      t.style.backgroundImage = "";
      t.style.backgroundColor = "";
      t.style.color = "";
      var lb = t.querySelector(".lb");
      if (!lb) return false;
      lb.textContent = T("سر الكنز", "Treasure Quest");
      lb.style.color = "";
      lb.style.textShadow = "";
      var ic = t.querySelector(".ic");
      if (ic) { ic.innerHTML = '<span style="font-size:20px;line-height:1">🗝️</span>'; ic.style.display = ""; }
      t.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
      ref.insertAdjacentElement("afterend", t);
      return true;
    } catch (e) { return false; }
  }

  /* ====== مدخل في التسلية والألعاب: نستقبل الضغط على سر الكنز ونفتح النسخة الجديدة ====== */
  function hookGames() {
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      var n = 0;
      while (t && n < 7) {
        var tx = (t.textContent || "").trim();
        if (tx && tx.length < 70 && /سر الكنز/.test(tx) && t.tagName !== "BODY" && t.tagName !== "HTML") {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          open();
          return;
        }
        t = t.parentNode; n++;
      }
    }, true);
  }

  function boot() {
    css();
    hookGames();
    homeCard();
    setInterval(function () { homeCard(); }, 1500);
  }

  window.M2_TREASURE_OPEN = open;
  if (document.body) boot(); else document.addEventListener("DOMContentLoaded", boot);
})();


  /* زرار قفل مهمة الفرعون كان تحت كارت البداية (z-index 6) فمكانش بيتداس */
  try {
    var __rx = document.createElement("style");
    __rx.id = "m2rx-fix";
    __rx.textContent = "#m2run .rx{z-index:7 !important}";
    document.head.appendChild(__rx);
  } catch (err) {}
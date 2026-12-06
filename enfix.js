/* enfix.js — يجعل واجهة إنجليزي إنجليزي بالكامل */
(function () {
  if (window.__m2enfix) return; window.__m2enfix = 1;

  var GOV = {
    "الأقصر":"Luxor","الإسكندرية":"Alexandria","القاهرة":"Cairo","أسوان":"Aswan","الجيزة":"Giza",
    "جنوب سيناء":"South Sinai","شمال سيناء":"North Sinai","الإسماعيلية":"Ismailia","البحر الأحمر":"Red Sea",
    "المنيا":"Minya","بورسعيد":"Port Said","سوهاج":"Sohag","قنا":"Qena","مطروح":"Matruh","أسيوط":"Asyut",
    "السويس":"Suez","الدقهلية":"Dakahlia","الغربية":"Gharbia","الشرقية":"Sharqia","دمياط":"Damietta",
    "الوادي الجديد":"New Valley","البحيرة":"Beheira","الفيوم":"Fayoum","القليوبية":"Qalyubia",
    "بني سويف":"Beni Suef","كفر الشيخ":"Kafr El Sheikh","مصر عام":"Egypt (general)",
    "محافظة غير محددة":"Unknown governorate","غير محدد":"Unknown"
  };
  var CAT = {
    "هرم":"pyramid","معبد":"temple","موقع":"site","مقبرة":"tomb","متحف":"museum","قلعة":"fortress",
    "مسجد":"mosque","كنيسة":"church","قصر":"palace","مدينة":"city","بحيرة":"lake","جزيرة":"island",
    "واحة":"oasis","دير":"monastery","شارع":"street","سوق":"market","متحف":"museum","تمثال":"statue",
    "معابد":"temples","مقابر":"tombs","أهرامات":"pyramids","منطقة":"area","حي":"district"
  };
  var UI = {
    "قريب مني":"Near me","الأقرب ليا":"Nearest to me","الأقرب ليك":"Nearest to you",
    "أسعار التذاكر الرسمية":"Official ticket prices","كل المحافظات":"All governorates",
    "أقدم الصور":"Oldest photos","احفظ":"Save","شارك":"Share","دليل صوتي":"Audio guide",
    "أحسن وقت للتصوير":"Best time to shoot","متحف الصور":"Photo museum","مصر زمان":"Old Egypt",
    "حاسبة السعر العادل":"Fair price calculator","مسافر جوه مصر؟":"Travelling inside Egypt?",
    "المواصلات والأسعار وحاسبة السعر العادل":"Transport, prices and the fair price calculator",
    "حدّد مكانك":"Set your location","المواصفات":"Details","الرئيسية":"Home","المفضلة":"Favorites",
    "الخريطة":"Map","المترجم":"Translator","الإعدادات":"Settings","دوّر على مكان أو محافظة...":"Search a place or governorate...",
    "بنجهز باقي الصور...":"Loading more photos...","مفيش نتايج":"No results",
    "مفيش إذن للموقع، بنرتب بالمحافظة":"No location permission, sorting by governorate",
    "اقرأ المزيد":"Read more","اقرأ أقل":"Read less","المصادر":"Sources",
    "ضيف التطبيق على شاشتك":"Add the app to your home screen",
    "واشتغل من غير نت":"and it works without internet",
    "آيفون: زرار المشاركة ← إضافة إلى الشاشة الرئيسية":"iPhone: Share button then Add to Home Screen",
    "أندرويد: القائمة ⋮ ← تثبيت التطبيق":"Android: menu ⋮ then Install app",
    "سعر التذكرة مش مؤكد، اتأكد من الموقع الرسمي قبل ما تروح.":"Ticket price not confirmed, check the official site before you go.",
    "دليل صوتي":"Audio guide","أحسن وقت للتصوير":"Best time to shoot",
    "أسعار التذاكر الرسمية":"Official ticket prices","قريب مني":"Near me",
    "الأقرب ليا":"Nearest to me","الشرق":"East","الغرب":"West","الشمال":"North","الجنوب":"South"
  };
  var RE = [
    [/^من\s+(\S+)\s+لـ\s*(\S+)\s+الصبح$/, function (m) { return "From " + m[1] + " to " + m[2] + " AM"; }],
    [/^من\s+(\S+)\s+لـ\s*(\S+)\s+(الصبح|الضهر|العصر|بالليل)$/, function (m) { return "From " + m[1] + " to " + m[2] + " " + (m[3] === "بالليل" ? "PM" : "AM"); }],
    [/^الشروق\s+(\S+)\s+الصبح\s+·\s+الغروب\s+(\S+)\s+(الصبح|العصر|بالليل)$/, function (m) { return "Sunrise " + m[1] + " AM · Sunset " + m[2] + " " + (m[3] === "الصبح" ? "AM" : "PM"); }],
    [/^(\S+)\s+مكان$/, function (m) { return m[1] + " places"; }],
    [/^(\S+)\s+مكان في\s+(\S+)\s+محافظة$/, function (m) { return m[1] + " places in " + m[2] + " governorates"; }],
    [/^(\S+)\s+صورة$/, function (m) { return m[1] + " photos"; }],
    [/^عقد\s+(\S+)$/, function (m) { return m[1] + "s"; }],
    [/^تاريخ غير معروف$/, function () { return "Unknown date"; }],
    [/^حوالي\s+(\S+)$/, function (m) { return "c." + m[1]; }],
    [/^([^·]+)\s+·\s+([^·]+)$/, function (m) {
      var a = m[1].trim(), b = m[2].trim();
      return (GOV[a] || a) + " · " + (CAT[b] || b);
    }],
    [/^\[(\S+)\]$/, function (m) { return "[" + m[1] + "]"; }],
    [/^أجانب\s+(\S+)\s+جنيه\s+·\s+مصريين\s+(\S+)\s+جنيه\s*\(طالب\s+(\S+)\s*\/\s*(\S+)\)$/, function (m) { return "Foreigners EGP " + m[1] + " · Egyptians EGP " + m[2] + " (student " + m[3] + " / " + m[4] + ")"; }],
    [/^دليل صوتي ل(.+)$/, function (m) { var g = m[1].replace(/^ل/, ""); return "Audio guide for " + (GOV[g] || g); }],
    [/^أحسن وقت تصوّر بيه (.+) النهارده$/, function (m) { var p = m[1].trim(); var te = titleEn(p) || p; return "Best time to shoot " + te + " today"; }],
    [/^مصريين\s+(\S+)\s+جنيه$/, function (m) { return "Egyptians EGP " + m[1]; }],
    [/^أجانب\s+(\S+)\s+جنيه$/, function (m) { return "Foreigners EGP " + m[1]; }]
  ];

  var AR_D = "٠١٢٣٤٥٦٧٨٩";
  function west(s) { return String(s).replace(/[٠-٩]/g, function (c) { return String(AR_D.indexOf(c)); }); }
  function isEn() { return (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0; }

  function titleEn(ar) {
    var P = window.M2_PLACES || [], i;
    for (i = 0; i < P.length; i++) if (P[i].ar === ar && P[i].te) return P[i].te;
    var best = null, bl = 0;
    for (i = 0; i < P.length; i++) {
      if (!P[i].ar || !P[i].te) continue;
      if (P[i].ar.length > 3 && ar.indexOf(P[i].ar) >= 0 && P[i].ar.length > bl) { best = P[i]; bl = P[i].ar.length; }
    }
    if (best) return ar.replace(best.ar, best.te);
    return null;
  }

  function fixNode(n) {
    if (n.nodeType !== 3) return;
    var raw = n.nodeValue;
    if (!raw) return;
    var t = raw.trim();
    if (!t) return;
    var bm = t.match(/^\[([٠-٩0-9]+)\]$/);
    if (bm) { n.nodeValue = raw.replace(t, "[" + west(bm[1]) + "]"); return; }
    var prefix = "";
    var core = t;
    var pm = t.match(/^([^\u0600-\u06FF\w]+)\s*(.+)$/);
    if (pm) { prefix = pm[1]; core = pm[2].trim(); }
    var out = null;
    if (UI[t]) out = UI[t];
    else if (UI[core]) out = prefix + " " + UI[core];
    if (!out) {
      for (var i = 0; i < RE.length; i++) {
        var m = core.match(RE[i][0]);
        if (m) { out = prefix + " " + RE[i][1](m); break; }
      }
    }
    if (!out && GOV[core]) out = prefix + " " + GOV[core];
    if (!out && CAT[core]) out = prefix + " " + CAT[core];
    if (!out) {
      var te = titleEn(core);
      if (!te) {
        var base = core.replace(/\s*\([^)]*\)\s*$/, "").trim();
        if (base && base !== core) te = titleEn(base);
      }
      if (te) out = prefix + " " + te;
    }
    if (out == null) return;
    out = west(out);
    n.nodeValue = raw.replace(t, out);
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
  function walk(root) {
    if (!root) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest(".m2nps,.m2npt,[data-noen]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var arr = [];
    while (tw.nextNode()) arr.push(tw.currentNode);
    for (var i = 0; i < arr.length; i++) { try { fixNode(arr[i]); } catch (e) {} }
  }

  var pending = null;
  function schedule() {
    if (!isEn()) return;
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { walk(document.body); } catch (e) {} }, 120);
  }

  function boot() {
    schedule();
    try {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
    setInterval(schedule, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

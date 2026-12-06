/* then7.js — خطة أيام من بيانات الأماكن الـ٣٠٠ (محلي بالكامل، بدون أي سيرفر) */
(function () {
  window.__m2dayplanEntered = (window.__m2dayplanEntered || 0) + 1;
  if (window.__m2dayplan) return; window.__m2dayplan = 1;

  // شكل فقاعات الشات: محاذاة يمين بدل justify، ومسافة تحت آخر رسالة عشان بار الكتابة
  try {
    var st = document.createElement("style");
    st.id = "m2chatfix";
    st.textContent =
      "#chat .msg .bub, #chat .msg .bub p, #chat .msg .bub div, #chat .msg .bub span{text-align:right !important;text-align-last:right !important}" +
      "#chat{padding-bottom:250px !important}" +
      "#chat .msg.bot .bub{padding-bottom:16px !important}";
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) {
    return String(n).replace(/(^|[^0-9])0(?=[0-9])/g, "$1").replace(/[0-9]/g, function (d) { return AR[+d]; });
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); })
      .replace(/[\u061F\u060C\u061B\u00AB\u00BB\u2018\u2019\u201C\u201D]/g, " ")
      .replace(/[^a-z0-9\u0600-\u06FF ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function stripAl(w) { return w.length > 4 && w.indexOf("ال") === 0 ? w.slice(2) : w; }

  var CITY = {
    "الاقصر": ["الاقصر", "اقصر", "luxor"], "القاهره": ["القاهره", "قاهره", "cairo"],
    "الجيزه": ["الجيزه", "جيزه", "giza"], "اسوان": ["اسوان", "aswan"],
    "الاسكندريه": ["الاسكندريه", "اسكندريه", "alexandria"],
    "البحر الاحمر": ["البحر الاحمر", "الغردقه", "غردقه", "hurghada", "red sea"],
    "جنوب سيناء": ["جنوب سيناء", "شرم الشيخ", "شرم", "sharm", "south sinai", "دهب", "dahab"],
    "مطروح": ["مطروح", "مرسي مطروح", "matrouh", "marsa matruh", "سيوه", "siwa"],
    "الفيوم": ["الفيوم", "فيوم", "fayoum", "fayum"], "المنيا": ["المنيا", "منيا", "minya"],
    "اسيوط": ["اسيوط", "asyut", "assiut"], "سوهاج": ["سوهاج", "sohag", "suhag"],
    "قنا": ["قنا", "qena"], "بني سويف": ["بني سويف", "beni sweif", "beni suef"],
    "الشرقيه": ["الشرقيه", "sharqia", "sharkia"], "الغربيه": ["الغربيه", "gharbia"],
    "الدقهليه": ["الدقهليه", "dakahlia"], "كفر الشيخ": ["كفر الشيخ", "kafr el sheikh", "kafr elsheikh"],
    "البحيره": ["البحيره", "beheira"], "المنوفيه": ["المنوفيه", "menoufia", "monufia"],
    "القليوبيه": ["القليوبيه", "qalyubia", "kalyobia"], "الاسماعيليه": ["الاسماعيليه", "ismailia"],
    "بورسعيد": ["بورسعيد", "port said"], "السويس": ["السويس", "suez"],
    "الوادي الجديد": ["الوادي الجديد", "new valley", "الخارجه", "kharga", "الداخله"],
    "شمال سيناء": ["شمال سيناء", "north sinai", "العريش"]
  };

  function places() { return window.M2_PLACES || []; }
  function govMatch(q) {
    var nq = " " + norm(q) + " ", gs = {}, i, k, a, best = null, bestLen = 0;
    for (i = 0; i < places().length; i++) gs[places()[i].g] = 1;
    for (k in CITY) {
      if (!gs[k] && !CITY[k]) continue;
      var al = CITY[k];
      for (i = 0; i < al.length; i++) {
        a = norm(al[i]);
        if (!a) continue;
        if (nq.indexOf(" " + a + " ") > -1 || nq.indexOf(" " + a) > -1) {
          if (a.length > bestLen) { bestLen = a.length; best = k; }
        }
      }
    }
    if (best) { for (var g in gs) if (norm(g) === best) return g; }
    return null;
  }

  var NUMW = { "يوم واحد": 1, "يومين": 2, "تلات ايام": 3, "ثلاثه ايام": 3, "تلاته ايام": 3, "اربع ايام": 4, "اربعه ايام": 4, "خمسه ايام": 5, "خمس ايام": 5, "اسبوع": 5, "يوم": 1, "ايام": 2, "ليالي": 2, "ليله": 1 };
  function days(q) {
    var s = norm(q), m = s.match(/(\d+)\s*(يوم|ايام|ليله|ليالي|days?|nights?)/);
    if (m) return Math.max(1, Math.min(6, parseInt(m[1], 10)));
    for (var k in NUMW) if (s.indexOf(k) > -1) return NUMW[k];
    m = s.match(/\b(one|two|three|four|five|six)\s+days?\b/);
    if (m) return { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 }[m[1]];
    if (/\b(day plan|itinerary|plan)\b/.test(s) && /(ايه|what|how)/.test(s)) return 2;
    return 0;
  }

  function findPlace(q) {
    var nq = " " + norm(q) + " ", qw = nq.split(" ").map(stripAl).filter(function (w) { return w.length >= 4; });
    var best = null, bestScore = 0;
    for (var i = 0; i < places().length; i++) {
      var p = places()[i];
      var names = [p.ar, p.en].filter(Boolean);
      for (var j = 0; j < names.length; j++) {
        var n = norm(names[j]), sc = 0;
        if (n.length >= 4 && nq.indexOf(" " + n + " ") >= 0) sc += 3;
        var wn = n.split(" ");
        for (var t = wn.length; t >= 1; t--) {
          var ph = wn.slice(0, t).join(" ");
          if (ph.length >= 5 && nq.indexOf(" " + ph + " ") >= 0) { sc += 3; break; }
        }
        for (var k = 0; k < qw.length; k++) if (n.indexOf(qw[k]) >= 0) sc++;
        if (sc > bestScore) { bestScore = sc; best = p; }
      }
    }
    return bestScore >= 1 ? best : null;
  }
  function isTimeQ(q) {
    var s = norm(q);
    return /(احسن وقت|افضل وقت|وقت اصور|وقت التصوير|اصور امتي|امتي اصور|تصوير|best time|photograph)/.test(s);
  }
  function isAboutQ(q) {
    var s = norm(q);
    return /(احكيلي|قوليلي|قولي عن|كلمني عن|عايز اعرف|معلومات عن|حكايه|ايه حكايه|tell me about)/.test(s);
  }
  var CATEN = { "موقع": "site", "معبد": "temple", "هرم": "pyramid", "مقبرة": "tomb", "متحف": "museum" };
  var GOVEN = { "الجيزة": "Giza", "الأقصر": "Luxor", "أسوان": "Aswan", "القاهرة": "Cairo", "الإسكندرية": "Alexandria", "المنيا": "Minya", "سوهاج": "Sohag", "قنا": "Qena", "أسيوط": "Asyut", "الفيوم": "Fayoum", "بني سويف": "Beni Suef", "البحر الأحمر": "Red Sea", "جنوب سيناء": "South Sinai", "شمال سيناء": "North Sinai", "مطروح": "Matrouh", "الوادي الجديد": "New Valley", "البحيرة": "Beheira", "الشرقية": "Sharqia", "الغربية": "Gharbia", "المنوفية": "Menoufia", "القليوبية": "Qalyubia", "الدقهلية": "Dakahlia", "كفر الشيخ": "Kafr El Sheikh", "دمياط": "Damietta", "بورسعيد": "Port Said", "الإسماعيلية": "Ismailia", "السويس": "Suez" };
  function catEn(c) { return CATEN[c] || "place"; }
  function govEn(g) { return GOVEN[g] || g || "Egypt"; }

  function timeAnswer(p, en) {
    var d = new Date(), t = null;
    try {
      var PT = window.PHOTO_TIMES || (typeof PHOTO_TIMES !== "undefined" ? PHOTO_TIMES : null);
      if (PT && PT.day) t = PT.day(p.la, p.lo, d.getFullYear(), d.getMonth() + 1, d.getDate());
    } catch (e) { t = null; }
    if (!t) return null;
    var w = t.bestDaylightWindow || t.bestWindow;
    if (en) {
      var et = "Best light for " + (p.en || p.ar) + " today:\n";
      et += "• " + w[0] + " to " + w[1] + ", the golden hour: the sun sits low and the light is warm.\n";
      et += "• Sunrise " + t.sunrise + ", sunset " + t.sunset + ", noon " + t.noon + " (the worst light of the day).\n";
      et += "• Stand so the sun hits from about " + t.standBearing + " degrees so the facade is lit.\n";
      et += "Tap the button below to open the place page.";
      return { text: et, list: [p], en: true };
    }
    var txt = "بص يا صاحبي، أحسن وقت تصور " + p.ar + " النهارده:\n";
    txt += "• من " + ar(w[0]) + " لـ " + ar(w[1]) + "، ده وقت الساعة الذهبية: الشمس واطية والنور دافي والصور بتطلع حلوة.\n";
    txt += "• الشروق " + ar(t.sunrise) + "، الغروب " + ar(t.sunset) + "، والزوال " + ar(t.noon) + " وهو أوحش وقت لأن الشمس فوق دماغك.\n";
    txt += "• قف والشمس تيجي من ناحية " + ar(t.standBearing) + " درجة تقريباً عشان وش المكان ينوّر.\n";
    txt += "دوس على الزرار تحت يفتحلك صفحة المكان وكل حكايته.";
    return { text: txt, list: [p], en: false };
  }
  function aboutAnswer(p, en) {
    var s = String(p.s || "").trim();
    if (en) {
      return { text: (p.en || p.ar) + " is a " + catEn(p.c) + " in " + govEn(p.g) + ". Tap the button below for its page: the full story, photos and the best time to shoot it.", list: [p], en: true };
    }
    if (!s) return null;
    var txt = p.ar + " (" + (p.c || "مكان") + " في " + (p.g || "مصر") + "):\n" + s;
    return { text: txt, list: [p], en: false };
  }

  function isPlanQ(q) {
    var s = norm(q);
    if (!s) return false;
    var want = /(اعمل ايه|أعمل ايه|اعمل ايه|خطه|برنامج|جدول|ارتب|انظم|ازور|اروح|أروح|روحه|زياره|رحلة|رحله|اقضي|يومين|ايام|يوم|plan|itinerary|things to do|what should i|visit|see in|days? in)/.test(s);
    if (!want) return false;
    if (/(مطعم|اكل|فنادق|فندق|تذاكر|سعر|اسعار|مواصلات|قطار|طيران|فين اكل|restaurant|hotel|price|ticket|transport|food)/.test(s) && !/(خطه|برنامج|يومين|ايام|plan|itinerary)/.test(s)) return false;
    return true;
  }

  function km(a, b, c, d) {
    var R = 6371, r = Math.PI / 180, dLa = (c - a) * r, dLo = (d - b) * r;
    var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }
  var TIER = { A: 3, B: 2, C: 1 };
  function pick(gov, d) {
    var pool = places().filter(function (p) { return p.g === gov; });
    pool.sort(function (a, b) {
      var t = (TIER[b.t] || 0) - (TIER[a.t] || 0);
      if (t) return t;
      return (b.w || 0) - (a.w || 0);
    });
    var take = Math.min(pool.length, Math.max(2, d * 4));
    var chosen = pool.slice(0, take);
    if (!chosen.length) return [];
    var anchor = chosen[0];
    for (var a2 = 0; a2 < chosen.length; a2++) if ((chosen[a2].w || 0) > (anchor.w || 0)) anchor = chosen[a2];
    var order = [anchor], rest = chosen.filter(function (x) { return x !== anchor; });
    while (rest.length) {
      var last = order[order.length - 1], bi = 0, bd = 1e9;
      for (var i = 0; i < rest.length; i++) {
        var dd = km(last.la, last.lo, rest[i].la, rest[i].lo);
        if (dd < bd) { bd = dd; bi = i; }
      }
      order.push(rest.splice(bi, 1)[0]);
    }
    return order;
  }

  function line(p, en) {
    var s = String(p.s || "").replace(/\s+/g, " ").trim();
    if (!s) return "";
    // first complete sentence only (period / question / exclamation / newline), never split on the Arabic comma
    var m = s.match(/^[^.?!]{12,}?[.?!]/);
    var out = m ? m[0] : s;
    if (!m && out.length > 150) {
      var cut = out.slice(0, 150);
      var sp = cut.lastIndexOf(" ");
      out = (sp > 90 ? cut.slice(0, sp) : cut) + "…";
    }
    return out.trim();
  }
  function isEn(q) { var t = String(q || ""); return (t.match(/[a-zA-Z]/g) || []).length > (t.match(/[\u0600-\u06FF]/g) || []).length; }

  function build(q) {
    if (!places().length) return null;
    if (!isPlanQ(q)) {
      var pp = findPlace(q), en0 = isEn(q);
      if (pp && isTimeQ(q)) return timeAnswer(pp, en0);
      if (pp && isAboutQ(q)) return aboutAnswer(pp, en0);
      return null;
    }
    var d = days(q); if (!d) d = 2;
    var gov = govMatch(q); if (!gov) return null;
    var list = pick(gov, d); if (list.length < 2) return null;
    var en = isEn(q);
    var per = Math.ceil(list.length / d);
    var out = [], i, day, k;
    out.push(en
      ? "🗺️ A " + d + "-day plan for " + govEn(gov) + " — " + list.length + " places from my list, grouped so you do not run around:"
      : "🗺️ خطة " + ar(d) + (d === 2 ? " يوم" : " أيام") + " في " + gov + " — " + ar(list.length) + " أماكن من اللي عندي، مرتبة جغرافياً عشان مش تلفف على الفاضي:");
    for (day = 0; day < d; day++) {
      var part = list.slice(day * per, day * per + per);
      if (!part.length) break;
      out.push("");
      var DN = ["الأول", "التاني", "التالت", "الرابع", "الخامس", "السادس"];
      out.push(en ? "📅 Day " + (day + 1) : "📅 اليوم " + (DN[day] || ar(day + 1)));
      for (k = 0; k < part.length; k++) {
        var p = part[k];
        var slot = k < Math.ceil(part.length / 2) ? (en ? "Morning" : "الصبح") : (en ? "Afternoon" : "بعد الضهر");
        out.push("• " + slot + ": " + (en ? (p.en || p.ar) + " (" + catEn(p.c) + ")" : p.ar + " (" + p.c + ") — " + line(p, en)));
      }
    }
    out.push("");
    out.push(en
      ? "Tap any place below to open its page: photos, the full story (in Arabic) and its best time to photograph."
      : "دوس على أي مكان تحت يفتحلك صفحته وقصته كاملة، وفي كل صفحة زرار «أحسن وقت للتصوير».");
    return { text: out.join("\n"), list: list, en: en, gov: gov, d: d };
  }

  function chipStyle(b) {
    b.type = "button";
    b.style.cssText = "display:inline-block;margin:5px 5px 0 0;padding:7px 11px;border:1px solid #d9c48b;border-radius:14px;background:#fffdf7;color:#3a2c10;font:inherit;font-size:13px;cursor:pointer";
  }
  function openPlace(name) {
    try {
      var q = document.getElementById("h4q");
      if (q) { var s = q.closest(".on"); if (s) s.classList.remove("on"); }
    } catch (e) {}
    var btn = document.getElementById("atb");
    if (btn) { try { btn.click(); } catch (e) {} }
    var n = 0, t = setInterval(function () {
      n++;
      var hs = document.querySelectorAll("#atbody .fi h3, #atbody .fi b, #atbody .m2np h3");
      for (var i = 0; i < hs.length; i++) {
        if (hs[i].textContent.indexOf(name) > -1) {
          clearInterval(t);
          var card = hs[i].closest(".fi") || hs[i];
          card.scrollIntoView({ block: "center" });
          card.style.transition = "box-shadow .3s";
          card.style.boxShadow = "0 0 0 3px #c9a24a";
          setTimeout(function () { try { card.style.boxShadow = ""; } catch (e) {} }, 2200);
          return;
        }
      }
      if (n > 24) clearInterval(t);
    }, 250);
  }

  function render(plan, q) {
    var ok = false;
    try {
      if (typeof window.add === "function") {
        try { window.add("me", String(q)); } catch (e) {}
        window.add("bot", plan.text, { id: "x-m2plan" }, true);
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) return false;
    setTimeout(function () {
      try {
        var bs = document.querySelectorAll("#chat .msg.bot .bub");
        var b = bs[bs.length - 1];
        if (!b) return;
        var wrap = document.createElement("div");
        wrap.style.marginTop = "10px";
        plan.list.forEach(function (p) {
          var bt = document.createElement("button");
          chipStyle(bt);
          bt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" style="vertical-align:-2px;margin-left:2px" aria-hidden="true"><path d="M12 2c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="#c9a24a"/></svg><span style="margin-right:5px">' + (plan.en ? (p.en || p.ar) : p.ar) + '</span>';
          bt.onclick = function () { openPlace(plan.en ? (p.ar || p.en) : p.ar); };
          wrap.appendChild(bt);
        });
        b.appendChild(wrap);
      } catch (e) {}
    }, 60);
    return true;
  }

  var synth = 0;
  function scrollEnd() {
    try {
      var c = document.getElementById("chat");
      if (c) c.scrollTop = c.scrollHeight;
      var se = document.scrollingElement || document.documentElement;
      if (se) se.scrollTop = se.scrollHeight;
      window.scrollTo(0, document.documentElement.scrollHeight);
    } catch (e) {}
  }
  function watchChat() {
    try {
      var c = document.getElementById("chat");
      if (!c || !window.MutationObserver || c.__m2watch) return;
      c.__m2watch = 1;
      new MutationObserver(function () { setTimeout(scrollEnd, 150); setTimeout(scrollEnd, 500); }).observe(c, { childList: true, subtree: true });
    } catch (e) {}
  }

  function dropUpd() {
    ["upd", "m2a2h"].forEach(function (id) {
      try {
        var u = document.getElementById(id);
        if (u) {
          u.hidden = true;
          u.style.setProperty("display", "none", "important");
          u.style.setProperty("bottom", "-9999px", "important");
        }
      } catch (e) {}
    });
  }
  document.addEventListener("input", function (ev) {
    try { var t = ev.target; if (t && t.id === "h4q") { dropUpd(); watchChat(); } } catch (e) {}
  }, true);
  watchChat();
  setTimeout(watchChat, 1500);
  setInterval(watchChat, 3000);

  window.M2_ASK_DEBUG = build;
  window.M2_DBG = { fp: findPlace, tq: isTimeQ, pq: isPlanQ, ta: timeAnswer, nm: norm };
  function paint(b, plan) {
    b.setAttribute("data-m2plan", "1");
    b.textContent = plan.text;
    var wrap = document.createElement("div");
    wrap.style.marginTop = "10px";
    plan.list.forEach(function (p) {
      var bt = document.createElement("button");
      chipStyle(bt);
      bt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" style="vertical-align:-2px;margin-left:2px" aria-hidden="true"><path d="M12 2c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="#c9a24a"/></svg><span style="margin-right:5px">' + (plan.en ? (p.en || p.ar) : p.ar) + '</span>';
      bt.onclick = function () { openPlace(plan.en ? (p.ar || p.en) : p.ar); };
      wrap.appendChild(bt);
    });
    b.appendChild(wrap);
  }

  function swapIn(plan) {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      try {
        var bs = document.querySelectorAll("#chat .msg.bot .bub");
        var b = bs[bs.length - 1];
        if (b) {
          var mine = b.getAttribute("data-m2plan") === "1";
          var ok = mine && b.textContent.indexOf(plan.text.slice(0, 25)) === 0;
          if (!ok) {
            paint(b, plan);
            dropUpd();
            setTimeout(function () { try { b.scrollIntoView({ block: "end" }); window.scrollBy(0, 170); } catch (e) {} }, 120);
            try { if (window.HOME4 && window.HOME4.hide) window.HOME4.hide(); } catch (e) {}
            try { document.body.classList.remove("h4on"); } catch (e) {}
          }
        }
      } catch (e) {}
      if (tries > 50) clearInterval(t);
    }, 200);
  }

  var lastSent = "";
  function watch(v) {
    var now = Date.now();
    if (v === lastSent && now - (watch._t || 0) < 1500) return;
    watch._t = now; lastSent = v;
    var plan = null;
    try { plan = build(v); } catch (e) { plan = null; }
    if (!plan) return;
    swapIn(plan);
  }
  document.addEventListener("keydown", function (ev) {
    try {
      if (ev.key !== "Enter") return;
      var t = ev.target;
      if (!t || t.id !== "h4q") return;
      var v = String(t.value || "").trim();
      if (v) setTimeout(function () { watch(v); }, 30);
    } catch (e) {}
  }, true);
  document.addEventListener("click", function (ev) {
    try {
      var t = ev.target;
      var btn = t && t.closest ? t.closest("#h4send") : null;
      if (!btn) return;
      var q = document.getElementById("h4q");
      var v = q ? String(q.value || "").trim() : "";
      if (v) setTimeout(function () { watch(v); }, 30);
    } catch (e) {}
  }, true);

  // passive: the app answers exactly as it always does (screen switch, scroll, everything),
  // then the data plan takes the place of the generic text
  function watch(v) {
    var plan = null;
    try { plan = build(v); } catch (e) { plan = null; }
    if (!plan) return;
    setTimeout(function () { swapIn(plan); }, 250);
  }
  document.addEventListener("keydown", function (ev) {
    try {
      if (ev.key !== "Enter") return;
      var t = ev.target;
      if (!t || t.id !== "h4q") return;
      var v = String(t.value || "").trim();
      if (v) watch(v);
    } catch (e) {}
  }, false);
  document.addEventListener("click", function (ev) {
    try {
      var t = ev.target;
      var btn = t && t.closest ? t.closest("#h4send") : null;
      if (!btn) return;
      var q = document.getElementById("h4q");
      var v = q ? String(q.value || "").trim() : "";
      if (v) watch(v);
    } catch (e) {}
  }, false);

  window.__m2dayplanReached = 1;
  window.M2_PLAN_DEBUG = function (q) {
    var st = {};
    try { st.planq = isPlanQ(q); } catch (e) { st.planqErr = String(e); }
    try { st.days = days(q); } catch (e) { st.daysErr = String(e); }
    try { st.gov = govMatch(q); } catch (e) { st.govErr = String(e); }
    try { st.norm = norm(q); } catch (e) {}
    var plan = null;
    try { plan = build(q); } catch (e) { st.buildErr = String(e); }
    if (plan) { st.n = plan.list.length; st.names = plan.list.map(function (p) { return p.ar; }); }
    return st;
  };
})();

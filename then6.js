window.M2_PHOTO_IDX={"تمثالا ممنون":{"n":6,"g":"الأقصر"},"الهرم الأكبر":{"n":78,"g":"الجيزة"},"حصن بابليون":{"n":9,"g":"القاهرة"},"دندرة":{"n":31,"g":"قنا"},"معبد الكرنك":{"n":211,"g":"الأقصر"},"أبيدوس":{"n":33,"g":"سوهاج"},"كلابشة":{"n":24,"g":"أسوان"},"أون":{"n":9,"g":"القاهرة"},"سرابيوم":{"n":13,"g":"الإسكندرية"},"مسجد السلطان حسن":{"n":4,"g":"القاهرة"},"قلعة صلاح الدين الأيوبي":{"n":7,"g":"القاهرة"},"مسجد محمد علي":{"n":16,"g":"القاهرة"},"أبو الهول":{"n":38,"g":"الجيزة"},"معبد الأقصر":{"n":171,"g":"الأقصر"},"معبد بيت الوالي":{"n":1,"g":"أسوان"},"أبو سمبل":{"n":54,"g":"أسوان"},"معبد إدفو":{"n":62,"g":"أسوان"},"منف":{"n":6,"g":"الجيزة"},"سقارة":{"n":34,"g":"الجيزة"},"معبد الدر":{"n":2,"g":"أسوان"},"أهرامات الجيزة":{"n":102,"g":"الجيزة"},"مدينة هابو":{"n":75,"g":"الأقصر"},"معبد فيلة":{"n":97,"g":"أسوان"},"إسنا":{"n":8,"g":"الأقصر"},"معبد الرامسيوم":{"n":46,"g":"الأقصر"},"أبو صير (البدرشين)":{"n":7,"g":"الجيزة"},"معبد كوم أمبو":{"n":149,"g":"أسوان"},"الدير البحري":{"n":37,"g":"الأقصر"},"جزيرة الفنتين":{"n":4,"g":"أسوان"},"مقابر بني حسن":{"n":8,"g":"المنيا"},"المدامود":{"n":1,"g":"الأقصر"},"معبد المحرقة":{"n":3,"g":"أسوان"},"هرم زوسر":{"n":12,"g":"الجيزة"},"مدينة طيبة الجنائزية":{"n":8,"g":"الأقصر"},"وادي الملوك":{"n":20,"g":"الأقصر"},"الجامع الأزهر":{"n":5,"g":"القاهرة"},"خان الخليلي":{"n":5,"g":"القاهرة"},"وادي السبوع":{"n":2,"g":"أسوان"},"المتحف المصري":{"n":13,"g":"القاهرة"},"الكاتبة نبوية موسى":{"n":1,"g":""},"تل العمارنة":{"n":6,"g":"المنيا"},"تل بسطة":{"n":3,"g":"الشرقية"},"دهشور":{"n":5,"g":"الجيزة"},"قلعة قايتباي":{"n":15,"g":"الإسكندرية"},"دير سانت كاترين":{"n":6,"g":"جنوب سيناء"},"معبد جرف حسين":{"n":1,"g":"أسوان"},"مسجد أحمد بن طولون":{"n":1,"g":"القاهرة"},"قصر إبريم":{"n":1,"g":"أسوان"},"واحة سيوة ومعبد آمون":{"n":7,"g":"مطروح"},"كابوريا - panoramio":{"n":1,"g":"الإسكندرية"},"كورنيش سوهاج - نادي التجديف - panoramio":{"n":1,"g":"سوهاج"},"شارع عبد الرؤوف من شرفة 02":{"n":1,"g":""}};
(function () {
  if (window.__m2p3) return; window.__m2p3 = 1;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function el(t, c, k) { var e = document.createElement(t); if (c) e.className = c; if (k != null) e.textContent = k; return e; }
  function km(a, b, c, d) {
    var R = 6371, r = Math.PI / 180, dLa = (c - a) * r, dLo = (d - b) * r;
    var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }
  var CSS = "" +
    "#m2at300{margin:10px 0 6px}" +
    "#m2atbar{display:flex;gap:8px;align-items:center;margin:4px 0 10px;flex-wrap:wrap}" +
    "#m2atnear{border:1px solid #c9a227;background:#fff;color:#1b2a4a;border-radius:999px;padding:8px 13px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
    "#m2atnear.on{background:#c9a227;color:#fff}" +
    "#m2atcnt{font-size:11.5px;color:#8b7a55}" +
    ".m2atg{margin:16px 0 8px;display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid #ece5d7;padding-bottom:6px}" +
    ".m2atg b{font-size:14px;color:#8a6a12}" +
    ".m2atg span{font-size:11px;color:#8b7a55}" +
    ".m2np{background:#fffdf7!important;border:1px solid #ece5d7!important;border-radius:14px!important;padding:12px 13px!important;margin:0 0 10px!important}" +
    ".m2np .m2npi{width:38px;height:38px;border-radius:11px;background:#f4ecd8;color:#8a6a12;display:flex;align-items:center;justify-content:center;font-size:19px;margin-bottom:8px}" +
    ".m2np h3{margin:0 0 4px!important;font-size:15px!important;color:#1b2a4a!important;font-weight:800!important}" +
    ".m2np .m2npm{font-size:11.5px;color:#8b7a55;margin-bottom:8px}" +
    ".m2np .m2nps{font-size:13px;line-height:1.95;color:#3c3323;white-space:pre-wrap}" +
    ".m2np .m2nps.clip{max-height:5.9em;overflow:hidden}" +
    ".m2np .m2npt{display:block;width:100%;text-align:right;margin-top:8px;border:0;background:transparent;color:#8a6a12;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;padding:0}" +
    ".m2np .m2npmu{display:block;width:100%;text-align:center;margin-top:10px;border:1px solid #c9a227;background:#fdf3d8;color:#6b5210;border-radius:10px;padding:9px 10px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}" +
    ".m2np .m2npsrc{margin-top:8px;font-size:11px;color:#8b7a55;line-height:1.8}" +
    ".m2np .m2npsrc a{color:#8a6a12;text-decoration:none;margin-left:8px}";
  var style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);

  var done = false, host = null, sections = [], cards = [], geo = null, near = false;

  function nm(x) {
    return String(x || "").replace(/[\u064B-\u0652]/g, "").replace(/[\u0623\u0625\u0622]/g, "\u0627")
      .replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064A").replace(/\s+/g, " ").trim();
  }
  function matchExisting(fi) {
    var la = parseFloat(fi.getAttribute("data-lat")), lo = parseFloat(fi.getAttribute("data-lon"));
    if (!window.M2_PLACES) return null;
    var h = fi.querySelector("h3");
    var t = nm((h ? h.textContent : "") + " " + (fi.getAttribute("data-par") || ""));
    var i, p;
    for (i = 0; i < window.M2_PLACES.length; i++) {
      p = window.M2_PLACES[i];
      if (t === nm(p.ar) || t.indexOf(nm(p.ar)) >= 0) return p;
    }
    if (isNaN(la) || isNaN(lo)) return null;
    var best = null, bd = 1.2;
    for (i = 0; i < window.M2_PLACES.length; i++) {
      p = window.M2_PLACES[i];
      var d = km(la, lo, p.la, p.lo);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  function photoQuery(name, gov) {
    var idx = window.M2_PHOTO_IDX; if (!idx) return null;
    var n = nm(name); if (!n || n.length < 3) return null;
    var best = null, bg = nm(gov || "");
    for (var k in idx) {
      var kn = nm(k); if (!kn) continue;
      if (kn === n || kn.indexOf(n) >= 0 || n.indexOf(kn) >= 0) {
        var sameGov = bg && idx[k].g && nm(idx[k].g) === bg;
        var score = idx[k].n + (sameGov ? 1000 : 0);
        if (!best || score > best.s) best = { q: k, n: idx[k].n, s: score };
      }
    }
    return best;
  }
  function catIcon(c) {
    var m = { "هرم": "▲", "معبد": "🏛", "مقبرة": "⚱", "متحف": "🖼", "قلعة": "🏰", "مسجد": "🕌", "كنيسة": "⛪", "موقع": "📍", "مدينة": "🏙", "دير": "✝", "تمثال": "🗿", "واحة": "🌴", "محمية": "🌿", "بحيرة": "💧", "قصر": "🏛" };
    return m[c] || "🏛";
  }
  function newCard(p) {
    var c = el("div", "fi m2np");
    c.setAttribute("data-lat", p.la);
    c.setAttribute("data-lon", p.lo);
    c.setAttribute("data-par", p.ar);
    c.setAttribute("data-city", p.g);
    var ic = el("div", "m2npi", catIcon(p.c));
    c.appendChild(ic);
    var h = el("h3", null, p.ar);
    c.appendChild(h);
    var meta = el("div", "m2npm", "📍 " + p.g + (p.c ? " · " + p.c : ""));
    c.appendChild(meta);
    if (p.s) {
      var s = el("div", "m2nps clip", p.s);
      c.appendChild(s);
      if (p.w > 45) {
        var b = el("button", "m2npt", "اقرأ المزيد");
        b.onclick = function () {
          var open = !s.classList.contains("clip");
          s.classList.toggle("clip");
          b.textContent = open ? "اقرأ المزيد" : "اقرأ أقل";
        };
        c.appendChild(b);
      }
    }
    var pq = photoQuery(p.ar, p.g);
    if (pq) {
      var pb = el("button", "m2npmu", "🏺 شوف صور المكان زمان (" + ar(pq.n) + " صورة)");
      pb.onclick = function () {
        try { if (window.M2_MUSEUM_SEARCH) window.M2_MUSEUM_SEARCH(pq.q); } catch (e) {}
      };
      c.appendChild(pb);
    }
    if (p.sr && p.sr.length) {
      var src = el("div", "m2npsrc");
      src.appendChild(document.createTextNode("المصادر: "));
      for (var i = 0; i < Math.min(3, p.sr.length); i++) {
        var a = el("a", null, "[" + ar(i + 1) + "]");
        a.href = p.sr[i]; a.target = "_blank"; a.rel = "noopener";
        src.appendChild(a);
      }
      c.appendChild(src);
    }
    return c;
  }
  function build() {
    var atb = document.getElementById("atbody");
    if (!atb || !window.M2_PLACES) return false;
    var old = atb.querySelectorAll(".fi");
    if (!old.length) return false;
    if (document.getElementById("m2at300")) return true;
    done = true;
    host = el("div");
    host.id = "m2at300";
    var bar = el("div"); bar.id = "m2atbar";
    var nearBtn = el("button", null, "📍 الأقرب ليا"); nearBtn.id = "m2atnear"; nearBtn.type = "button";
    nearBtn.onclick = function () { toggleNear(nearBtn); };
    bar.appendChild(nearBtn);
    var cnt = el("span", null, ar(window.M2_PLACES.length) + " مكان في " + ar(27) + " محافظة");
    cnt.id = "m2atcnt";
    bar.appendChild(cnt);
    host.appendChild(bar);
    atb.insertBefore(host, old[0]);

    var used = {}, groups = {};
    for (var i = 0; i < old.length; i++) {
      var m = matchExisting(old[i]);
      if (m && !used[m.i]) { used[m.i] = 1; old[i].setAttribute("data-m2id", m.i); groups[m.g] = groups[m.g] || []; groups[m.g].push(old[i]); }
      else { groups["أماكن تانية"] = groups["أماكن تانية"] || []; groups["أماكن تانية"].push(old[i]); }
    }
    var fresh = [];
    for (var j = 0; j < window.M2_PLACES.length; j++) {
      var p = window.M2_PLACES[j];
      if (used[p.i]) continue;
      var c = newCard(p);
      groups[p.g] = groups[p.g] || [];
      groups[p.g].push(c);
      fresh.push(c);
    }
    cards = [].concat(fresh);
    try {
      var olds = host.querySelectorAll(".fi:not(.m2np)");
      var oldsNames = [];
      for (var oi = 0; oi < olds.length; oi++) { var oh = olds[oi].querySelector("h3"); oldsNames.push(nm(oh ? oh.textContent : "")); }
      for (var ni = 0; ni < fresh.length; ni++) {
        var nh = fresh[ni].querySelector("h3");
        var nn = nm(nh ? nh.textContent : "");
        if (!nn) continue;
        for (var oj = 0; oj < oldsNames.length; oj++) {
          if (oldsNames[oj] && (oldsNames[oj].indexOf(nn) >= 0 || nn.indexOf(oldsNames[oj]) >= 0)) {
            if (fresh[ni].parentNode) fresh[ni].parentNode.removeChild(fresh[ni]);
            break;
          }
        }
      }
    } catch (e) {}
    var names = Object.keys(groups).sort(function (a, b) { return groups[b].length - groups[a].length; });
    sections = [];
    for (var k = 0; k < names.length; k++) {
      var hd = el("div", "m2atg");
      hd.appendChild(el("b", null, names[k]));
      hd.appendChild(el("span", null, ar(groups[names[k]].length) + " مكان"));
      host.appendChild(hd);
      for (var q = 0; q < groups[names[k]].length; q++) host.appendChild(groups[names[k]][q]);
      sections.push({ h: hd, g: names[k] });
    }
    try { cnt.textContent = ar(host.querySelectorAll(".fi").length) + " مكان في " + ar(names.length) + " محافظة"; } catch (e) {}
    return true;
  }
  function toggleNear(btn) {
    if (near) {
      near = false; btn.className = "";
      var names = {}, order = [];
      for (var i = 0; i < sections.length; i++) { sections[i].h.style.display = ""; }
      return;
    }
    if (!navigator.geolocation) return;
    btn.textContent = "بحدد مكانك...";
    navigator.geolocation.getCurrentPosition(function (pos) {
      geo = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      btn.textContent = "📍 الأقرب ليا"; btn.className = "on"; near = true;
      var all = [];
      for (var i = 0; i < sections.length; i++) {
        sections[i].h.style.display = "none";
        var n = host.children;
        for (var j = 0; j < n.length; j++) { }
      }
      var els = [];
      var kids = host.children;
      for (var k = 0; k < kids.length; k++) {
        var e = kids[k];
        if (e.className === "fi m2np" || (e.className && e.className.indexOf("fi") === 0 && e.hasAttribute("data-lat"))) {
          var la = parseFloat(e.getAttribute("data-lat")), lo = parseFloat(e.getAttribute("data-lon"));
          e._d = (isNaN(la) || isNaN(lo)) ? 1e9 : km(geo.lat, geo.lon, la, lo);
          els.push(e);
        }
      }
      els.sort(function (a, b) { return a._d - b._d; });
      for (var z = 0; z < els.length; z++) host.appendChild(els[z]);
    }, function () { btn.textContent = "📍 الأقرب ليا"; }, { timeout: 8000, maximumAge: 300000 });
  }
  function boot() {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      try { if (build()) { clearInterval(t); } } catch (e) { }
      if (tries > 60) clearInterval(t);
    }, 500);
    try {
      var mo = new MutationObserver(function () { try { if (!done) build(); } catch (e) { } });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) { }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* فنادق ومطاعم — أهم الفنادق والمطاعم في كل محافظة */
(function () {
  if (window.__m2hr) return;
  window.__m2hr = 1;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  var RTL = { ar: 1, ur: 1, fa: 1, he: 1 };
  function lang() { try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; } }
  function isRtl() { return !!RTL[lang()]; }
  function isEn() { return lang() !== "ar"; }
  function t(k, vars) { return window.M2T ? window.M2T(k, vars) : k; }
  function num(n) { return lang() === "ar" ? ad(n) : String(n); }
  function itemName(it) { return lang() === "ar" ? (it.n || it.nen || "") : (it.nen || it.n || ""); }
  function itemCity(it) { return lang() === "ar" ? (it.c || it.cen || "") : (it.cen || it.c || ""); }
  function itemDesc(it) {
    var d = it.d;
    if (d && typeof d === "object") return d[lang()] || d.en || d.ar || "";
    if (typeof it.d === "string") return lang() === "ar" ? it.d : (it.den || it.d);
    return it.den || "";
  }
  var CU = { "مصري": "egyptian", "مشويات": "grills", "أسماك": "seafood", "كشري": "koshary",
    "شرقي": "oriental", "أكل شارع مصري": "street", "قهوة": "cafe", "مشروبات": "cafe",
    "فول": "foul", "طعمية": "foul", "لبناني": "lebanese", "آيس كريم": "icecream",
    "حلويات": "dessert", "فرنسي": "french", "متوسطي": "mediterranean", "نوبي": "nubian",
    "أفريقي": "african", "إيطالي": "italian", "ستيك": "steak", "مخبوزات": "bakery",
    "فطور": "breakfast", "سيوي": "siwi", "حديث": "modern", "مأكولات بحرية": "seafood",
    "برجر": "burger", "كريب": "crepe", "ساندوتشات": "sandwiches", "بيتزا": "pizza",
    "سوري": "syrian", "يمني": "yemeni", "كافيه": "cafe" };
  function cuisine(it) {
    var cu = it.cu || "";
    if (/^[a-z0-9_]+$/.test(cu)) return t("cu." + cu);
    var ar = lang() === "ar";
    var parts = String(cu).split(" و"), out = [], i, p;
    for (i = 0; i < parts.length; i++) {
      p = parts[i].trim();
      if (!p) continue;
      out.push(CU[p] ? t("cu." + CU[p]) : (ar ? p : (it.cuen || p)));
    }
    if (!out.length) return ar ? cu : (it.cuen || cu);
    var uniq = [], j;
    for (j = 0; j < out.length; j++) if (uniq.indexOf(out[j]) < 0) uniq.push(out[j]);
    return uniq.join(ar ? " و " : " " + t("common.and") + " ");
  }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }

  function data() {
    var D = window.M2_HR || {};
    var govs = (D.govs || []).filter(function (g) { return !!g; });
    return govs;
  }

  var st = { screen: "govs", gi: 0, tab: "hotels" };

  function css() {
    if (document.getElementById("m2hr-css")) return;
    var s = document.createElement("style");
    s.id = "m2hr-css";
    s.textContent =
      "#m2hr{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;background:#fffaf0;color:#14213d;" +
      "font-family:system-ui,-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;overflow:auto;-webkit-overflow-scrolling:touch}" +
      "#m2hr.on{display:flex}" +
      "#m2hr .hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;justify-content:space-between;" +
      "padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;background:#0b1630;color:#f7eed8;" +
      "box-shadow:0 4px 14px #14213d2e}" +
      "#m2hr .hd h2{margin:0;font-size:16px;font-weight:800;color:#e6c88a}" +
      "#m2hr .hd .sp{flex:1}" +
      "#m2hr .bt{background:rgba(247,238,216,.14);border:1px solid rgba(247,238,216,.28);color:#f7eed8;" +
      "border-radius:50%;width:34px;height:34px;font-size:15px;cursor:pointer;line-height:1}" +
      "#m2hr .bd{padding:14px 14px calc(26px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:12px}" +
      "#m2hr .lead{margin:0 2px;font-size:12.5px;line-height:1.75;color:#5a6680}" +
      "#m2hr .gv{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
      "#m2hr .gc{background:#fff;border:1px solid #e6d3a3;border-radius:16px;padding:12px 12px 11px;cursor:pointer;" +
      "box-shadow:0 3px 12px #14213d14;display:flex;flex-direction:column;gap:4px;min-height:74px;justify-content:center}" +
      "#m2hr .gc b{font-size:14px;font-weight:800;line-height:1.35}" +
      "#m2hr .gc span{font-size:11px;color:#7a869c}" +
      "#m2hr .gc .em{font-size:15px;margin-bottom:2px}" +
      "#m2hr .seg{display:flex;gap:8px;background:#f3e9d2;border-radius:14px;padding:5px}" +
      "#m2hr .seg button{flex:1;border:0;background:transparent;border-radius:10px;padding:10px 6px;font:800 13px inherit;" +
      "font-family:inherit;color:#7a6a45;cursor:pointer}" +
      "#m2hr .seg button.on{background:#0b1630;color:#f7eed8}" +
      "#m2hr .it{background:#fff;border:1px solid #e6d3a3;border-radius:16px;padding:13px 14px;box-shadow:0 3px 12px #14213d14;" +
      "display:flex;flex-direction:column;gap:8px}" +
      "#m2hr .it .nm{font-size:14.5px;font-weight:800;line-height:1.35}" +
      "#m2hr .it .ct{font-size:11.5px;color:#7a869c;display:flex;align-items:center;gap:5px}" +
      "#m2hr .it .ds{font-size:12.5px;line-height:1.7;color:#3c4a63}" +
      "#m2hr .it .rw{display:flex;align-items:center;gap:8px;margin-top:2px}" +
      "#m2hr .tag{font-size:10.5px;font-weight:800;color:#7a5a10;background:#f7e9c4;border-radius:999px;padding:4px 9px}" +
      "#m2hr .map{margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px;border:1px solid #e6d3a3;" +
      "background:#fdf6e6;color:#14213d;border-radius:999px;padding:7px 12px;font:800 11.5px inherit;font-family:inherit;cursor:pointer}" +
      "#m2hr .empty{background:#fff;border:1px dashed #e0cfa0;border-radius:16px;padding:22px 16px;text-align:center;" +
      "font-size:12.5px;color:#7a869c;line-height:1.8}" +
      "#m2hr .empty b{display:block;font-size:13.5px;color:#14213d;margin-bottom:4px}" + "@media(min-width:720px){#m2hr .bd{max-width:1080px;margin:0 auto;width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;align-items:start}#m2hr .bd>.lead,#m2hr .bd>.seg,#m2hr .bd>.gv,#m2hr .bd>.empty{grid-column:1/-1}#m2hr .gv{grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}}";
    document.head.appendChild(s);
  }

  function host() {
    var o = document.getElementById("m2hr");
    if (!o) {
      o = el("div");
      o.id = "m2hr";
      document.body.appendChild(o);
    }
    return o;
  }

  function open() {
    css();
    var o = host();
    o.classList.add("on");
    st.screen = "govs";
    render();
  }
  function close() { var o = host(); if (o) o.classList.remove("on"); }

  function render() {
    var o = host();
    o.setAttribute("dir", isRtl() ? "rtl" : "ltr");
    o.innerHTML = "";
    var govs = data();

    var hd = el("div", "hd");
    var x = el("button", "bt", "✕");
    x.setAttribute("aria-label", t("common.close"));
    x.addEventListener("click", close);
    var h2 = el("h2", null, st.screen === "govs" ? t("hr.title")
      : (lang() === "ar" ? govs[st.gi].g : (govs[st.gi].gen || govs[st.gi].g)));
    var back = el("button", "bt", st.screen === "govs" ? "⌂" : "‹");
    back.style.visibility = st.screen === "govs" ? "hidden" : "visible";
    back.addEventListener("click", function () { st.screen = "govs"; render(); });
    hd.appendChild(x); hd.appendChild(h2); hd.appendChild(back);
    o.appendChild(hd);

    var bd = el("div", "bd");
    o.appendChild(bd);

    if (!govs.length) {
      var e0 = el("div", "empty", "<b>" + t("hr.notready_t") + "</b>" +
        t("hr.notready_s"));
      bd.appendChild(e0);
      return;
    }

    if (st.screen === "govs") {
      bd.appendChild(el("p", "lead", t("hr.pick")));
      var grid = el("div", "gv");
      for (var i = 0; i < govs.length; i++) {
        (function (idx) {
          var G = govs[idx];
          var c = el("div", "gc");
          var h = el("b", null, (lang() === "ar" ? G.g : (G.gen || G.g)));
          var s = el("span", null,
            t("hr.hotels") + " " + num((G.hotels || []).length) + " · " + t("hr.rests") + " " + num((G.rests || []).length));
          c.appendChild(h); c.appendChild(s);
          c.addEventListener("click", function () { st.gi = idx; st.screen = "list"; st.tab = "hotels"; render(); });
          grid.appendChild(c);
        })(i);
      }
      bd.appendChild(grid);
      return;
    }

    var G2 = govs[st.gi];
    var seg = el("div", "seg");
    var bh = el("button", st.tab === "hotels" ? "on" : "", t("hr.hotels") + " " + num((G2.hotels || []).length));
    var br = el("button", st.tab === "rests" ? "on" : "", t("hr.rests") + " " + num((G2.rests || []).length));
    bh.addEventListener("click", function () { st.tab = "hotels"; render(); });
    br.addEventListener("click", function () { st.tab = "rests"; render(); });
    seg.appendChild(bh); seg.appendChild(br);
    bd.appendChild(seg);

    var list = (st.tab === "hotels" ? G2.hotels : G2.rests) || [];
    if (!list.length) {
      bd.appendChild(el("div", "empty", "<b>" + t("hr.none_t") + "</b>" +
        t("hr.none_s", { x: st.tab === "hotels" ? t("hr.hotels") : t("hr.rests") })));
      return;
    }

    for (var k = 0; k < list.length; k++) {
      (function (it) {
        var card = el("div", "it");
        card.appendChild(el("div", "nm", itemName(it)));
        var ct = el("div", "ct");
        ct.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="#c9a24a" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>' +
          itemCity(it);
        card.appendChild(ct);
        card.appendChild(el("div", "ds", itemDesc(it)));
        var rw = el("div", "rw");
        var _stars = parseInt(it.st, 10) || 0;
        if (st.tab === "hotels" && _stars > 0) rw.appendChild(el("span", "tag", num(_stars) + " " + t("hr.stars")));
        if (st.tab === "rests" && it.cu) rw.appendChild(el("span", "tag", cuisine(it)));
        if (st.tab === "rests" && it.pr) rw.appendChild(el("span", "tag", t("hr.price" + it.pr)));
        var mb = el("button", "map", '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="#14213d" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>' + t("common.map"));
        mb.addEventListener("click", function () { openMap(it); });
        rw.appendChild(mb);
        card.appendChild(rw);
        bd.appendChild(card);
      })(list[k]);
    }
  }

  function openMap(it) {
    var q = (it.la && it.lo) ? (it.la + "," + it.lo) : ((it.nen || it.n) + " " + (it.cen || it.c || "") + " Egypt");
    var url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
    try { window.open(url, "_blank"); } catch (e) { location.href = url; }
  }

  /* مدخل جوه شاشة «معلومات مفيدة» جنب «أماكن سياحية» */
  function decorate(b, atb) {
    var lbl = "\uD83C\uDFE8 " + t("hr.title");
    if (b.textContent !== lbl) b.textContent = lbl;
    if (b.__m2hrStyled) return;
    b.__m2hrStyled = 1;
    b.setAttribute("data-m2hr", "1");
    try {
      var cs = getComputedStyle(atb);
      var props = ["background","backgroundImage","backgroundColor","color","border","borderRadius","borderColor","borderWidth","borderStyle",
        "padding","paddingTop","paddingBottom","paddingLeft","paddingRight","margin","marginTop","marginBottom","marginLeft","marginRight",
        "font","fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","display","alignItems","justifyContent","gap",
        "width","minWidth","maxWidth","height","minHeight","boxShadow","textAlign","textTransform","textShadow","boxSizing","flex"];
      for (var pi = 0; pi < props.length; pi++) {
        var v = cs[props[pi]];
        if (v) b.style[props[pi]] = v;
      }
      b.style.boxSizing = "border-box";
      b.style.cursor = "pointer";
      b.style.marginTop = cs.marginTop;
    } catch (e) {}
    b.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      open();
    }, true);
  }

  function hookInfo() {
    try {
      var atb = document.getElementById("atb");
      var b = document.getElementById("m2hrb");
      if (!b || !atb) return false;
      decorate(b, atb);
      return true;
    } catch (e) { return false; }
  }

  /* لو الشيت أعاد الرسم، بنزيّن الزرار من جديد عند أول ضغطة عليه */
  function delegate() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      while (t && t !== document.body) {
        if (t.id === "m2hrb") {
          var atb = document.getElementById("atb");
          if (atb) decorate(t, atb);
          e.preventDefault();
          e.stopPropagation();
          if (e.stopImmediatePropagation) e.stopImmediatePropagation();
          open();
          return;
        }
        t = t.parentNode;
      }
    }, true);
  }

  function seq(list, done) {
    if (!list.length) { done(); return; }
    var sc = document.createElement("script");
    sc.src = list[0];
    sc.onload = function () { seq(list.slice(1), done); };
    sc.onerror = function () { seq(list.slice(1), done); };
    document.head.appendChild(sc);
  }

  function boot() {
    css();
    var go = function () {
      delegate();
      try { var _o = host(); if (_o && _o.className.indexOf("on") >= 0) render(); } catch (e) {}
      var n = 0;
      var iv = setInterval(function () {
        n++;
        var ok = hookInfo();
        if (ok || n > 60) clearInterval(iv);
      }, 1000);
    };
    var _c = "ar";
    try { _c = (window.M2I18N && window.M2I18N.cur) ? window.M2I18N.cur() : (localStorage.getItem("lang") || "ar"); } catch (e) { _c = "ar"; }
    var _has = function (k) { return !!(window.M2I18N && window.M2I18N.has && window.M2I18N.has(k)); };
    var _lst = [];
    if (!_has("ar")) _lst.push("m2i18n.js", "langs/ar.js");
    if (!_has("en")) _lst.push("langs/en.js");
    if (_c && _c !== "ar" && _c !== "en") _lst.push("langs/" + _c + ".js");
    seq(_lst, go);
  }

  window.M2_HR_OPEN = open;
  if (document.body) boot(); else document.addEventListener("DOMContentLoaded", boot);
})();

/* --- splash: new logo, no location chip; home: no treasure card, arabic labels, clearer background, pull to refresh --- */
(function () {
  if (window.__m2spl) return;
  window.__m2spl = 1;
  var st = document.createElement("style");
  st.textContent = "@keyframes m2lg{from{transform:translateY(0) scale(1)}to{transform:translateY(-9px) scale(1.03)}}"
    + "#splash #pyr.m2logo{width:min(72vw,300px);height:auto;margin-top:5vh;border-radius:20px;box-shadow:0 14px 34px rgba(0,0,0,.38);animation:m2lg 3.4s ease-in-out infinite alternate}"
    + "#home4 #m2tgCard{display:none!important}"
    + "#h4cTour .lb,#h4cTour{white-space:nowrap!important;font-size:12.5px!important}"
    + "#home4 #h4cards #h4cInfo{grid-column:1/-1!important}"
    + "#fdb{display:none!important}"
    + "#m2plc{display:none!important}"
    + "#home4{background-image:linear-gradient(#fdf6e9 0%,#fdf6e9 45%,#fdf6e9 100%)!important}"
    + "#m2ptr{position:fixed;top:0;left:0;right:0;height:0;display:flex;align-items:center;justify-content:center;background:#14213d;color:#f4e3b3;font:700 13px/1 inherit;overflow:hidden;z-index:99;transition:height .18s}";
  (document.head || document.documentElement).appendChild(st);

  function lang() {
    try { return localStorage.getItem("lang") || localStorage.getItem("m2lang") || "ar"; } catch (e) { return "ar"; }
  }
  function load() {
    if (!window.LOGO && !window.__m2lgl) {
      window.__m2lgl = 1;
      var s = document.createElement("script");
      s.src = "/logo.js?v=1";
      (document.head || document.documentElement).appendChild(s);
    }
  }
  function ready() {
    load();
    var tgc = document.getElementById("m2tgCard");
    if (tgc && tgc.parentNode) { try { tgc.parentNode.removeChild(tgc); } catch (e) {} }
    var pyr = document.getElementById("pyr");
    if (pyr && window.LOGO && pyr.tagName.toLowerCase() !== "img") {
      var img = document.createElement("img");
      img.id = "pyr";
      img.className = "m2logo";
      img.alt = "";
      img.src = window.LOGO;
      pyr.parentNode.replaceChild(img, pyr);
    }
    var spEl = document.getElementById("splash");
    var splashOn = !!(spEl && getComputedStyle(spEl).display !== "none");
    var top = document.getElementById("a2hs");
    if (top) top.style.display = splashOn ? "none" : "";
    var dup = document.getElementById("m2a2h");
    if (dup) dup.style.display = "none";
    try {
      var lg = lang();
      var tour = document.getElementById("h4cTour");
      if (tour) {
        var lb = tour.querySelector(".lb") || tour;
        var txt = (lb.textContent || "").trim();
        if (lg === "ar" && /audio\s*tour/i.test(txt)) lb.textContent = "جولة صوتية بالـGPS";
        else if (lg !== "ar" && /جولة صوتية/.test(txt)) lb.textContent = "GPS audio tour";
      }
      var then = document.getElementById("h4cThen");
      if (then) {
        var lb2 = then.querySelector(".lb") || then;
        var t2 = (lb2.textContent || "").trim();
        if (lg === "ar" && /^old egypt$/i.test(t2)) lb2.textContent = "مصر زمان";
        else if (lg !== "ar" && /^مصر زمان$/.test(t2)) lb2.textContent = "Old Egypt";
      }
    } catch (e) {}
  }

  /* pull to refresh */
  var sy = 0, sx = 0, armed = false, dist = 0, ptrEl = null;
  function scrollerFrom(el) {
    while (el && el !== document.body && el !== document.documentElement) {
      var cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 4) return el;
      el = el.parentElement;
    }
    var se = document.scrollingElement || document.documentElement;
    return se;
  }
  function ptr() {
    if (ptrEl && ptrEl.parentNode) return ptrEl;
    ptrEl = document.createElement("div");
    ptrEl.id = "m2ptr";
    ptrEl.textContent = "اسحب للتحديث";
    (document.body || document.documentElement).appendChild(ptrEl);
    return ptrEl;
  }
  document.addEventListener("touchstart", function (e) {
    if (!e.touches || e.touches.length !== 1) { armed = false; return; }
    var t = e.touches[0];
    var sc = scrollerFrom(e.target);
    armed = !!(sc && sc.scrollTop <= 0) && t.clientY < window.innerHeight * 0.55;
    sx = t.clientX;
    sy = t.clientY;
    dist = 0;
  }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!armed || e.touches.length !== 1) return;
    var t = e.touches[0];
    var dy = t.clientY - sy, dx = Math.abs(t.clientX - sx);
    if (dy <= 0 || dx > Math.abs(dy)) { dist = 0; if (ptrEl) ptrEl.style.height = "0px"; return; }
    dist = Math.min(dy, 130);
    var el = ptr();
    el.style.height = Math.round(dist * 0.45) + "px";
    el.textContent = dist > 95 ? "سيب عشان تحدّث" : "اسحب للتحديث";
  }, { passive: true });
  document.addEventListener("touchend", function () {
    if (!armed) return;
    armed = false;
    if (dist > 95) {
      if (ptrEl) { ptrEl.style.height = "44px"; ptrEl.textContent = "بيحدّث…"; }
      location.reload();
    } else if (ptrEl) {
      ptrEl.style.height = "0px";
    }
    dist = 0;
  }, { passive: true });

  ready();
  document.addEventListener("DOMContentLoaded", ready);
  try { new MutationObserver(ready).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch (e) {}
  try { window.addEventListener("hashchange", ready); } catch (e) {}
})();

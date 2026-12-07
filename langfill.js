/* langfill.js — يترجم نصوص الواجهة القديمة حسب اللغة الحالية */
(function () {
  if (window.__m2lf) return;
  window.__m2lf = 1;
  var MAP = {
    "تحب تعرف إيه عن مصر يا صاحبي؟": "fill.ask",
    "What do you want to know about Egypt, my friend?": "fill.ask",
    "أول ساعة بعد الهبوط": "fill.afterlanding",
    "First hour after landing": "fill.afterlanding",
    "The first hour after landing": "fill.afterlanding",
    "أسعار التذاكر الرسمية": "fill.tickets",
    "Official ticket prices": "fill.tickets",
    "اختار سؤال": "fill.pickq",
    "Choose a question": "fill.pickq",
    "أول ساعة": "ui.fh",
    "First hour": "ui.fh",
    "التاريخ": "fill.date",
    "Date": "fill.date",
    "ابدأ": "fill.start",
    "Start": "fill.start",
    "مصر زمان": "ui.oldegypt",
    "Old Egypt": "ui.oldegypt",
    "SIM & internet": "ui.sim",
    "SIM et internet": "ui.sim",
    "SIM and internet": "ui.sim",
    "Tips & scams": "ui.tips",
    "Pourboires et arnaques": "ui.tips",
    "Places & fun": "ui.fun",
    "Sorties et loisirs": "ui.fun"
  };
  var PH = {
    "Type your question here": "fill.ph",
    "اكتب سؤالك هنا": "fill.ph",
    "Ask your question": "fill.ph"
  };
  var AR = [], i;
  for (i in MAP) if (Object.prototype.hasOwnProperty.call(MAP, i)) AR.push(i);
  AR.sort(function (a, b) { return b.length - a.length; });
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1 };
  var VER = "?v=5";
  var lastLoad = 0;

  window.M2F = function (k, fb) {
    var v = window.M2T ? window.M2T(k) : k;
    return (v && v !== k) ? v : fb;
  };

  function lang() { try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; } }
  function dictOk() {
    try { return !!(window.M2I18N && window.M2I18N.get && window.M2I18N.get("fill.start")); } catch (e) { return false; }
  }
  function loadLang() {
    var c = lang();
    if (c === "ar" || dictOk()) return;
    var now = Date.now();
    if (now - lastLoad < 4000) return;
    lastLoad = now;
    try {
      var s = document.createElement("script");
      s.src = "langs/" + c + ".js" + VER;
      s.onload = schedule;
      s.onerror = function () {};
      document.head.appendChild(s);
    } catch (e) {}
  }
  function tr(k) {
    var v = window.M2T ? window.M2T(k) : k;
    return (v && v !== k) ? v : null;
  }
  function fix(n) {
    var raw = n.nodeValue;
    if (!raw) return;
    var core = raw.trim();
    if (!core) return;
    var plain = core.replace(/^[^\u0600-\u06FFA-Za-z]+/, "").trim();
    if (!plain) return;
    var key = MAP[plain];
    if (key) {
      var v = tr(key);
      if (v && v !== plain && raw.indexOf(plain) >= 0) n.nodeValue = raw.replace(plain, v);
      return;
    }
    if (!/[\u0600-\u06FF]/.test(plain)) return;
    for (var j = 0; j < AR.length; j++) {
      var ar = AR[j];
      if (ar.length < 6 || plain.indexOf(ar) < 0) continue;
      var v2 = tr(MAP[ar]);
      if (!v2 || v2 === ar) return;
      var next = raw.split(ar).join(v2);
      if (n.nodeValue !== next) n.nodeValue = next;
      return;
    }
  }
  function walk() {
    if (lang() === "ar" || !document.body) return;
    if (!dictOk()) { loadLang(); return; }
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var arr = [], k;
    while (tw.nextNode()) arr.push(tw.currentNode);
    for (k = 0; k < arr.length; k++) { try { fix(arr[k]); } catch (e) {} }
    try {
      var ins = document.querySelectorAll("input[placeholder],textarea[placeholder]");
      for (k = 0; k < ins.length; k++) {
        var ph = (ins[k].getAttribute("placeholder") || "").trim();
        var pk = PH[ph];
        if (!pk) continue;
        var pv = tr(pk);
        if (pv && pv !== ph) ins[k].setAttribute("placeholder", pv);
      }
    } catch (e) {}
    try { shb(); } catch (e) {}
    try { poscss(); } catch (e) {}
  }
  function shb() {
    var b = document.getElementById("shb");
    if (!b) return;
    var v = tr("ui.shb");
    if (v && b.textContent.trim() !== v) b.textContent = v;
    if (b.getAttribute("data-m2sh") === "1") return;
    b.setAttribute("data-m2sh", "1");
    b.addEventListener("click", function (ev) {
      var url = location.href;
      var done = function () {
        var old = b.textContent;
        b.textContent = "\u2705";
        setTimeout(function () { b.textContent = old; }, 1400);
      };
      try {
        if (navigator.share) {
          if (ev && ev.preventDefault) ev.preventDefault();
          navigator.share({ title: document.title, url: url }).then(done).catch(function () {});
          return;
        }
      } catch (e) {}
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) { ok = false; }
      if (ok) { if (ev && ev.preventDefault) ev.preventDefault(); done(); return; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          if (ev && ev.preventDefault) ev.preventDefault();
          navigator.clipboard.writeText(url).then(done).catch(function () {});
        }
      } catch (e) {}
    });
  }
  function poscss() {
    if (document.getElementById("m2lfpos")) return;
    var s = document.createElement("style");
    s.id = "m2lfpos";
    s.textContent = "@media (min-width:1200px){" +
      "#m2prBtn{left:auto!important;right:20px!important;bottom:96px!important;max-width:320px!important;box-shadow:0 8px 22px rgba(20,33,61,.32)!important}" +
      "#m2tchip{left:auto!important;right:20px!important;bottom:152px!important}" +
      "}" + "@media (max-width:700px){#m2tchip{display:none!important}}";
    (document.head || document.documentElement).appendChild(s);
    try {
      if (window.__chipoff) return;
      window.__chipoff = 1;
      var off = function () {
        if (window.innerWidth > 700) return;
        var c = document.getElementById("m2tchip");
        if (c && c.style.display !== "none") {
          c.style.setProperty("display", "none", "important");
        }
      };
      off();
      window.addEventListener("resize", off);
      setInterval(off, 400);
      new MutationObserver(off).observe(document.body, {childList: true, subtree: true});
    } catch (e) {}
  }
  function nuke() {
    try {
      if (!("serviceWorker" in navigator)) return;
      var K = "m2clean4";
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        var any = false;
        for (var i = 0; i < rs.length; i++) { any = true; try { rs[i].unregister(); } catch (e) {} }
        var done = function () {
          if (any && !sessionStorage.getItem(K)) {
            try { sessionStorage.setItem(K, "1"); location.reload(); } catch (e) {}
          }
        };
        if (window.caches && caches.keys) {
          caches.keys().then(function (ks) {
            Promise.all(ks.map(function (k) { return caches.delete(k); })).then(done).catch(done);
          }).catch(done);
        } else { done(); }
      }).catch(function () {});
    } catch (e) {}
  }
  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { walk(); } catch (e) {} }, 120);
  }
  function boot() {
    try { nuke(); } catch (e) {}
    loadLang();
    schedule();
    try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    setInterval(schedule, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

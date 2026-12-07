/* langfill.js — يترجم نصوص الواجهة القديمة اللي لسه عربي أو إنجليزي حسب اللغة الحالية */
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
    "أول ساعة": "fill.firsthour",
    "التاريخ": "fill.date",
    "Date": "fill.date",
    "ابدأ": "fill.start",
    "Start": "fill.start"
  };
  var AR = [], i;
  for (i in MAP) if (Object.prototype.hasOwnProperty.call(MAP, i)) AR.push(i);
  AR.sort(function (a, b) { return b.length - a.length; });
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1 };
  var VER = "?v=3";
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
    if (MAP[core]) {
      var v = tr(MAP[core]);
      if (v && v !== core) n.nodeValue = raw.replace(core, v);
      return;
    }
    if (!/[\u0600-\u06FF]/.test(core)) return;
    for (var j = 0; j < AR.length; j++) {
      var ar = AR[j];
      if (ar.length < 6 || core.indexOf(ar) < 0) continue;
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
  }
  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { walk(); } catch (e) {} }, 120);
  }
  function boot() {
    loadLang();
    schedule();
    try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    setInterval(schedule, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

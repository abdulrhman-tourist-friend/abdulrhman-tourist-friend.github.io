/* langfill.js — يترجم نصوص الواجهة القديمة اللي لسه عربي حسب اللغة الحالية */
(function () {
  if (window.__m2lf) return;
  window.__m2lf = 1;
  var MAP = {
    "تحب تعرف إيه عن مصر يا صاحبي؟": "fill.ask",
    "أول ساعة بعد الهبوط": "fill.afterlanding",
    "أسعار التذاكر الرسمية": "fill.tickets",
    "اختار سؤال": "fill.pickq",
    "أول ساعة": "fill.firsthour",
    "التاريخ": "fill.date",
    "ابدأ": "fill.start"
  };
  var AR = [];
  for (var k in MAP) if (Object.prototype.hasOwnProperty.call(MAP, k)) AR.push(k);
  AR.sort(function (a, b) { return b.length - a.length; });
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1 };

  function lang() { try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; } }
  function ready() { try { return !!(window.M2I18N && window.M2I18N.has && window.M2I18N.has(lang())); } catch (e) { return false; } }
  function tr(k) {
    var v = window.M2T ? window.M2T(k) : k;
    return (v && v !== k) ? v : null;
  }
  function fix(n) {
    var raw = n.nodeValue;
    if (!raw) return;
    var core = raw.trim();
    if (!core) return;
    for (var i = 0; i < AR.length; i++) {
      var ar = AR[i];
      if (core.indexOf(ar) < 0) continue;
      var v = tr(MAP[ar]);
      if (!v || v === ar) return;
      var next = raw.split(ar).join(v);
      if (n.nodeValue !== next) n.nodeValue = next;
      return;
    }
  }
  function walk() {
    if (lang() === "ar" || !ready() || !document.body) return;
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var arr = [], i;
    while (tw.nextNode()) arr.push(tw.currentNode);
    for (i = 0; i < arr.length; i++) { try { fix(arr[i]); } catch (e) {} }
  }
  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { walk(); } catch (e) {} }, 150);
  }
  function boot() {
    schedule();
    try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    setInterval(schedule, 1500);
  }
  if (window.M2I18N && window.M2I18N.cur && window.M2I18N.load) {
    var c = window.M2I18N.cur();
    if (!window.M2I18N.has(c)) window.M2I18N.load(c, schedule);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

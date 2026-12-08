(function () {
  if (window.__t8) return;
  window.__t8 = 1;
  var D = null, LANG = '';
  function cur() { try { return localStorage.getItem('m2lang') || localStorage.getItem('lang') || 'ar'; } catch (e) { return 'ar'; } }
  function clean(t) { return String(t).replace(/^[^\u0600-\u06FFA-Za-z0-9]+/, '').replace(/[^\u0600-\u06FFA-Za-z0-9]+$/, '').replace(/\s+/g, ' ').trim(); }
  function walk() {
    if (!D) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var el = n.parentNode; if (!el) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
      var raw = n.nodeValue; if (!raw) continue;
      var t = raw.trim(); if (!t || t.length > 90) continue;
      var h = D[t] || D[clean(t)];
      if (h && h !== t) n.nodeValue = raw.replace(t, h);
    }
    var els = document.querySelectorAll('[placeholder],[title],[aria-label]');
    for (var i = 0; i < els.length; i++) {
      var a = ['placeholder', 'title', 'aria-label'];
      for (var j = 0; j < a.length; j++) {
        var v = els[i].getAttribute(a[j]); if (!v) continue;
        var hh = D[v.trim()] || D[clean(v)];
        if (hh && hh !== v) els[i].setAttribute(a[j], hh);
      }
    }
  }
  function apply() { try { walk(); } catch (e) {} }
  function boot() {
    var c = cur(); LANG = c;
    try { document.documentElement.dir = (c === 'ar' ? 'rtl' : 'ltr'); if (document.body) document.body.dir = document.documentElement.dir; } catch (e) {}
    if (c === 'ar') { D = {}; return; }
    fetch('t8-' + c + '.json?v=1').then(function (r) { return r.json(); }).then(function (j) { D = j || {}; apply(); }).catch(function () { D = {}; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  document.addEventListener('click', function () { setTimeout(apply, 300); setTimeout(apply, 1500); setTimeout(apply, 3000); }, true);
  window.__t8apply = function () { boot(); };
})();

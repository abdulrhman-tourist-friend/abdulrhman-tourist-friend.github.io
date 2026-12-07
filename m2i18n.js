/* m2i18n.js — محرك اللغات المركزي: ملف لغات لكل لغة + دالة ترجمة واحدة */
(function () {
  if (window.M2I18N) return;
  var RTL = { ar: 1, ur: 1, fa: 1, he: 1 };
  var D = {}, order = [], pending = {}, loading = {};

  function cur() { try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; } }

  function add(code, obj) {
    if (!code || !obj) return;
    if (!D[code]) { D[code] = {}; order.push(code); }
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) D[code][k] = obj[k];
    if (pending[code]) {
      var fns = pending[code]; delete pending[code];
      for (var i = 0; i < fns.length; i++) { try { fns[i](); } catch (e) {} }
    }
  }

  function t(key, vars) {
    var c = cur(), v = null;
    if (D[c] && D[c][key] != null) v = D[c][key];
    if (v == null && D.en && D.en[key] != null) v = D.en[key];
    if (v == null && D.ar && D.ar[key] != null) v = D.ar[key];
    if (v == null) v = key;
    if (vars) for (var k in vars) v = String(v).split("{" + k + "}").join(vars[k]);
    return v;
  }

  function get(key) {
    var c = cur();
    if (D[c] && D[c][key] != null) return D[c][key];
    if (D.en && D.en[key] != null) return D.en[key];
    return null;
  }

  function dir(code) { return RTL[code || cur()] ? "rtl" : "ltr"; }
  function has(code) { return !!D[code]; }
  function codes() { return order.slice(); }

  function load(code, cb) {
    if (!code) return;
    if (D[code]) { if (cb) cb(); return; }
    if (cb) (pending[code] = pending[code] || []).push(cb);
    if (loading[code]) return;
    loading[code] = 1;
    var s = document.createElement("script");
    s.src = "langs/" + code + ".js";
    s.onerror = function () { loading[code] = 0; };
    document.head.appendChild(s);
  }

  window.M2I18N = { add: add, t: t, get: get, dir: dir, cur: cur, has: has, codes: codes, load: load };
  window.M2T = t;
})();

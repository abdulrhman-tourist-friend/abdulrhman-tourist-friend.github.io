/* فنادق ومطاعم: زرار الدخول جوه «خطط وزور» جنب «أماكن سياحية» */
(function () {
  if (window.__m2hrBtn) return;
  window.__m2hrBtn = 1;
  var n = 0;
  function mk() {
    n++;
    var atb = document.getElementById('atb');
    if (!atb) { if (n < 120) setTimeout(mk, 500); return; }
    var b = document.getElementById('m2hrb');
    if (!b) {
      b = atb.cloneNode(false);
      b.id = 'm2hrb';
      b.setAttribute('type', 'button');
      b.textContent = '🏨 فنادق ومطاعم';
      atb.parentNode.insertBefore(b, atb.nextSibling);
    }
    if (n < 120) setTimeout(mk, 1000);
  }
  mk();
})();

/* deeplink.js - opens a place card from ?place=<slug> */
(function () {
  if (window.__m2dl) return;
  window.__m2dl = 1;

  var slug = '';
  try {
    var u = new URLSearchParams(location.search);
    slug = (u.get('place') || u.get('p') || '').trim().toLowerCase();
  } catch (e) {}
  if (!slug) return;

  var ALIAS = {
    'giza': 'giza', 'gizeh': 'giza', 'pyramids': 'giza', 'sphinx': 'sphinx',
    'luxor': 'luxor', 'aswan': 'aswan', 'cairo': 'cairo', 'alexandria': 'alexandria',
    'alex': 'alexandria', 'abusimbel': 'abu simbel', 'abu-simbel': 'abu simbel',
    'karnak': 'karnak', 'philae': 'philae', 'hurghada': 'hurghada', 'sharm': 'sharm',
    'sharmelsheikh': 'sharm', 'dahab': 'dahab', 'siwa': 'siwa', 'saqqara': 'saqqara',
    'sakkara': 'saqqara', 'memphis': 'memphis', 'edfu': 'edfu', 'komombo': 'kom ombo',
    'abydos': 'abydos', 'whitedesert': 'white desert', 'fayoum': 'fayoum',
    'faiyum': 'fayoum', 'valleyofkings': 'valley of the kings', 'hatshepsut': 'hatshepsut',
    'citadel': 'citadel', 'khan': 'khan', 'azhar': 'azhar', 'museum': 'museum',
    'gem': 'grand egyptian museum', 'nile': 'nile', 'redsea': 'red sea', 'marsaalam': 'marsa alam'
  };
  var key = ALIAS[slug] || slug.replace(/[-_]+/g, ' ');

  var entryDone = false, atbClicks = 0, n = 0;

  var iv = setInterval(function () {
    n++;

    var entry = document.querySelector('#m2entry');
    if (!entryDone && entry && entry.offsetParent) {
      entryDone = true;
      var eb = document.querySelector('.m2eb');
      if (eb) { try { eb.click(); } catch (e) {} }
    }

    var cards = document.querySelectorAll('#atbody .fi');
    if (!cards.length) {
      if (atbClicks < 2) {
        atbClicks++;
        var a = document.getElementById('atb');
        if (a) { try { a.click(); } catch (e) {} }
      }
    } else {
      for (var i = 0; i < cards.length; i++) {
        if (String(cards[i].textContent || '').toLowerCase().indexOf(key) > -1) {
          var card = cards[i];
          clearInterval(iv);
          window.__m2dlDone = 1;
          try { card.scrollIntoView({ block: 'center' }); } catch (e) {}
          card.style.transition = 'box-shadow .3s';
          card.style.boxShadow = '0 0 0 3px #c9a24a';
          setTimeout(function () { try { card.style.boxShadow = ''; } catch (e) {} }, 3000);
          return;
        }
      }
    }
    if (n > 40) clearInterval(iv);
  }, 300);
})();

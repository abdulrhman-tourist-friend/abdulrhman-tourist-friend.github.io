/* مصر زمان — صور تاريخية فوق كاميرا الزائر */
(function () {
  if (window.__m2then) return;
  window.__m2then = 1;

  function AR() { try { return (typeof L !== "undefined" ? L : (localStorage.getItem("lang") || "ar")) !== "en"; } catch (e) { return true; } }
  // صورة خانة «مصر زمان» في الرئيسية: حط رابط الصورة هنا وخلاص
  var TILE_IMG = "";
  var AD = "٠١٢٣٤٥٦٧٨٩";
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return AD[+d]; }); }
  /* تاريخ الصورة: سنة، أو «حوالي ...» لو تقديري، أو «تاريخ غير معروف» لو مش موجود */
  function wd(t) { return String(t).replace(/[٠-٩]/g, function (c) { return String(AD.indexOf(c)); }); }
  function dl(p) {
    var y = (p && p.year), en = !AR();
    if (typeof y === "string" && y.replace(/\s/g, "")) {
      if (/[٠-٩]/.test(y)) return en ? wd(y) : y;
      return /[0-9]/.test(y) ? (en ? y : ad(y)) : y;
    }
    if (y == null || y === "" || isNaN(+y) || +y === 0) return en ? "Unknown date" : "تاريخ غير معروف";
    if (p.approx || p.approxYear) return (en ? "c. " : "حوالي ") + (en ? String(+y) : ad(+y));
    return en ? String(+y) : ad(+y);
  }

  function T(a, b) { return AR() ? a : b; }
  function nm(p) { return AR() ? p.name : (p.nameEn || p.name); }
  function sc(p) { return AR() ? p.src : (p.srcEn || p.src); }
  function lc(p) { return AR() ? p.lic : (p.licEn || p.lic); }
  function by(p) { return AR() ? p.by : (p.byEn || p.by); }
  function tp(p) { return AR() ? p.tip : (p.tipEn || p.tip); }

  var P = [
    {
      id: 1, name: "هرم خوفو", year: 1860, img: "then/1.jpg",
      src: "مكتبة الكونجرس الأمريكية", lic: "ملك عام", by: "مصور غير معروف",
      lat: 29.9822, lon: 31.1345, brg: 195,
      url: "https://commons.wikimedia.org/wiki/File:Cairo._Great_Pyramid_of_Cheops_LCCN92501064.jpg",
      tip: "الصورة من السهل الشمالي، والهرم قدامك بالكامل.",
      nameEn: "Great Pyramid of Khufu", srcEn: "Library of Congress", licEn: "Public domain", byEn: "Unknown photographer",
      tipEn: "The photo was taken from the northern plateau, with the whole pyramid in front of you."
    },
    {
      id: 2, name: "أبو الهول", year: 1904, img: "then/2.jpg",
      src: "ويكيميديا كومنز", lic: "ملك عام", by: "فسيفولود أوليانوف",
      lat: 29.9753, lon: 31.1383, brg: 285,
      url: "https://commons.wikimedia.org/wiki/File:Sphinx_(Ulyanov,_1904).jpg",
      tip: "قف شرق أبو الهول وشوفه من ناحية وشه، وهرم خوفو وراه.",
      nameEn: "Great Sphinx of Giza", srcEn: "Wikimedia Commons", licEn: "Public domain", byEn: "Vsevolod Ulyanov",
      tipEn: "Stand east of the Sphinx and look at it in profile, with the Great Pyramid behind it."
    },
    {
      id: 3, name: "الكرنك", year: 1870, img: "then/3.jpg",
      src: "متحف المتروبوليتان", lic: "رخصة عامة CC0", by: "أدولف براون",
      lat: 25.7186, lon: 32.6573, brg: 90,
      url: "https://commons.wikimedia.org/wiki/File:Haute-Egypt,_Salle_Hypostyle_%C3%A0_Karnak_MET_DT10693.jpg",
      tip: "جوه قاعة الأعمدة الكبيرة، امشي مع المحور وشوف الأعمدة حواليك.",
      nameEn: "Karnak", srcEn: "The Metropolitan Museum of Art", licEn: "CC0 public domain", byEn: "Adolf Braun",
      tipEn: "Inside the great hypostyle hall, walk along the axis and look at the columns around you."
    },
    {
      id: 4, name: "معبد الأقصر", year: 1875, img: "then/4.jpg",
      src: "المتحف المصري بتورينو", lic: "رخصة عامة CC0", by: "أنطونيو بيتو",
      lat: 25.6990, lon: 32.6390, brg: 100,
      url: "https://commons.wikimedia.org/wiki/File:Theban_region,_Luxor_temple,_19th_century_pictures,_1870-1888,_photo_17_of_37_-_Archivio_fotografico_Museo_Egizio,_Turin_INV22_006.jpg",
      tip: "جوه المعبد عند صف الأعمدة، نفس الوضع اللي في الصورة.",
      nameEn: "Luxor Temple", srcEn: "Egyptian Museum, Turin", licEn: "CC0 public domain", byEn: "Antonio Beato",
      tipEn: "Inside the temple at the colonnade, the same spot as the photo."
    },
    {
      id: 5, name: "أبو سمبل", year: 1875, img: "then/5.jpg",
      src: "المتحف المصري بتورينو", lic: "رخصة عامة CC0", by: "أنطونيو بيتو",
      lat: 22.3372, lon: 31.6258, brg: 90,
      url: "https://commons.wikimedia.org/wiki/File:Nubia,_Temples_of_Abu_Simbel,_Pictures,_1870-1888,_photo_5_of_7_-_Archivio_fotografico_Museo_Egizio,_Turin_INV23_011.jpg",
      tip: "قف قدام الواجهة على المسافة اللي تخلي التماثيل الأربعة في الكادر.",
      nameEn: "Abu Simbel", srcEn: "Egyptian Museum, Turin", licEn: "CC0 public domain", byEn: "Antonio Beato",
      tipEn: "Stand in front of the facade, far enough back to fit all four statues in the frame."
    }
  ];

  function css() {
    if (document.getElementById("m2thencss")) return;
    var s = document.createElement("style");
    s.id = "m2thencss";
    s.textContent =
      "#m2tchip{position:fixed;z-index:9985;left:12px;bottom:84px;display:flex;align-items:center;gap:6px;padding:9px 13px;border-radius:999px;border:1px solid rgba(217,178,100,.65);background:rgba(11,22,48,.9);color:#f7eed8;font:inherit;font-weight:800;font-size:12.5px;cursor:pointer;box-shadow:0 8px 22px rgba(4,10,24,.35)}" +
      "#m2tw{position:fixed;inset:0;z-index:2147482000;background:#0b1630;color:#f7eed8;display:flex;flex-direction:column;font-family:inherit}" +
      "#m2tw[hidden]{display:none}" +
      "#m2th{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 12px;border-bottom:1px solid rgba(217,178,100,.25)}" +
      "#m2th b{font-size:16px}" +
      "#m2tx{background:transparent;border:0;color:#f7eed8;font-size:22px;line-height:1;cursor:pointer;padding:4px 6px}" +
      "#m2tl{flex:1;overflow:auto;padding:12px 12px 24px}" +
      ".m2ti{display:flex;gap:10px;align-items:center;width:100%;text-align:right;background:rgba(255,255,255,.05);border:1px solid rgba(217,178,100,.28);border-radius:14px;padding:9px;margin:0 0 9px;color:inherit;font:inherit;cursor:pointer}" +
      ".m2ti img{width:74px;height:56px;object-fit:cover;border-radius:9px;flex:0 0 auto}" +
      ".m2ti .t1{font-weight:800;font-size:14px;display:block}" +
      ".m2ti .t2{font-size:11.5px;opacity:.75;display:block;margin-top:3px}" +
      "#m2td{position:fixed;inset:0;z-index:2147482001;background:#08101f;color:#f7eed8;display:flex;flex-direction:column}" +
      "#m2td[hidden]{display:none}" +
      "#m2tdh{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px}" +
      "#m2tdh b{font-size:15px}" +
      "#m2bck{background:transparent;border:0;color:#f7eed8;font-size:20px;cursor:pointer;padding:4px 8px}" +
      "#m2stage{position:relative;flex:1 1 auto;min-height:160px;max-height:none;background:#0f1a30;overflow:hidden}" +
      "#m2vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#0f1a30}" +
      "#m2old{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;transition:opacity .12s linear;pointer-events:none}" +
      "#m2nock{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:11.5px;opacity:.85;padding:0 16px}" +
      "#m2ctl{flex:0 0 auto;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 84px);border-top:1px solid rgba(217,178,100,.22);background:#08101f;box-shadow:0 -8px 20px rgba(0,0,0,.45)}" +
      "#m2sl{width:100%;accent-color:#d9b264;margin:4px 0 12px;height:22px}" +
      "#m2meta{font-size:11px;opacity:.85;margin:10px 0 0;line-height:1.7;padding-bottom:2px}" +
      "#m2meta a{color:#d9b264;text-decoration:none}" +
      "#m2hint{font-size:12.5px;font-weight:700;margin:0 0 8px;color:#d9b264}" +
      "#m2tip{font-size:11.5px;opacity:.8;margin:6px 0 0;line-height:1.6}";
    document.head.appendChild(s);
  }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  var camStream = null, cur = null, watchId = null;

  var camTok = 0;
  function stopCam() {
    camTok++;
    try { if (camStream) { camStream.getTracks().forEach(function (t) { t.stop(); }); camStream = null; } } catch (e) {}
    try { var v0 = document.getElementById("m2vid"); if (v0) { v0.pause(); v0.srcObject = null; } } catch (e) {}
    try { if (watchId != null && navigator.geolocation) { navigator.geolocation.clearWatch(watchId); watchId = null; } } catch (e) {}
  }

  function dist(a, b, c, d) {
    var R = 6371000, t = Math.PI / 180;
    var dLat = (c - a) * t, dLon = (d - b) * t;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a * t) * Math.cos(c * t) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }

  function openDetail(p) {
    css();
    cur = p;
    var d = document.getElementById("m2td");
    if (!d) {
      d = el("div", { id: "m2td" });
      d.innerHTML =
        '<div id="m2tdh"><b id="m2tdt"></b><button id="m2bck" type="button" aria-label="رجوع">→</button></div>' +
        '<div id="m2stage"><video id="m2vid" playsinline muted autoplay></video>' +
        '<img id="m2old" alt="">' +
        '<div id="m2nock">' + T("الكاميرا مش متاحة هنا. بتشتغل من الموبايل وانت واقف في المكان.", "The camera is not available here. It works on a phone while you are standing at the place.") + '</div></div>' +
        '<div id="m2ctl">' +
        '<p id="m2hint"></p>' +
        '<input id="m2sl" type="range" min="0" max="100" value="55" aria-label="نسبة الصورة القديمة">' +
        '<p id="m2tip"></p>' +
        '<p id="m2meta"></p></div>';
      document.body.appendChild(d);
      d.querySelector("#m2bck").onclick = function () { d.hidden = true; stopCam(); };
      var sl = d.querySelector("#m2sl");
      sl.oninput = function () {
        var v = +sl.value;
        d.querySelector("#m2old").style.opacity = String(v / 100);
      };
    }
    d.hidden = false;
    d.querySelector("#m2tdt").textContent = nm(p) + " · " + dl(p);
    var old = d.querySelector("#m2old");
    old.style.opacity = "0.55";
    d.querySelector("#m2sl").value = "55";
    old.src = p.img;
    d.querySelector("#m2tip").textContent = tp(p);
    d.querySelector("#m2meta").innerHTML =
      T("الصورة: ", "Photo: ") + sc(p) + " · " + lc(p) + " · " + dl(p) +
      (by(p) ? " · " + by(p) : "") + ' · <a href="' + p.url + '" target="_blank" rel="noopener">' + T("المصدر", "Source") + '</a>';
    var hint = d.querySelector("#m2hint");
    hint.textContent = T("بندور على موقعك…", "Finding your location…");

    stopCam();
    var vid = d.querySelector("#m2vid"), nock = d.querySelector("#m2nock");
    var myTok = camTok;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      setTimeout(function () {
        if (myTok !== camTok) return;
        try {
          navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
            .then(function (st) {
              if (myTok !== camTok) { try { st.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} return; }
              camStream = st; vid.srcObject = st; vid.style.display = "block"; nock.style.display = "none";
              try { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
            })
            .catch(function () { if (myTok === camTok) { vid.style.display = "none"; nock.style.display = "block"; } });
        } catch (e) { vid.style.display = "none"; nock.style.display = "block"; }
      }, 120);
    } else { vid.style.display = "none"; nock.style.display = "block"; }

    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(function (pos) {
        var m = dist(pos.coords.latitude, pos.coords.longitude, p.lat, p.lon);
        if (m < 120) hint.textContent = T("إنت واقف في المكان الصح ✓ بص في اتجاه ", "You are in the right place ✓ Look towards ") + brgName(p.brg);
        else hint.textContent = T("إنت بعيد ", "You are ") + (AR() ? ad(Math.round(m)) : String(Math.round(m))) + T(" متر. اقرب من المكان ولف في اتجاه ", " m away. Get closer and turn towards ") + brgName(p.brg);
      }, function () {
        hint.textContent = T("الموقع مش متاح. افتح الموقع في الموبايل وشوف اتجاه ", "Location unavailable. Open the site on your phone and check the direction ") + brgName(p.brg);
      }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 12000 });
    } else hint.textContent = T("الموقع مش متاح هنا. الاتجاه التقريبي ", "Location not available here. Approximate direction ") + brgName(p.brg);
  }

  function brgName(b) {
    var names = AR() ? ["الشمال", "الشمال الشرقي", "الشرق", "الجنوب الشرقي", "الجنوب", "الجنوب الغربي", "الغرب", "الشمال الغربي"] : ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
    return names[Math.round(((b % 360) / 45)) % 8];
  }

  function hav(a, b, c, d) {
    var R = 6371, t = Math.PI / 180;
    var dLat = (c - a) * t, dLon = (d - b) * t;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a * t) * Math.cos(c * t) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function nearestP(la, lo) {
    var best = null, bd = 1e9;
    for (var i = 0; i < P.length; i++) {
      var p = P[i];
      if (typeof p.lat !== "number" || typeof p.lon !== "number") continue;
      var d = hav(la, lo, p.lat, p.lon);
      if (d < bd) { bd = d; best = p; }
    }
    return best ? { p: best, d: bd } : null;
  }
  function nearBtn(box, p, label, extra) {
    var b = document.createElement("button");
    b.type = "button";
    b.style.cssText = "display:inline-block;margin:0 6px 8px 0;padding:8px 12px;border-radius:16px;border:1px solid rgba(217,178,100,.45);background:rgba(217,178,100,.12);color:inherit;font:inherit;cursor:pointer;text-align:start";
    b.innerHTML = "<b>" + label + "</b>" + (extra ? '<span style="opacity:.75;font-size:12px"> · ' + extra + "</span>" : "");
    b.onclick = function (e) { e.preventDefault(); openDetail(p); };
    box.appendChild(b);
  }
  function nearStrip(w) {
    var box = w.querySelector("#m2tnear");
    if (!box) return;
    function famous() {
      box.innerHTML = "";
      var t = document.createElement("div");
      t.style.cssText = "font-size:12.5px;font-weight:700;opacity:.85;margin:0 0 6px";
      t.textContent = T("أشهر صور تاريخية", "Famous old photos");
      box.appendChild(t);
      for (var i = 0; i < P.length; i++) nearBtn(box, P[i], nm(P[i]), dl(P[i]));
    }
    if (!navigator.geolocation) { famous(); return; }
    var done = false;
    navigator.geolocation.getCurrentPosition(function (pos) {
      if (done) return; done = true;
      var n = nearestP(pos.coords.latitude, pos.coords.longitude);
      box.innerHTML = "";
      if (!n) { famous(); return; }
      var t = document.createElement("div");
      t.style.cssText = "font-size:12.5px;font-weight:700;opacity:.85;margin:0 0 6px";
      t.textContent = n.d <= 50 ? T("صور قديمة للمكان اللي جنبك", "Old photos of the place near you") : T("أقرب صور تاريخية ليك", "The closest old photos to you");
      box.appendChild(t);
      nearBtn(box, n.p, nm(n.p), T("أقدم صورة ", "oldest photo ") + dl(n.p));
    }, function () { if (!done) { done = true; famous(); } }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 });
    setTimeout(function () { if (!done) { done = true; famous(); } }, 9000);
  }

  function openList() {
    css();
    var w = document.getElementById("m2tw");
    if (!w) {
      w = el("div", { id: "m2tw", hidden: "" });
      var items = "";
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        items += '<button class="m2ti" type="button" data-i="' + i + '">' +
          '<img src="' + p.img + '" alt="" loading="lazy">' +
          '<span><span class="t1">' + nm(p) + "</span>" +
          '<span class="t2">' + dl(p) + " · " + sc(p) + "</span></span></button>";
      }
      w.innerHTML = '<div id="m2th"><b>' + T("🏺 مصر زمان", "🏺 Old Egypt") + '</b><button id="m2tx" type="button" aria-label="قفل">✕</button></div>' +
        '<div id="m2tl"><div id="m2tnear" style="margin:0 0 10px"></div><button id="m2tmu" type="button" style="margin:0 0 12px;width:100%;padding:12px;border-radius:12px;border:1px solid rgba(217,178,100,.45);background:rgba(217,178,100,.12);color:inherit;font:inherit;font-weight:700;cursor:pointer">🖼️ ' + T("متحف الصور", "Photo museum") + ' ‹</button>' + '<p style="font-size:12.5px;opacity:.8;margin:0 0 12px;line-height:1.7">' + T("قف في المكان، افتح الكاميرا، وشوف المكان كان شكله إيه زمان. حرّك السلايدر عشان تقارن.", "Stand at the spot, open the camera, and see what the place looked like long ago. Move the slider to compare.") + '</p>' + items +
        '<button id="m2tplan" type="button" style="margin:14px 0 0;width:100%;padding:12px;border-radius:12px;border:1px solid rgba(217,178,100,.35);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;cursor:pointer">📋 ' + T("خطط وبرامج", "Plans and programs") + '</button></div>';
      document.body.appendChild(w);
      w.querySelector("#m2tx").onclick = function () { w.hidden = true; stopCam(); };
      var mb = w.querySelector("#m2tmu");
      if (mb) mb.onclick = function () {
        w.hidden = true;
        try { stopCam(); } catch (e) {}
        try { if (window.M2_MUSEUM_OPEN) window.M2_MUSEUM_OPEN(); } catch (e) {}
      };
      var pb = w.querySelector("#m2tplan");
      if (pb) pb.onclick = function () {
        w.hidden = true;
        var tr = document.getElementById("h4cTr");
        if (tr) tr.click();
      };
      var bs = w.querySelectorAll(".m2ti");
      for (var k = 0; k < bs.length; k++) {
        bs[k].onclick = function () { openDetail(P[+this.getAttribute("data-i")]); };
      }
    }
    try { nearStrip(w); } catch (e) {}
    w.hidden = false;
  }

  function swapTile() {
    var cards = document.getElementById("h4cards");
    var orig = document.getElementById("h4cTr");
    if (!cards || !orig || document.getElementById("h4cThen")) return !!document.getElementById("h4cThen");
    try {
      var t = orig.cloneNode(true);
      t.id = "h4cThen";
      var lb = t.querySelector(".lb");
      if (lb) lb.textContent = T("مصر زمان", "Old Egypt");
      var ic = t.querySelector(".ic");
      if (ic) ic.innerHTML = '<span style="font-size:20px;line-height:1">🏺</span>';
      var TI = window.M2_THEN_TILE_IMG || TILE_IMG;
      if (TI) {
        t.style.backgroundImage = 'linear-gradient(180deg,rgba(11,22,48,.10),rgba(11,22,48,.72)),url("' + TI + '")';
        t.style.backgroundSize = "cover,cover";
        t.style.backgroundPosition = "center,center";
        t.style.backgroundRepeat = "no-repeat";
        t.style.color = "#f7eed8";
        if (ic) ic.style.display = "none";
        if (lb) { lb.style.color = "#f7eed8"; lb.style.textShadow = "0 1px 6px rgba(0,0,0,.55)"; }
      }
      t.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openList(); }, true);
      orig.insertAdjacentElement("afterend", t);
      var t2 = orig.cloneNode(true);
      t2.id = "h4cTour";
      var lb2 = t2.querySelector(".lb");
      if (lb2) lb2.textContent = T("جولة صوتية بالـGPS", "GPS audio tour");
      var ic2 = t2.querySelector(".ic");
      if (ic2) ic2.innerHTML = '<span style="font-size:20px;line-height:1">🎧</span>';
      t2.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); try { if (window.M2_TOURS_OPEN) window.M2_TOURS_OPEN(); } catch (x) {} }, true);
      t.insertAdjacentElement("afterend", t2);
      orig.style.display = "none";
      orig.setAttribute("aria-hidden", "true");
    } catch (e) {}
    return true;
  }

  function chip() {
    css();
    if (swapTile()) { var c0 = document.getElementById("m2tchip"); if (c0) c0.style.display = "none"; return; }
    if (document.getElementById("m2tchip")) return;
    var b = el("button", { id: "m2tchip", type: "button" }, "🏺 مصر زمان");
    b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); openList(); };
    document.body.appendChild(b);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chip);
  else chip();
  setTimeout(chip, 1500);
  setInterval(function () { try { chip(); } catch (e) {} }, 3000);
})();
(function(){try{var s2=document.createElement("script");s2.src="then2.js?v=5";document.body.appendChild(s2);}catch(e){}})();
(function(){try{var s4=document.createElement("script");s4.src="then4.js?v=13";document.body.appendChild(s4);}catch(e){}})();
(function(){try{var p5=document.createElement("script");p5.src="phototime.js?v=1";p5.onload=function(){try{var s5=document.createElement("script");s5.src="then5.js?v=2";document.body.appendChild(s5);}catch(e){}};document.body.appendChild(p5);}catch(e){}})();
(function(){try{
var __done=false;
function __loadPlaces(){if(__done)return;__done=true;
  try{var a3=document.createElement("script");a3.src="places-300.js?v=4";a3.onload=function(){try{var s6=document.createElement("script");s6.src="then6.js?v=10";document.body.appendChild(s6);}catch(e){}};document.body.appendChild(a3);}catch(e){}}
window.__loadPlaces=__loadPlaces;
var __ev=["pointerdown","touchstart","click"];
function __first(){for(var i=0;i<__ev.length;i++){document.removeEventListener(__ev[i],__first,true);}__loadPlaces();}
for(var i=0;i<__ev.length;i++){document.addEventListener(__ev[i],__first,true);}
var __slow=false;
try{var __c=navigator.connection||{};if(__c.saveData||/^(slow-2g|2g|3g)$/.test(__c.effectiveType||"")){__slow=true;}}catch(e){}
if(!__slow){
  if("requestIdleCallback" in window){requestIdleCallback(function(){setTimeout(__loadPlaces,2000);},{timeout:6000});}
  else{setTimeout(__loadPlaces,3500);}
}
}catch(e){}})();
(function(){try{var s7=document.createElement("script");s7.src="then7.js?v=12";document.body.appendChild(s7);}catch(e){}})();
(function(){try{var s8=document.createElement("script");s8.src="firsthour.js?v=3";document.body.appendChild(s8);}catch(e){}})();
(function(){try{var s9=document.createElement("script");s9.src="enfix.js?v=7";document.body.appendChild(s9);}catch(e){}})();

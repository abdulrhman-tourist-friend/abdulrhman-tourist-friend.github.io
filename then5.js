(function () {
  if (window.__m2pt) return; window.__m2pt = 1;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function en(){return document.documentElement.lang==="en";}
  function ar(n) { return en()?String(n):String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function dirOf(b) {
    var d = ((Math.round(b) % 360) + 360) % 360;
    var names = ["الشمال", "شمال شرق", "الشرق", "جنوب شرق", "الجنوب", "جنوب غرب", "الغرب", "شمال غرب"];
    return (en()?["north","northeast","east","southeast","south","southwest","west","northwest"]:names)[Math.round(d / 45) % 8];
  }
  function period(h) {
    if(en())return h<12?"AM":"PM";
    if (h < 5) return "بالليل";
    if (h < 12) return "الصبح";
    if (h < 16) return "الضهر";
    if (h < 19) return "العصر";
    return "بالليل";
  }
  function hm(t) {
    var p = String(t).split(":"), h = +p[0], m = p[1] || "00";
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + ":" + ar(m);
  }
  function span(w) {
    if (!w) return "";
    if(en())return "From "+clock(w[0])+" to "+clock(w[1]);
    var p1 = period(+String(w[0]).split(":")[0]), p2 = period(+String(w[1]).split(":")[0]);
    if (p1 === p2) return "من " + hm(w[0]) + " لـ" + hm(w[1]) + " " + p1;
    return "من " + clock(w[0]) + " لـ" + clock(w[1]);
  }
  function clock(t) {
    if (!t) return "";
    var p = String(t).split(":"), h = +p[0], m = p[1] || "00";
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + ":" + ar(m) + " " + period(h);
  }
  function el(t, c, k) { var e = document.createElement(t); if (c) e.className = c; if (k != null) e.textContent = k; return e; }
  var CSS = "" +
    ".m2ptc{margin:10px 0 4px;background:#fdf7e6;border:1px solid #e8d7a8;border-right:4px solid #c9a227;border-radius:12px;padding:10px 12px;direction:rtl;text-align:right;line-height:1.85}" +
    ".m2ptc .h{font-size:12.5px;font-weight:800;color:#8a6a12;margin-bottom:2px}" +
    ".m2ptc .b{font-size:12.5px;color:#4a3b1a}" +
    ".m2ptc .w{font-size:13px;font-weight:800;color:#0b6b3a}" +
    ".m2ptc .n{font-size:11px;color:#8b7a55;margin-top:4px}";
  var style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);

  function build(fi) {
    if (!window.PHOTO_TIMES) return;
    var prev=fi.querySelector(".m2ptc"), lang=en()?"en":"ar";
    if(prev && prev.getAttribute("data-lang")===lang)return;
    if(prev)prev.remove();
    var la = parseFloat(fi.getAttribute("data-lat")), lo = parseFloat(fi.getAttribute("data-lon"));
    if (isNaN(la) || isNaN(lo)) return;
    var now = new Date();
    var r;
    try { r = window.PHOTO_TIMES.day(la, lo, now.getFullYear(), now.getMonth() + 1, now.getDate()); } catch (e) { return; }
    if (!r) return;
    var name = (fi.getAttribute("data-par") || "").trim();
    var w = r.bestDaylightWindow, alt = null;
    if (!w) {
      var a = r.goldenAM, b = r.goldenPM;
      alt = (r.sunAltNoon != null && r.sunAltNoon < 0) ? null : (r.best === "am" ? b : a);
    }
    var box = el("div", "m2ptc");box.setAttribute("data-lang",lang);
    if(en()){
      box.style.direction="ltr";box.style.textAlign="left";
      box.appendChild(el("div","h","Best time to shoot"));
      var im=fi.querySelector("img"),nm=im?im.alt:"this place";
      if(/[\u0600-\u06ff]/.test(nm))nm="this place";
      if(w){box.appendChild(el("div","b","Best light for "+nm+" today"));box.appendChild(el("div","w",span(w)));box.appendChild(el("div","b","The sunlight comes from the "+dirOf(r.standBearing)+". Stand to the "+dirOf(r.standBearing)+" with your camera facing the place."));}
      else if(alt)box.appendChild(el("div","b","No good light window during opening hours today. Nearest alternative: "+span(alt)));
      else box.appendChild(el("div","b","No good sunlight window for this place today."));
      box.appendChild(el("div","n","Sunrise "+clock(r.sunrise)+" · Sunset "+clock(r.sunset)));
      fi.appendChild(box);return;
    }
    box.appendChild(el("div", "h", "📷 أحسن وقت للتصوير"));
    if (w) {
      var line = el("div", "b");
      line.appendChild(document.createTextNode("أحسن وقت تصوّر بيه " + (name ? name : "المكان") + " النهارده "));
      var sp = el("span", "w", span(w));
      line.appendChild(sp);
      box.appendChild(line);
      box.appendChild(el("div", "b", "والشمس جاية من " + dirOf(r.standBearing) + ". قف ناحية " + dirOf(r.standBearing) + " والكاميرا على المكان."));
    } else if (alt) {
      box.appendChild(el("div", "b", "مفيش نافذة إضاءة كويسة النهارده في الوقت اللي المكان بيفتح فيه. أقرب بديل: " + span(alt) + "، والشمس جاية من " + dirOf(r.standBearing) + "."));
    } else {
      box.appendChild(el("div", "b", "النهارده الشمس مش هتدي إضاءة كويسة للمكان ده."));
    }
    box.appendChild(el("div", "n", "الشروق " + clock(r.sunrise) + " · الغروب " + clock(r.sunset)));
    fi.appendChild(box);
  }
  function scan() {
    try {
      var fis = document.querySelectorAll("#atbody .fi[data-lat]");
      for (var i = 0; i < fis.length; i++) build(fis[i]);
    } catch (e) {}
  }
  function boot() {
    scan();
    try {
      var mo = new MutationObserver(function () { clearTimeout(boot.t); boot.t = setTimeout(scan, 120); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setInterval(scan, 3000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

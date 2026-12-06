/* المكان بيبدأ يحكي لوحده — geofence ٣٠٠ متر */
(function () {
  if (window.__m2geo) return;
  window.__m2geo = 1;

  var AD = "٠١٢٣٤٥٦٧٨٩";
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return AD[+d]; }); }
  var R = 300, COOL = 6 * 3600 * 1000, ON = "m2geo_on", VISIT = "m2geo_v_";

  var PLACES = [
    { id: "giza",     name: "أهرامات الجيزة", lat: 29.9792, lng: 31.1342, site: "audio/site-01.ogg", story: "audio/story-01.ogg", img: "then/1.jpg", year: 1860 },
    { id: "sphinx",   name: "أبو الهول",      lat: 29.9753, lng: 31.1376, site: "audio/site-02.ogg", story: "audio/story-02.ogg", img: "then/2.jpg", year: 1904 },
    { id: "saqqara",  name: "سقارة",          lat: 29.8711, lng: 31.2166, site: "audio/site-03.ogg", story: "audio/story-03.ogg", img: "", year: 0 },
    { id: "karnak",   name: "معابد الكرنك",   lat: 25.7188, lng: 32.6573, site: "audio/site-04.ogg", story: "audio/story-06.ogg", img: "then/3.jpg", year: 1870 },
    { id: "abusimbel",name: "أبو سمبل",       lat: 22.3372, lng: 31.6258, site: "audio/site-05.ogg", story: "", img: "then/5.jpg", year: 1875 }
  ];

  function on() { try { return localStorage.getItem(ON) !== "0"; } catch (e) { return true; } }
  function hav(a, b, c, d) {
    var T = Math.PI / 180, dLat = (c - a) * T, dLon = (d - b) * T;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a * T) * Math.cos(c * T) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * 6371000 * Math.asin(Math.sqrt(s));
  }
  function cool(id) {
    try { var t = +localStorage.getItem(VISIT + id) || 0; return Date.now() - t < COOL; } catch (e) { return false; }
  }
  function mark(id) { try { localStorage.setItem(VISIT + id, String(Date.now())); } catch (e) {} }

  function css() {
    if (document.getElementById("m2geocss")) return;
    var s = document.createElement("style");
    s.id = "m2geocss";
    s.textContent =
      "#m2gw{position:fixed;inset:0;z-index:2147482960;background:#08101f;color:#f7eed8;display:flex;flex-direction:column;font-family:inherit}" +
      "#m2gw[hidden]{display:none}" +
      "#m2gh{flex:0 0 auto;padding:18px 16px 12px;text-align:center;border-bottom:1px solid rgba(217,178,100,.25)}" +
      "#m2gt1{font-size:12.5px;color:#d9b264;margin-bottom:6px}" +
      "#m2gt2{font-size:21px;font-weight:800;line-height:1.4}" +
      "#m2gst{flex:0 0 auto;padding:10px 16px;font-size:12.5px;color:rgba(247,238,216,.8);text-align:center;line-height:1.7}" +
      "#m2gst b{color:#d9b264}" +
      "#m2gstage{flex:1 1 auto;position:relative;background:#0f1a30;overflow:hidden;display:flex;align-items:center;justify-content:center;min-height:120px}" +
      "#m2gstage img{width:100%;height:100%;object-fit:cover;display:block}" +
      "#m2gph{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:11px;background:linear-gradient(0deg,rgba(8,16,31,.9),rgba(8,16,31,0))}" +
      "#m2gf{flex:0 0 auto;display:flex;gap:10px;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 80px)}" +
      "#m2gstop{flex:1;padding:14px;border-radius:14px;border:1px solid rgba(217,178,100,.5);background:rgba(255,255,255,.05);color:#f7eed8;font:inherit;font-weight:800;cursor:pointer}" +
      "#m2gagain{flex:0 0 auto;padding:14px 16px;border-radius:14px;border:0;background:#d9b264;color:#0b1630;font:inherit;font-weight:800;cursor:pointer}" +
      "#m2grow{display:flex;align-items:center;gap:10px;margin:12px 0 0;padding:13px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(217,178,100,.28);font-size:13.5px;font-weight:700}" +
      "#m2grow span{flex:1}" +
      "#m2gsw{width:46px;height:26px;border-radius:999px;background:rgba(247,238,216,.25);position:relative;flex:0 0 auto;cursor:pointer;border:0;padding:0}" +
      "#m2gsw.on{background:#d9b264}" +
      "#m2gsw i{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:right .18s}" +
      "#m2gsw.on i{right:23px}";
    document.head.appendChild(s);
  }

  var AU = null, seq = [], cur = null, w = null, curIdx = -1;

  function build() {
    css();
    w = document.createElement("div");
    w.id = "m2gw"; w.hidden = true;
    w.innerHTML = '<div id="m2gh"><div id="m2gt1">وصلت</div><div id="m2gt2"></div></div>' +
      '<div id="m2gst"></div><div id="m2gstage"></div>' +
      '<div id="m2gf"><button id="m2gstop" type="button">إيقاف</button><button id="m2gagain" type="button">شغّل تاني</button></div>';
    document.body.appendChild(w);
    w.querySelector("#m2gstop").onclick = function () { stop(); w.hidden = true; };
    w.querySelector("#m2gagain").onclick = function () { if (cur) play(cur); };
    AU = document.createElement("audio");
    AU.preload = "none";
    AU.onended = next;
    document.body.appendChild(AU);
  }

  function status(t) { var e = document.getElementById("m2gst"); if (e) e.innerHTML = t; }

  function play(p) {
    cur = p;
    if (!w) build();
    w.hidden = false;
    w.querySelector("#m2gt2").textContent = p.name;
    var st = document.getElementById("m2gstage");
    st.innerHTML = '<div style="font-size:38px;opacity:.5">🎧</div>';
    seq = [];
    if (p.site) seq.push({ a: p.site, s: "بيحكيلك عن المكان…" });
    if (p.story) seq.push({ a: p.story, s: "والراوي بيحكي القصة…" });
    if (p.img) seq.push({ img: p.img, s: "وده شكل المكان زمان" });
    if (!seq.length) { status("مفيش صوت للمكان ده لسه"); return; }
    step(0);
  }

  function step(i) {
    if (i >= seq.length) { status("خلصت الحكاية. <b>تقدر تقفل</b> أو تسمعها تاني."); return; }
    var it = seq[i];
    if (it.img) {
      var st = document.getElementById("m2gstage");
      st.innerHTML = '<img src="' + it.img + '" alt="">' + (cur.year ? '<div id="m2gph">صورة من سنة ' + ad(cur.year) + "</div>" : "");
      status(it.s);
      return;
    }
    status(it.s + " <b>(" + ad(i + 1) + " من " + ad(seq.length) + ")</b>");
    curIdx = i;
    AU.src = it.a;
    AU.currentTime = 0;
    var pr = AU.play();
    if (pr && pr.catch) pr.catch(function () { step(i + 1); });
  }

  function next() { step(curIdx + 1); }

  function stop() { try { AU.pause(); } catch (e) {} }

  function check(lat, lng) {
    if (!on()) return;
    var best = null, bd = 1e9;
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], d = hav(lat, lng, p.lat, p.lng);
      if (d <= R && d < bd && !cool(p.id)) { bd = d; best = p; }
    }
    if (!best) return;
    if (cur && cur.id === best.id && w && !w.hidden) return;
    mark(best.id);
    play(best);
  }

  function watch() {
    if (!navigator.geolocation) return;
    try {
      navigator.geolocation.watchPosition(function (pos) {
        check(pos.coords.latitude, pos.coords.longitude);
      }, function () {}, { enableHighAccuracy: true, maximumAge: 30000, timeout: 25000 });
    } catch (e) {}
  }

  function settingsRow() {
    var anchor = document.getElementById("m2lang4btn");
    if (!anchor) return;
    if (document.getElementById("m2grow")) return;
    var host = anchor.parentElement;
    if (!host) return;
    var row = document.createElement("div");
    row.id = "m2grow";
    row.innerHTML = '<span>صوت المكان يشتغل لوحده لما أوصل</span><button id="m2gsw" type="button" class="' + (on() ? "on" : "") + '"><i></i></button>';
    row.querySelector("#m2gsw").onclick = function () {
      var v = !(localStorage.getItem(ON) !== "0");
      try { localStorage.setItem(ON, v ? "1" : "0"); } catch (e) {}
      this.classList.toggle("on", v);
      if (!v) stop();
    };
    host.insertAdjacentElement("afterend", row);
  }

  window.m2geoTest = function (id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) { play(PLACES[i]); return true; }
    return false;
  };
  window.m2geoPlaces = PLACES;

  function start() { try { settingsRow(); } catch (e) {} try { watch(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  setTimeout(start, 2000);
  setInterval(function () { try { settingsRow(); } catch (e) {} }, 900);
})();

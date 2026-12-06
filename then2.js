/* الجولات الصوتية — قسم جوّه «اكتشف مصر» */
(function () {
  if (window.__m2tours) return;
  window.__m2tours = 1;

  var AD = "٠١٢٣٤٥٦٧٨٩";
  function ad(n) { return String(n).replace(/[0-9]/g, function (d) { return AD[+d]; }); }
  function mmss(s) {
    s = Math.max(0, Math.round(s || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return ad(m) + ":" + ad(r < 10 ? "0" + r : r);
  }

  /* ====== الجولات ======
     كل جولة: { id, name, gov, lat, lng, audio } — audio مسار الملف جوّه الريبو.
     لو audio فاضي، الجولة بتظهر بحالة «الصوت قريب». */
  var TOURS = [
    { id: "giza",    name: "أهرامات الجيزة", gov: "الجيزة",    lat: 29.9792, lng: 31.1342, sec: 257, audio: "audio/story-01.ogg", site: "audio/site-01.ogg" },
    { id: "sphinx",  name: "أبو الهول",      gov: "الجيزة",    lat: 29.9753, lng: 31.1376, sec: 240, audio: "audio/story-02.ogg", site: "audio/site-02.ogg" },
    { id: "saqqara", name: "سقارة",          gov: "الجيزة",    lat: 29.8711, lng: 31.2166, sec: 259, audio: "audio/story-03.ogg", site: "audio/site-03.ogg" },
    { id: "dahshur", name: "دهشور",          gov: "الجيزة",    lat: 29.8078, lng: 31.2292, sec: 244, audio: "audio/story-04.ogg" },
    { id: "maidum",  name: "ميدوم",          gov: "بني سويف",  lat: 29.3872, lng: 31.1703, sec: 236, audio: "audio/story-05.ogg" },
    { id: "karnak",  name: "معابد الكرنك",   gov: "الأقصر",    lat: 25.7188, lng: 32.6573, sec: 261, audio: "audio/story-06.ogg", site: "audio/site-04.ogg" },
    { id: "luxor",   name: "معبد الأقصر",    gov: "الأقصر",    lat: 25.6990, lng: 32.6390, sec: 241, audio: "audio/story-07.ogg" },
    { id: "valley",  name: "وادي الملوك",    gov: "الأقصر",    lat: 25.7402, lng: 32.6014, sec: 248, audio: "audio/story-08.ogg" }
  ];
  var TARGET = 300;

  var GOVS = ["القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الشرقية", "الدقهلية", "البحيرة", "المنوفية", "الغربية", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "شمال سيناء", "جنوب سيناء", "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", "مطروح"];

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function css() {
    if (document.getElementById("m2tourcss")) return;
    var s = document.createElement("style");
    s.id = "m2tourcss";
    s.textContent =
      "#m2tw2{position:fixed;inset:0;z-index:2147482950;background:#0b1630;color:#f7eed8;display:flex;flex-direction:column;font-family:inherit}" +
      "#m2tw2[hidden]{display:none}" +
      "#m2th2{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:14px 14px 10px;border-bottom:1px solid rgba(217,178,100,.25)}" +
      "#m2tb2{background:none;border:0;color:#d9b264;font-size:22px;line-height:1;padding:4px 6px;cursor:pointer}" +
      "#m2tt2{font-size:17px;font-weight:800;flex:1}" +
      "#m2tsoon{font-size:10.5px;font-weight:800;color:#0b1630;background:#d9b264;border-radius:999px;padding:3px 9px}" +
      "#m2tsearch{flex:0 0 auto;margin:10px 14px 4px;position:relative}" +
      "#m2tq{width:100%;box-sizing:border-box;background:#0f1a30;border:1px solid rgba(217,178,100,.35);color:#f7eed8;border-radius:12px;padding:11px 38px 11px 12px;font:inherit;font-size:13.5px}" +
      "#m2tq::placeholder{color:rgba(247,238,216,.45)}" +
      "#m2tqi{position:absolute;left:12px;top:50%;transform:translateY(-50%);opacity:.6;font-size:14px}" +
      "#m2tchips{flex:0 0 auto;display:flex;gap:7px;overflow-x:auto;padding:8px 14px 8px;scrollbar-width:none}" +
      "#m2tchips::-webkit-scrollbar{display:none}" +
      ".m2tc{flex:0 0 auto;border:1px solid rgba(217,178,100,.35);background:transparent;color:#f7eed8;border-radius:999px;padding:6px 12px;font:inherit;font-size:12px;cursor:pointer;opacity:.85}" +
      ".m2tc.on{background:#d9b264;color:#0b1630;font-weight:800;opacity:1}" +
      "#m2tline{flex:0 0 auto;margin:0 14px 4px;font-size:11.5px;color:rgba(217,178,100,.95)}" +
      "#m2tbody{flex:1 1 auto;overflow-y:auto;padding:6px 14px 150px}" +
      ".m2tgov{margin:12px 0 6px;font-size:13px;font-weight:800;color:#d9b264}" +
      ".m2trow{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:#0f1a30;border:1px solid rgba(217,178,100,.22);border-radius:12px;padding:11px 12px;margin-bottom:8px;color:#f7eed8;font:inherit;font-size:13.5px;cursor:pointer}" +
      ".m2trow .pl{color:#d9b264;font-size:15px}" +
      ".m2trow .n{flex:1}" +
      ".m2trow .m{font-size:11px;color:rgba(247,238,216,.6)}" +
      ".m2trow.soon{opacity:.55}" +
      "#m2tempty{margin:22px 0;text-align:center;border:1px dashed rgba(217,178,100,.45);border-radius:16px;padding:24px 18px;background:rgba(217,178,100,.05)}" +
      "#m2tempty .e1{font-size:32px;line-height:1;margin-bottom:12px;color:#d9b264}" +
      "#m2tempty .e2{font-size:15.5px;font-weight:800;margin-bottom:8px;color:#f7eed8}" +
      "#m2tempty .e3{font-size:12.5px;line-height:1.8;color:rgba(247,238,216,.85)}" +
      "#m2tpl{flex:0 0 auto;position:absolute;left:0;right:0;bottom:0;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 78px);background:#08101f;border-top:1px solid rgba(217,178,100,.3);box-shadow:0 -10px 24px rgba(0,0,0,.5)}" +
      "#m2tpl[hidden]{display:none}" +
      "#m2tpt{font-size:13px;font-weight:800;margin-bottom:6px;color:#f7eed8}"+
      "#m2tsw{display:flex;gap:7px;margin-bottom:8px}"+
      ".m2tsb{flex:0 0 auto;border:1px solid rgba(217,178,100,.4);background:transparent;color:#f7eed8;border-radius:999px;padding:5px 11px;font:inherit;font-size:11.5px;cursor:pointer;opacity:.75}"+
      ".m2tsb.on{background:#d9b264;color:#0b1630;font-weight:800;opacity:1}" +
      "#m2tpr{display:flex;align-items:center;gap:10px}" +
      "#m2tpb{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:0;background:#d9b264;color:#0b1630;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
      "#m2tpbar{flex:1;height:6px;border-radius:999px;background:rgba(247,238,216,.2);position:relative;cursor:pointer}" +
      "#m2tpfill{position:absolute;top:0;bottom:0;right:0;width:0;background:#d9b264;border-radius:999px}" +
      "#m2tptime{flex:0 0 auto;font-size:11px;color:rgba(247,238,216,.75);min-width:74px;text-align:left}";
    document.head.appendChild(s);
  }

  var activeGov = "";
  var AU = null, cur = null;

  function fmtRow(t, i) {
    var soon = !t.audio;
    return '<button class="m2trow' + (soon ? " soon" : "") + '" type="button" data-i="' + i + '">' +
      '<span class="pl">' + (soon ? "⏳" : "▶") + "</span>" +
      '<span class="n">' + t.name + "</span>" +
      '<span class="m">' + (soon ? "الصوت قريب" : mmss(t.sec)) + "</span></button>";
  }

  function rowsHTML() {
    var q = ((document.getElementById("m2tq") || {}).value || "").trim();
    var list = TOURS.filter(function (t) {
      if (activeGov && t.gov !== activeGov) return false;
      if (!q) return true;
      return (t.name + " " + t.gov).indexOf(q) > -1;
    });
    if (!list.length) return '<div id="m2tempty"><div class="e1">🔎</div><div class="e2">مفيش نتايج</div><div class="e3">جرّب اسم مكان تاني أو محافظة تانية.</div></div>';
    var out = "", last = "";
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      if (t.gov !== last) { out += '<div class="m2tgov">' + t.gov + "</div>"; last = t.gov; }
      out += fmtRow(t, TOURS.indexOf(t));
    }
    return out;
  }

  function paint() {
    var b = document.getElementById("m2tbody");
    if (!b) return;
    b.innerHTML = rowsHTML();
    var rs = b.querySelectorAll(".m2trow");
    for (var i = 0; i < rs.length; i++) {
      rs[i].onclick = function () {
        var t = TOURS[+this.getAttribute("data-i")];
        if (!t) return;
        if (!t.audio && !t.site) { toast("الصوت لسه جاي"); return; }
        play(t, "story");
      };
    }
  }

  function toast(msg) {
    var p = document.getElementById("m2tpt");
    if (p) { var old = p.textContent; p.textContent = msg; setTimeout(function () { p.textContent = old; }, 1600); }
  }

  function play(t, which) {
    var pl = document.getElementById("m2tpl");
    var ti = document.getElementById("m2tpt");
    if (!pl || !AU) return;
    pl.hidden = false;
    ti.textContent = t.name;
    var sw = document.getElementById("m2tsw");
    if (sw) {
      if (t.site) {
        sw.innerHTML = '<button class="m2tsb' + (which === "site" ? "" : " on") + '" type="button" data-k="story">القصة</button>' +
          '<button class="m2tsb' + (which === "site" ? " on" : "") + '" type="button" data-k="site">صوت المكان</button>';
        var bs = sw.querySelectorAll(".m2tsb");
        for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { play(cur, this.getAttribute("data-k")); };
      } else sw.innerHTML = "";
    }
    var src = (which === "site" && t.site) ? t.site : t.audio;
    if (!src) { toast("الصوت لسه جاي"); return; }
    if (cur && cur.id === t.id && AU.getAttribute("src") === src && !AU.paused) { AU.pause(); return; }
    cur = t;
    if (AU.getAttribute("src") === src) { AU.currentTime = 0; }
    else AU.src = src;
    var pr = AU.play();
    if (pr && pr.catch) pr.catch(function () { toast("الصوت مش متاح"); });
  }

  function toggle() {
    if (!AU) return;
    if (AU.paused) { var pr = AU.play(); if (pr && pr.catch) pr.catch(function () { toast("الصوت مش متاح"); }); }
    else AU.pause();
  }

  function open() {
    css();
    var w = document.getElementById("m2tw2");
    if (!w) {
      w = el("div", { id: "m2tw2" });
      var h = el("div", { id: "m2th2" });
      var back = el("button", { id: "m2tb2", type: "button" }, "→");
      back.onclick = function () { w.hidden = true; if (AU) AU.pause(); var sh = document.getElementById("m2sheet"); if (sh) sh.style.display = ""; };
      h.appendChild(back); h.appendChild(el("div", { id: "m2tt2" }, "جولة صوتية بالـGPS"));
      var sr = el("div", { id: "m2tsearch" });
      sr.appendChild(el("span", { id: "m2tqi" }, "🔎"));
      var q = el("input", { id: "m2tq", type: "search", placeholder: "دوّر على مكان أو محافظة…", autocomplete: "off" });
      q.addEventListener("input", paint);
      sr.appendChild(q);
      var ch = el("div", { id: "m2tchips" });
      var all = el("button", { class: "m2tc on", type: "button" }, "كل المحافظات");
      all.setAttribute("data-gov", "");
      all.onclick = function () { activeGov = ""; markChips(); paint(); };
      ch.appendChild(all);
      for (var i = 0; i < GOVS.length; i++) {
        var c = el("button", { class: "m2tc", type: "button" }, GOVS[i]);
        c.setAttribute("data-gov", GOVS[i]);
        c.onclick = function () { activeGov = this.getAttribute("data-gov"); markChips(); paint(); };
        ch.appendChild(c);
      }
      var line = el("div", { id: "m2tline" }, "");
      var body = el("div", { id: "m2tbody" });
      var pl = el("div", { id: "m2tpl" });
      pl.hidden = true;
      pl.appendChild(el("div", { id: "m2tpt" }, ""));
      pl.appendChild(el("div", { id: "m2tsw" }));
      var pr = el("div", { id: "m2tpr" });
      var btn = el("button", { id: "m2tpb", type: "button" }, "▶");
      btn.onclick = toggle;
      var bar = el("div", { id: "m2tpbar" });
      var fill = el("div", { id: "m2tpfill" });
      bar.appendChild(fill);
      bar.onclick = function (ev) {
        if (!AU || !AU.duration) return;
        var r = bar.getBoundingClientRect();
        var x = ev.clientX - r.left;
        var ratio = 1 - x / r.width;
        AU.currentTime = Math.max(0, Math.min(AU.duration, ratio * AU.duration));
      };
      var tm = el("div", { id: "m2tptime" }, "٠:٠٠ / ٠:٠٠");
      pr.appendChild(btn); pr.appendChild(bar); pr.appendChild(tm);
      pl.appendChild(pr);
      w.appendChild(h); w.appendChild(sr); w.appendChild(ch); w.appendChild(line); w.appendChild(body); w.appendChild(pl);
      document.body.appendChild(w);

      AU = document.createElement("audio");
      AU.preload = "none";
      AU.addEventListener("play", function () { var b = document.getElementById("m2tpb"); if (b) b.textContent = "❚❚"; });
      AU.addEventListener("pause", function () { var b = document.getElementById("m2tpb"); if (b) b.textContent = "▶"; });
      AU.addEventListener("timeupdate", function () {
        var f = document.getElementById("m2tpfill");
        var t = document.getElementById("m2tptime");
        if (!AU.duration) return;
        if (f) f.style.width = (AU.currentTime / AU.duration * 100) + "%";
        if (t) t.textContent = mmss(AU.currentTime) + " / " + mmss(AU.duration);
      });
      AU.addEventListener("error", function () { toast("الصوت مش متاح"); });
      document.body.appendChild(AU);
    }
    var ln = document.getElementById("m2tline");
    if (ln) ln.textContent = ad(TOURS.filter(function (t) { return !!t.audio; }).length) + " جولات جاهزة · " + ad(TARGET) + " في الطريق";
    markChips();
    paint();
    var sh = document.getElementById("m2sheet");
    if (sh) sh.style.display = "none";
    w.hidden = false;
  }

  function markChips() {
    var cs = document.querySelectorAll("#m2tchips .m2tc");
    for (var i = 0; i < cs.length; i++) {
      var g = cs[i].getAttribute("data-gov");
      if ((g || "") === (activeGov || "")) cs[i].classList.add("on");
      else cs[i].classList.remove("on");
    }
  }

  function injectSheet() {
    var sh = document.getElementById("m2sheet");
    if (!sh) return false;
    var shown = /show/.test(sh.className || "") && sh.style.display !== "none";
    if (!shown) return false;
    var t = (sh.innerText || "").replace(/\s+/g, "");
    if (t.indexOf("اكتشفمصر") !== 0) return false;
    if (document.getElementById("m2tours")) return true;
    var first = sh.querySelector("button");
    if (!first) return false;
    try {
      var b = first.cloneNode(true);
      b.id = "m2tours";
      var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null, false), n;
      while ((n = w.nextNode())) {
        if (n.nodeValue && n.nodeValue.trim().length > 1) { n.nodeValue = (document.documentElement.lang || "").indexOf("en") === 0 ? "GPS audio tour" : "جولة صوتية بالـGPS"; break; }
      }
      var w2 = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null, false), n2;
      while ((n2 = w2.nextNode())) {
        var v = (n2.nodeValue || "").trim();
        if (v && v.length <= 3 && !/[\u0600-\u06FF]/.test(v)) { n2.nodeValue = "🎧"; break; }
      }
      b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
      first.parentNode.appendChild(b);
      return true;
    } catch (e) { return false; }
  }

  function watchSheet() {
    var sh = document.getElementById("m2sheet");
    if (!sh || sh.__m2tw) return;
    sh.__m2tw = 1;
    try { new MutationObserver(function () { try { injectSheet(); } catch (e) {} }).observe(sh, { attributes: true, childList: true, subtree: true }); } catch (e) {}
  }

  function boot() { css(); watchSheet(); injectSheet(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 1500);
  setTimeout(boot, 4000);
  setInterval(function () { try { boot(); } catch (e) {} }, 3000);
  setInterval(function () { try { injectSheet(); } catch (e) {} }, 400);
  window.M2_TOURS_OPEN = open;
})();

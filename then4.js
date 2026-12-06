(function () {
  if (window.__m2mu) return; window.__m2mu = 1;
  var PHOTOS_V = 7, CHUNK = 80;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function el(t, a, k) {
    var e = document.createElement(t);
    if (a) for (var i in a) { if (i === "cls") e.className = a[i]; else e.setAttribute(i, a[i]); }
    if (k != null) e.textContent = k;
    return e;
  }
  function norm(s) {
    return String(s || "").replace(/[\u064B-\u0652]/g, "").replace(/[\u0623\u0625\u0622]/g, "\u0627")
      .replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064A").replace(/\u0624/g, "\u0648")
      .replace(/\u0626/g, "\u064A").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function dateTxt(p) {
    if (!p.y) return "تاريخ غير معروف";
    return p.approx ? "حوالي " + ar(p.y) : ar(p.y);
  }
  function srcAr(c) {
    var t = String(c || "");
    if (/Metropolitan|MET/i.test(t)) return "متحف المتروبوليتان";
    if (/Brooklyn/i.test(t)) return "متحف بروكلين";
    if (/Library of Congress/i.test(t)) return "مكتبة الكونجرس الأمريكية";
    if (/New York Public Library|NYPL/i.test(t)) return "مكتبة نيويورك العامة";
    if (/Rijksmuseum/i.test(t)) return "متحف ريكس";
    if (/British Library/i.test(t)) return "المكتبة البريطانية";
    if (/Getty/i.test(t)) return "متحف جيتي";
    if (/Internet Archive/i.test(t)) return "أرشيف الإنترنت";
    if (/Smithsonian/i.test(t)) return "متحف سميثسونيان";
    if (/Bodleian/i.test(t)) return "مكتبة بودليان";
    if (/Univers|Heidelberg/i.test(t)) return "مكتبة جامعة هايدلبرج";
    return "ويكيميديا كومنز";
  }
  function licAr(l) {
    var t = String(l || "");
    if (/^CC0/i.test(t)) return "ملك عام (CC0)";
    if (/Public domain/i.test(t)) return "ملك عام";
    if (/No restrictions/i.test(t)) return "بدون قيود";
    var m = t.match(/CC BY[ -]?([0-9.]+)/i);
    if (m) return "رخصة المشاع الإبداعي " + ar(m[1].replace(".", "٫")) + " (نسب المصنف)";
    if (/CC BY/i.test(t)) return "رخصة المشاع الإبداعي (نسب المصنف)";
    return "رخصة حرة";
  }
  function km(a, b, c, d) {
    var R = 6371, r = Math.PI / 180, dLa = (c - a) * r, dLo = (d - b) * r;
    var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
  }
  var CSS = "" +
    "#m2mu{position:fixed;inset:0;z-index:2147482960;background:#0b1630;display:flex;flex-direction:column;direction:rtl;color:#f7eed8;font-family:inherit}" +
    "#m2mu[hidden]{display:none}" +
    "#m2muh{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:#08101f;border-bottom:1px solid rgba(217,178,100,.28)}" +
    "#m2muh .t{font-size:17px;font-weight:800;color:#d9b264}" +
    "#m2muh .s{font-size:13.5px;font-weight:700;color:rgba(247,238,216,.85);margin-top:3px;letter-spacing:.5px}" +
    "#m2mux{border:0;background:transparent;color:#f7eed8;font-size:22px;line-height:1;padding:4px 6px;cursor:pointer}" +
    "#m2musb{flex:0 0 auto;display:flex;gap:8px;padding:10px 14px 4px}" +
    "#m2muq{flex:1;background:#0f1a30;border:1px solid rgba(217,178,100,.3);border-radius:12px;padding:9px 12px;color:#f7eed8;font:inherit;font-size:13px}" +
    "#m2munear{flex:0 0 auto;border:1px solid rgba(217,178,100,.4);background:transparent;color:#f7eed8;border-radius:12px;padding:9px 11px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}" +
    "#m2munear.on{background:#d9b264;color:#0b1630;font-weight:800}" +
    "#m2muc{flex:0 0 auto;display:flex;gap:7px;overflow-x:auto;padding:8px 14px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}" +
    "#m2muc::-webkit-scrollbar{display:none}" +
    ".m2muc{flex:0 0 auto;border:1px solid rgba(217,178,100,.35);background:transparent;color:#f7eed8;border-radius:999px;padding:6px 12px;font:inherit;font-size:12px;cursor:pointer;opacity:.85;white-space:nowrap}" +
    ".m2muc.on{background:#d9b264;color:#0b1630;font-weight:800;opacity:1}" +
    ".m2muc.gold{border-color:#d9b264;color:#d9b264}" +
    "#m2mub{flex:1 1 auto;overflow-y:auto;padding:4px 14px 96px;-webkit-overflow-scrolling:touch}" +
    ".m2mug{margin:12px 0 6px;font-size:13px;font-weight:800;color:#d9b264;display:flex;justify-content:space-between;align-items:baseline}" +
    ".m2mug span{font-size:12.5px;font-weight:600;color:rgba(247,238,216,.8)}" +
    ".m2mur{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:#0f1a30;border:1px solid rgba(217,178,100,.22);border-radius:12px;padding:8px;margin-bottom:8px;color:#f7eed8;font:inherit;cursor:pointer}" +
    ".m2mur .ph{flex:0 0 auto;width:84px;height:60px;border-radius:9px;overflow:hidden;background:#16233c}" +
    ".m2mur .ph img{width:100%;height:100%;object-fit:cover;display:block}" +
    ".m2mur .tx{flex:1;min-width:0}" +
    ".m2mur .nm{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".m2mur .dt{font-size:11.5px;color:rgba(247,238,216,.72);margin-top:2px}" +
    ".m2mur .au{font-size:10.5px;color:rgba(247,238,216,.5);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:right}" +
    "#m2muempty{margin:26px 0;text-align:center;border:1px dashed rgba(217,178,100,.4);border-radius:16px;padding:22px 16px;color:rgba(247,238,216,.8);font-size:13px;line-height:1.9}" +
    "#m2mumore{margin:6px 0 20px;text-align:center;font-size:12px;color:rgba(247,238,216,.6)}" +
    "#m2mud{position:fixed;inset:0;z-index:2147482970;background:rgba(5,10,20,.97);display:flex;flex-direction:column;direction:rtl}" +
    "#m2mud[hidden]{display:none}" +
    "#m2mud .bar{flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 8px}" +
    "#m2mud .bar b{font-size:15px;color:#d9b264;font-weight:800}" +
    "#m2mud .bar button{border:0;background:transparent;color:#f7eed8;font-size:22px;padding:4px 6px;cursor:pointer}" +
    "#m2mud .im{flex:1 1 auto;display:flex;align-items:center;justify-content:center;padding:0 10px;min-height:0;overflow:hidden}" +
    "#m2mud .im img{max-width:100%;max-height:100%;object-fit:contain;border-radius:10px}" +
    "#m2mud .im .ld{font-size:12px;color:rgba(247,238,216,.6)}" +
    "#m2mud .meta{flex:0 0 auto;padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 18px);font-size:12.5px;line-height:1.9;color:rgba(247,238,216,.85);max-height:42%;overflow-y:auto}" +
    "#m2mud .meta .n{font-size:15px;font-weight:800;color:#f7eed8}" +
    "#m2mud .meta a{color:#d9b264}";
  var style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);

  var panel, body, chips, qBox, nearBtn, head, detail, items = [], ready = false, geo = null, geoAsked = false, entries = [], painted = 0;
  var state = { q: "", gov: "all", near: false, old: false };

  function map(a) {
    return { id: a[0], ar: a[1], en: a[2], gov: a[3] || "غير محدد", lat: a[4], lon: a[5], y: a[6] || 0, approx: !!a[7], era: a[8] || "", lic: a[9] || "", art: a[10] || "", credit: a[11] || "", page: a[12] || "", img: a[13] || "", thumb: a[14] || a[13] || "", tar: a[15] || "", crop: (a[16] && a[16].length === 4) ? a[16] : null };
  }
  function oldOf(p) { return p.y >= 1839 && p.y <= 1880; }

  function build() {
    panel = el("div", { id: "m2mu", hidden: "hidden" });
    var h = el("div", { id: "m2muh" });
    var box = el("div");
    box.appendChild(el("div", { cls: "t" }, "متحف الصور"));
    head = el("div", { cls: "s" }, "");
    box.appendChild(head);
    h.appendChild(box);
    var x = el("button", { id: "m2mux", type: "button" }, "✕");
    x.onclick = function () { panel.hidden = true; };
    h.appendChild(x);
    panel.appendChild(h);

    var sb = el("div", { id: "m2musb" });
    qBox = el("input", { id: "m2muq", type: "search", placeholder: "دوّر على مكان أو محافظة..." });
    qBox.oninput = function () { state.q = qBox.value.trim(); render(); };
    sb.appendChild(qBox);
    nearBtn = el("button", { id: "m2munear", type: "button" }, "الأقرب ليا");
    nearBtn.onclick = function () { toggleNear(); };
    sb.appendChild(nearBtn);
    panel.appendChild(sb);

    chips = el("div", { id: "m2muc" });
    panel.appendChild(chips);
    body = el("div", { id: "m2mub" });
    body.onscroll = function () {
      if (body.scrollTop + body.clientHeight > body.scrollHeight - 400) paint();
    };
    panel.appendChild(body);
    document.body.appendChild(panel);

    detail = el("div", { id: "m2mud", hidden: "hidden" });
    document.body.appendChild(detail);
  }

  function govList() {
    var m = {}, out = [];
    for (var i = 0; i < items.length; i++) {
      var g = items[i].gov || "محافظة غير محددة";
      if (!m[g]) { m[g] = 0; out.push(g); }
      m[g]++;
    }
    out.sort(function (a, b) { return m[b] - m[a]; });
    var gi = out.indexOf("مصر عام");
    if (gi > -1) { out.splice(gi, 1); out.push("مصر عام"); }
    return out;
  }
  function chipsRender() {
    chips.innerHTML = "";
    var olds = 0;
    for (var i = 0; i < items.length; i++) if (oldOf(items[i])) olds++;
    var mk = function (label, on, fn, gold) {
      var b = el("button", { cls: "m2muc" + (on ? " on" : "") + (gold ? " gold" : ""), type: "button" }, label);
      b.onclick = fn;
      chips.appendChild(b);
    };
    mk("أقدم الصور (" + ar(olds) + ")", state.old, function () { state.old = !state.old; if (state.old) state.gov = "all"; state.near = false; nearBtn.className = ""; chipsRender(); render(); }, !state.old);
    mk("كل المحافظات", !state.old && state.gov === "all", function () { state.gov = "all"; state.old = false; if (state.near) { state.near = false; nearBtn.className = ""; } chipsRender(); render(); });
    var gs = govList();
    for (var j = 0; j < gs.length; j++) {
      (function (g) {
        mk(g, !state.old && state.gov === g, function () { state.gov = g; state.old = false; if (state.near) { state.near = false; nearBtn.className = ""; } chipsRender(); render(); });
      })(gs[j]);
    }
  }
  function decade(y) {
    if (!y) return "تاريخ غير معروف";
    return "عقد " + ar(Math.floor(y / 10) * 10);
  }
  function match(p) {
    if (state.old && !oldOf(p)) return false;
    if (state.gov !== "all" && (p.gov || "محافظة غير محددة") !== state.gov) return false;
    if (!state.q) return true;
    return norm(p.ar + " " + p.en + " " + p.gov + " " + p.y + " " + p.art).indexOf(norm(state.q)) >= 0;
  }
  function groupOrder(a, b) {
    var ya = a.y || 9999, yb = b.y || 9999;
    if (ya !== yb) return ya - yb;
    return 0;
  }
  function compute() {
    var list = [], i;
    for (i = 0; i < items.length; i++) if (match(items[i])) list.push(items[i]);
    entries = [];
    if (!list.length) { head.textContent = "مفيش نتايج"; return; }
    head.textContent = ar(list.length) + " صورة" + (state.q ? " في البحث" : "");
    if (state.near && geo) {
      for (i = 0; i < list.length; i++) {
        var p = list[i];
        p._km = (p.lat != null && p.lon != null) ? km(geo.lat, geo.lon, +p.lat, +p.lon) : null;
      }
      list.sort(function (a, b) { return (a._km == null ? 1e9 : a._km) - (b._km == null ? 1e9 : b._km); });
      entries.push({ g: "الأقرب ليك", c: list.length });
      for (i = 0; i < list.length; i++) entries.push({ p: list[i] });
    } else if (state.gov === "all" && !state.old) {
      var byGov = {}, order = [];
      for (i = 0; i < list.length; i++) {
        var g = list[i].gov || "محافظة غير محددة";
        if (!byGov[g]) { byGov[g] = []; order.push(g); }
        byGov[g].push(list[i]);
      }
      order.sort(function (a, b) { return byGov[b].length - byGov[a].length; });
      var gi2 = order.indexOf("مصر عام");
      if (gi2 > -1) { order.splice(gi2, 1); order.push("مصر عام"); }
      for (i = 0; i < order.length; i++) {
        var arr = byGov[order[i]].sort(groupOrder);
        entries.push({ g: order[i], c: arr.length });
        for (var k = 0; k < arr.length; k++) entries.push({ p: arr[k] });
      }
    } else {
      var byD = {}, dorder = [];
      for (i = 0; i < list.length; i++) {
        var d = decade(list[i].y);
        if (!byD[d]) { byD[d] = []; dorder.push(d); }
        byD[d].push(list[i]);
      }
      dorder.sort(function (a, b) {
        var va = a === "تاريخ غير معروف" ? 9999 : +a.replace(/[^\d٠-٩]/g, "").replace(/[٠-٩]/g, function (c) { return AR.indexOf(c); }) || 9999;
        var vb = b === "تاريخ غير معروف" ? 9999 : +b.replace(/[^\d٠-٩]/g, "").replace(/[٠-٩]/g, function (c) { return AR.indexOf(c); }) || 9999;
        return va - vb;
      });
      for (i = 0; i < dorder.length; i++) {
        var a2 = byD[dorder[i]].sort(groupOrder);
        entries.push({ g: dorder[i], c: a2.length });
        for (var k2 = 0; k2 < a2.length; k2++) entries.push({ p: a2[k2] });
      }
    }
  }

  function applyCrop(im, box, c, mode, maxH) {
    function go() {
      var nw = im.naturalWidth, nh = im.naturalHeight; if (!nw || !nh) return;
      var cw0 = (c[2] - c[0]) * nw, ch0 = (c[3] - c[1]) * nh; if (cw0 < 4 || ch0 < 4) return;
      var bw = box.clientWidth || parseFloat(box.style.width) || 84, bh = box.clientHeight || parseFloat(box.style.height) || 60, sc;
      if (mode === "fit") { sc = Math.min(bw / cw0, maxH / ch0); bw = cw0 * sc; bh = ch0 * sc; box.style.width = bw + "px"; box.style.height = bh + "px"; }
      else { sc = Math.max(bw / cw0, bh / ch0); }
      im.style.cssText = "position:absolute;max-width:none;max-height:none;object-fit:fill;width:" + (nw * sc) + "px;height:" + (nh * sc) + "px;left:" + (-(c[0] * nw * sc) + (bw - cw0 * sc) / 2) + "px;top:" + (-(c[1] * nh * sc) + (bh - ch0 * sc) / 2) + "px";
    }
    box.style.position = "relative"; box.style.overflow = "hidden";
    if (im.complete && im.naturalWidth) go(); else im.addEventListener("load", go);
  }
  function row(p) {
    var r = el("button", { cls: "m2mur", type: "button" });
    var ph = el("div", { cls: "ph" });
    var im = el("img", { src: p.thumb, alt: p.ar, loading: "lazy", decoding: "async" });
    im.onerror = function () { if (im.src !== p.img && p.img) im.src = p.img; };
    ph.appendChild(im);
    if (p.crop) applyCrop(im, ph, p.crop, "cover");
    r.appendChild(ph);
    var tx = el("div", { cls: "tx" });
    tx.appendChild(el("div", { cls: "nm" }, p.ar || p.tar || ""));
    var d = dateTxt(p);
    if (state.near && p._km != null) d += " · " + (p._km < 1 ? "أقل من كيلو" : ar(p._km) + " كم");
    tx.appendChild(el("div", { cls: "dt" }, d));
    if (p.art) tx.appendChild(el("div", { cls: "au" }, p.art.split(/[;,/]/)[0].trim()));
    r.appendChild(tx);
    r.onclick = function () { openDetail(p); };
    return r;
  }
  function paint() {
    if (painted >= entries.length) return;
    var end = Math.min(painted + CHUNK, entries.length), frag = document.createDocumentFragment();
    for (var i = painted; i < end; i++) {
      var e = entries[i];
      if (e.g != null) {
        var h = el("div", { cls: "m2mug" });
        h.appendChild(el("div", null, e.g));
        h.appendChild(el("span", null, ar(e.c) + " صورة"));
        frag.appendChild(h);
      } else frag.appendChild(row(e.p));
    }
    var more = document.getElementById("m2mumore");
    if (more) more.parentNode.removeChild(more);
    body.appendChild(frag);
    painted = end;
    if (painted < entries.length) body.appendChild(el("div", { id: "m2mumore" }, "بنجهز باقي الصور..."));
  }
  function render() {
    body.innerHTML = "";
    painted = 0;
    compute();
    if (!entries.length) {
      var em = el("div", { id: "m2muempty" });
      em.appendChild(el("div", null, "مفيش صور مطابقة للبحث ده."));
      em.appendChild(el("div", null, "جرّب اسم مكان تاني أو «كل المحافظات»."));
      body.appendChild(em);
      return;
    }
    paint();
  }
  function openDetail(p) {
    detail.innerHTML = "";
    var bar = el("div", { cls: "bar" });
    bar.appendChild(el("b", null, p.ar));
    var x = el("button", { type: "button" }, "✕");
    x.onclick = function () { detail.hidden = true; };
    bar.appendChild(x);
    detail.appendChild(bar);
    var wrap = el("div", { cls: "im" });
    wrap.appendChild(el("div", { cls: "ld" }, "بنحمّل الصورة..."));
    detail.appendChild(wrap);
    var meta = el("div", { cls: "meta" });
    meta.appendChild(el("div", { cls: "n" }, p.ar));
    var line = dateTxt(p) + (p.gov ? " · " + p.gov : "");
    meta.appendChild(el("div", null, line));
    if (p.art) meta.appendChild(el("div", null, "التصوير: " + p.art));
    meta.appendChild(el("div", null, "المصدر: " + srcAr(p.credit) + (p.lic ? " · " + licAr(p.lic) : "")));
    if (p.page) {
      var a = el("a", { href: p.page, target: "_blank", rel: "noopener" }, "صفحة الصورة الأصلية");
      meta.appendChild(a);
    }
    detail.appendChild(meta);
    detail.hidden = false;
    var big = el("img", { src: p.img, alt: p.ar });
    function put() {
      wrap.innerHTML = "";
      if (p.crop) {
        var cb = el("div", { cls: "cb" });
        cb.style.cssText = "width:" + Math.max(120, wrap.clientWidth - 20) + "px;height:" + Math.max(120, wrap.clientHeight) + "px;border-radius:10px";
        cb.appendChild(big); wrap.appendChild(cb);
        applyCrop(big, cb, p.crop, "fit", Math.max(120, wrap.clientHeight));
      } else wrap.appendChild(big);
    }
    big.onload = function () { if (!big.parentNode) put(); };
    big.onerror = function () { wrap.innerHTML = ""; wrap.appendChild(el("div", { cls: "ld" }, "الصورة مش متاحة دلوقتي.")); };
    if (big.complete && big.naturalWidth) put();
  }
  function toggleNear() {
    if (state.near) { state.near = false; nearBtn.className = ""; render(); return; }
    if (geo) { applyGeo(); return; }
    if (!navigator.geolocation) { return; }
    if (geoAsked) { render(); return; }
    geoAsked = true;
    var old = nearBtn.textContent;
    nearBtn.textContent = "بحدد مكانك...";
    navigator.geolocation.getCurrentPosition(function (pos) {
      geo = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      nearBtn.textContent = old;
      applyGeo();
    }, function () {
      nearBtn.textContent = old;
      head.textContent = "مفيش إذن للموقع، بنرتب بالمحافظة";
      setTimeout(function () { render(); }, 2200);
    }, { timeout: 8000, maximumAge: 300000 });
  }
  function applyGeo() {
    if (!geo) return;
    state.near = true; nearBtn.className = "on";
    render();
    body.scrollTop = 0;
  }
  var loading = false, loaded = false;
  var pendQ0 = null;
  function afterLoad() { if (ready && loaded) { chipsRender(); render(); if (pendQ) { state.q = pendQ; if (qBox) qBox.value = pendQ; pendQ = null; render(); } } }
  function failMsg() {
    if (!ready) return;
    body.innerHTML = "";
    var e = el("div", { id: "m2muempty" });
    e.appendChild(el("div", null, "الصور مش راضية تتحمل دلوقتي."));
    e.appendChild(el("div", null, "اتأكد من النت وجرب تاني."));
    body.appendChild(e);
  }
  function load() {
    if (loading || loaded) return;
    if (window.M2_PHOTOS && window.M2_PHOTOS.length) { items = window.M2_PHOTOS.map(map); loaded = true; afterLoad(); return; }
    loading = true;
    try {
      fetch("photos.json?v=" + PHOTOS_V, { cache: "force-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        loading = false;
        if (j && j.p && j.p.length) { items = j.p.map(map); loaded = true; afterLoad(); } else failMsg();
      }).catch(function () { loading = false; failMsg(); });
    } catch (e) { loading = false; failMsg(); }
  }
  function openMuseum() {
    if (!ready) { build(); ready = true; }
    panel.hidden = false;
    if (loaded) { chipsRender(); render(); }
    else {
      body.innerHTML = "";
      var e = el("div", { id: "m2muempty" }, "بنحمّل الصور...");
      body.appendChild(e);
      head.textContent = "";
      load();
    }
    return true;
  }
  window.M2_MUSEUM_OPEN = openMuseum;
  var pendQ = null;
  window.M2_MUSEUM_SEARCH = function (q) {
    openMuseum();
    if (qBox) qBox.value = q;
    state.q = q || ""; state.gov = "all"; state.old = false; state.near = false;
    if (loaded) { chipsRender(); render(); body.scrollTop = 0; }
    else pendQ = q;
  };
  window.M2_MUSEUM_DATA = function (arr) { items = (arr || []).map(map); loaded = true; if (!ready) { build(); ready = true; } chipsRender(); render(); };

  // home tile
  function tile() {
    return true; // المتحف بقى جوه «مصر زمان»
    var host = document.getElementById("h4cards");
    var ref = document.getElementById("h4cThen") || document.getElementById("h4cTr");
    if (!host || !ref) return false;
    if (document.getElementById("h4cMu")) return true;
    try {
      var t = ref.cloneNode(true);
      t.id = "h4cMu";
      var lb = t.querySelector(".lb");
      if (lb) lb.textContent = "متحف الصور";
      var ic = t.querySelector(".ic");
      if (ic) ic.innerHTML = '<span style="font-size:20px;line-height:1">🖼️</span>';
      t.style.backgroundImage = 'linear-gradient(180deg,rgba(11,22,48,.10),rgba(11,22,48,.72)),url("then/2.jpg")';
      t.style.backgroundSize = "cover,cover";
      t.style.backgroundPosition = "center,center";
      t.style.backgroundRepeat = "no-repeat";
      t.style.color = "#f7eed8";
      if (ic) ic.style.display = "none";
      if (lb) { lb.style.color = "#f7eed8"; lb.style.textShadow = "0 1px 6px rgba(0,0,0,.55)"; }
      t.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openMuseum(); }, true);
      ref.insertAdjacentElement("afterend", t);
    } catch (e) {}
    return true;
  }
  function boot() { tile(); setTimeout(tile, 1500); setInterval(function () { try { tile(); } catch (e) {} }, 4000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

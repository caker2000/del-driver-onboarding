/* POD Visual Guide renderer. Content: pod-content.js. */
(function () {
  var I = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    inbox: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-2 1 2 2 0 0 1-2-2V7"/>',
    bell: '<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    tree: '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>',
    caravan: '<path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"/><path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2"/><path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9"/><circle cx="8" cy="19" r="2"/>',
    boxes: '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85M7 16.5l5-3M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3M17 16.5l4.74-2.85M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    chev: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    zoom: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10M12 7v10M17 7v10"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
  };
  function ic(n, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || "") + "</svg>"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var D, T, L;
  function pg(p) { return T.pg.replace("%s", p); }
  function cardTitle(k) { var loc = (T.cardNames || {})[k]; return loc && loc !== D.names[k] ? loc + " (" + D.names[k] + ")" : D.names[k]; }
  function cardSub(k) { var loc = (T.cardNames || {})[k], sub = T.sc[k].sub; return loc && sub === loc ? "" : '<span class="pcard-sub">' + esc(sub) + "</span>"; }
  function tag(p) { return ""; } /* V8: book page numbers hidden; drivers do not have the guide */
  function meta(name) { return (window.DEL_POD_IMG || {})[name] || [600, 688, 0]; }
  function cap(name) { return name.indexOf("x-") === 0 ? T.x[name] : T.cap[name]; }
  function zimg(name, mark, cls) {
    var m = meta(name), alt = cap(name) || "";
    var full = alt.replace(/[。.]$/, "");
    var badge = mark === "ok" ? '<span class="pm pm-ok" aria-hidden="true">' + ic("check") + "</span>" : mark === "bad" ? '<span class="pm pm-bad" aria-hidden="true">' + ic("x") + "</span>" : "";
    return '<button type="button" class="zoom pz' + (cls ? " " + cls : "") + (mark ? " z-" + mark : "") + '" data-src="assets/podguide/' + name + '.webp?v=20261206v7" data-alt="' + esc(full) + '" aria-label="' + esc(T.zoom + ": " + alt) + '">' +
      '<img loading="lazy" decoding="async" src="assets/podguide/' + name + '.webp?v=20261206v7" width="' + m[0] + '" height="' + m[1] + '" alt="' + esc(alt) + '">' + badge + '<span class="zoom-badge">' + ic("zoom") + "</span></button>";
  }
  function route() { var h = (location.hash || "").replace(/^#/, ""); return h; }
  function backBtn() { return '<a class="act act-solid pg-back" href="pod.html">' + ic("left") + "<span>" + esc(T.back) + "</span></a>"; }
  function topBack() { return ""; }
  function maskNote() { return '<div class="pmask" role="note">' + ic("info") + "<div>" + (T.maskTitle ? "<b>" + esc(T.maskTitle) + "</b>" : "") + "<p>" + esc(T.mask) + "</p></div></div>"; }
  function returnsLink(ex) {
    var r = ex.returns || {};
    if (!r.title) return "";
    return '<a class="act act-plain" href="returns.html">' + ic("undo") + "<span>" + esc(r.title) + (r.sub ? '<small>' + esc(r.sub) + "</small>" : "") + '</span><span class="act-arrow">→</span></a>';
  }
  function source() { return '<p class="psrc">' + esc(T.srcName) + "</p>"; }

  function main(ex) {
    var req = '<section class="preq"><div class="preq-h">' + ic("camera") + "<div><h2>" + esc(T.reqTitle) + "</h2><p>" + esc(T.reqSub) + '</p></div></div><div class="preq-row">' +
      D.req.map(function (r, i) {
        return '<figure class="preq-i"><div class="preq-img">' + zimg(r[0], "") + '<span class="pnum">' + (i + 1) + '</span></div><figcaption><b>' + esc(T.reqItems[i][0]) + "</b><span>" + esc(T.reqItems[i][1]) + "</span></figcaption></figure>";
      }).join("") + '</div><a class="preq-cta" href="#photos"><span>' + esc(T.reqCta) + "</span>" + ic("chev") + "</a></section>";
    var grid = '<h2 class="ph2">' + esc(T.whereTitle) + '</h2><p class="psub">' + esc(T.whereSub) + '</p><div class="pgrid">' +
      D.order.map(function (k) {
        var href = k === "pudo" ? D.pudoHref : "#" + k;
        return '<a class="pcard" href="' + esc(href) + '" data-sc="' + k + '">' + ic(D.icons[k], "pcard-ic") + '<b>' + esc(cardTitle(k)) + '</b>' + cardSub(k) + ic("chev", "pcard-go") + "</a>";
      }).join("") + "</div>";
    var mist = '<a class="pmist" href="#never">' + ic("shield") + '<span class="grow"><b>' + esc(T.mistakesTitle) + "</b><span>" + esc(T.mistakesSub) + "</span></span>" + ic("chev") + "</a>";
    return '<h1 class="v4-title">' + esc(T.title) + '</h1><p class="v4-lede">' + esc(T.lede) + "</p>" + req + grid + mist +
      '<div class="pcheck">' + ic("check") + "<span>" + esc(T.check) + " " + tag(D.checkP) + "</span></div>" + maskNote() + returnsLink(ex) + source();
  }

  function compare(idx) {
    var n = D.never[idx], t = T.never[idx];
    return '<div class="pcmp"><h3>' + ic("xc", "pcmp-x") + "<span>" + esc(t[0]) + "</span>" + tag(n.p) + '</h3><div class="pcmp-g">' +
      n.x.map(function (x) { return '<figure class="pfig bad">' + zimg(x, "bad") + '<figcaption>' + esc(T.x[x]) + "</figcaption></figure>"; }).join("") +
      '<figure class="pfig ok">' + zimg(n.ok, "ok") + "<figcaption>" + esc(t[1]) + "</figcaption></figure></div></div>";
  }

  function scenario(k, ex) {
    var s = D.scen[k], t = T.sc[k];
    var rows = s.req.map(function (r, i) {
      return '<div class="prow"><span class="pnum2">' + (i + 1) + '</span><div class="grow"><b>' + esc(t.req[i][0]) + "</b><span>" + esc(t.req[i][1]) + "</span>" + tag(r[1]) + '</div><div class="prow-img">' + zimg(r[0], "ok") + "</div></div>";
    }).join("");
    var place = '<div class="pplace">' + ic("pin") + "<div><b>" + esc(T.place) + "</b><p>" + esc(t.place) + " " + tag(s.placeP) + "</p></div></div>";
    var biz = "";
    if (s.biz) {
      var pu = ((window.DEL_PUDO || {})[L] || {}).must || [];
      biz = '<div class="pbiz"><div class="pbiz-c"><h3>' + ic("store") + "<span>" + esc(T.biz.normal) + "</span></h3><ul>" + T.biz.normalLines.map(function (x) { return "<li>" + ic("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>" + tag("19") + "</div>" +
        '<div class="pbiz-c pudo"><h3>' + ic("qr") + "<span>" + esc(T.biz.pudo) + "</span></h3><p>" + esc(T.biz.pudoLead) + "</p><ol>" + pu.map(function (m) { return "<li><b>" + esc(m[2]) + "</b> " + esc(m[3]) + "</li>"; }).join("") + '</ol><a class="act act-solid" href="' + esc(D.pudoHref) + '">' + ic("qr") + "<span>" + esc(T.pudoGo) + '</span><span class="act-arrow">→</span></a></div></div>';
    }
    var notes = '<div class="pimp"><h3>' + esc(T.important) + "</h3><ul>" + t.notes.map(function (n, i) { return "<li><span>" + esc(n) + " " + tag(s.notesP[i]) + "</span></li>"; }).join("") + "</ul></div>";
    var more = s.more.length ? '<h2 class="ph2">' + esc(T.moreEx) + '</h2><div class="pmore">' + s.more.map(function (m) { return '<figure class="pfig ok">' + zimg(m, "ok") + "<figcaption>" + esc(T.cap[m]) + "</figcaption></figure>"; }).join("") + "</div>" : "";
    var cmp = '<h2 class="ph2">' + esc(T.compare) + "</h2>" + s.never.map(compare).join("");
    return topBack() + '<div class="psc-h">' + ic(D.icons[k], "psc-ic") + '<h1 class="v4-title">' + esc(t.title) + "</h1></div>" +
      '<h2 class="ph2">' + esc(T.evidence) + '</h2><p class="psub">' + esc(T.tapZoom) + "</p>" + rows + place + biz + notes + more + cmp + maskNote() + returnsLink(ex) + backBtn() + source();
  }

  function never() {
    return topBack() + '<h1 class="v4-title">' + esc(T.neverTitle) + '</h1><p class="v4-lede">' + esc(T.neverSub) + '</p><ul class="pnever">' +
      T.never.map(function (n, i) { return '<li><a href="#nv-' + i + '">' + ic("xc") + '<span class="grow">' + esc(n[0]) + "</span>" + ic("chev", "nv-go") + "</a></li>"; }).join("") + "</ul>" +
      '<h2 class="ph2">' + esc(T.compare) + '</h2><p class="psub">' + esc(T.tapZoom) + "</p>" +
      D.never.map(function (n, i) { return '<div id="nv-' + i + '" class="nv-anchor">' + compare(i) + "</div>"; }).join("") +
      '<div class="pcheck">' + ic("check") + "<span>" + esc(T.check) + " " + tag(D.checkP) + "</span></div>" + backBtn() + source();
  }

  function photos() {
    var secs = D.guide.map(function (g, i) {
      var t = T.guide[i];
      return '<section class="pguide"><h2 class="ph2"><span class="pnum2">' + (i + 1) + "</span>" + esc(t.h) + '</h2><div class="pmore">' +
        g.imgs.map(function (m) { return '<figure class="pfig ok">' + zimg(m, "ok") + "<figcaption>" + esc(T.cap[m]) + "</figcaption></figure>"; }).join("") +
        "</div><ul class=\"plines\">" + t.lines.map(function (l, j) { return "<li>" + ic("check") + "<span>" + esc(l) + " " + tag(g.p[j]) + "</span></li>"; }).join("") + "</ul>" +
        (i === 0 ? maskNote() : "") + "</section>";
    }).join("");
    var opt = '<div class="popt">' + ic("pin") + "<div><b>" + esc(T.opt[0]) + "</b><p>" + esc(T.opt[1]) + " " + tag(D.guideOptP) + "</p></div></div>";
    return topBack() + '<h1 class="v4-title">' + esc(T.guideTitle) + '</h1><p class="v4-lede">' + esc(T.reqSub) + '</p><p class="psub">' + esc(T.tapZoom) + "</p>" + secs + opt +
      '<h2 class="ph2">' + esc(T.failTitle) + "</h2>" + D.guideNever.map(compare).join("") +
      backBtn() + source();
  }

  function lightbox() {
    return '<div class="lb" id="pod-lb" hidden role="dialog" aria-modal="true" aria-label="' + esc(T.zoom) + '"><div class="lb-top"><span class="lb-count" id="pod-lb-count"></span><button type="button" class="lb-btn" id="pod-lb-close" aria-label="' + esc(T.close) + '">' + ic("x") + "<span>" + esc(T.close) + "</span></button></div>" +
      '<div class="lb-stage"><img id="pod-lb-img" alt=""></div><p class="lb-cap" id="pod-lb-cap"></p>' +
      '<div class="lb-nav"><button type="button" class="lb-btn" id="pod-lb-prev">' + ic("left") + "<span>" + esc(T.prev) + '</span></button><button type="button" class="lb-btn" id="pod-lb-next"><span>' + esc(T.next) + "</span>" + ic("chev") + "</button></div></div>";
  }

  function render(lang, ex) {
    D = window.DEL_POD; L = lang; T = D[lang] || D.en; ex = ex || {};
    var r = route(), body;
    if (r === "photos") body = photos();
    else if (r === "never" || /^nv-\d+$/.test(r)) body = never();
    else if (D.scen[r]) body = scenario(r, ex);
    else body = main(ex);
    return '<div class="pod-v" data-view="' + esc(D.scen[r] ? r : (r === "photos" ? "photos" : (r === "never" || /^nv-/.test(r)) ? "never" : "main")) + '">' + body + "</div>" + lightbox();
  }
  function title() {
    var r = route();
    if (D.scen[r]) return T.sc[r].title;
    if (r === "photos") return T.guideTitle;
    if (r === "never" || /^nv-/.test(r)) return T.neverTitle;
    return T.title;
  }

  function bind(root) {
    var lb = document.getElementById("pod-lb"), im = document.getElementById("pod-lb-img"), capEl = document.getElementById("pod-lb-cap"), cnt = document.getElementById("pod-lb-count");
    var prev = document.getElementById("pod-lb-prev"), next = document.getElementById("pod-lb-next"), close = document.getElementById("pod-lb-close");
    var list = Array.prototype.slice.call(root.querySelectorAll(".pod-v .zoom")), cur = 0, opener = null;
    function show(i) {
      var n = list.length; if (!n) return;
      cur = (i + n) % n; var b = list[cur];
      im.src = b.getAttribute("data-src"); im.alt = b.getAttribute("data-alt");
      capEl.textContent = b.getAttribute("data-alt"); cnt.textContent = (cur + 1) + " / " + n;
      prev.hidden = next.hidden = n < 2;
    }
    function open(b) { opener = b; lb.hidden = false; document.body.classList.add("lb-open"); show(list.indexOf(b)); close.focus(); }
    function shut() { lb.hidden = true; document.body.classList.remove("lb-open"); im.removeAttribute("src"); if (opener) try { opener.focus({ preventScroll: true }); } catch (e) {} }
    list.forEach(function (b) { b.addEventListener("click", function () { open(b); }); });
    close.addEventListener("click", shut);
    prev.addEventListener("click", function () { show(cur - 1); });
    next.addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) shut(); });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50 && list.length > 1) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    if (!window.__podKeys) {
      window.__podKeys = true;
      document.addEventListener("keydown", function (e) {
        var box = document.getElementById("pod-lb"); if (!box || box.hidden) return;
        if (e.key === "Escape") document.getElementById("pod-lb-close").click();
        if (e.key === "ArrowLeft") document.getElementById("pod-lb-prev").click();
        if (e.key === "ArrowRight") document.getElementById("pod-lb-next").click();
      });
    }
  }
  function isSub() { D = window.DEL_POD; var r = route(); return !!(D && (D.scen[r] || r === "photos" || r === "never" || /^nv-\d+$/.test(r))); }
  function backLabel(lang) { var t = (window.DEL_POD || {})[lang] || (window.DEL_POD || {}).en || {}; return t.back || "Back"; }
  function iconLeft() { return ic("left"); }
  window.DEL_PODG = { isSub: isSub, backLabel: backLabel, iconLeft: iconLeft, render: render, bind: bind, title: function () { return title(); }, isSubRoute: function (h) { return /^nv-\d+$/.test(h); } };
})();

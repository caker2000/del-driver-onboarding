/* Package Pickup page. Rules are read from assets/content.js
   (window.DEL_CONTENT[lang].pages.pickup) so the wording stays exactly as on
   the live page; layout text comes from pickup-content.js. */
(function () {
  function make(h) {
    var esc = h.esc, rich = h.rich, icon = h.icon, lang = h.lang;
    function T() { var d = window.DEL_PICKUP || {}; return d[lang()] || d.en; }
    function blocks() { return (((h.C().pages || {}).pickup || {}).blocks) || []; }
    function find(pred) { return blocks().filter(pred)[0]; }
    function R() {
      return {
        eight: find(function (b) { return b.type === "banner" && /8:00|8：00/.test(b.text || "") && b.tone === "important" && b.title; }),
        hours: find(function (b) { return b.type === "hours"; }),
        defs: find(function (b) { return b.type === "banner" && b.tone === "info"; }),
        sheet: find(function (b) { return b.type === "banner" && b.tone === "important" && !b.title && !/\$65/.test(b.text || ""); }),
        fine65: find(function (b) { return b.type === "banner" && /\$65/.test(b.text || ""); }),
        elig: find(function (b) { return b.type === "banner" && b.tone === "fine"; }),
        safety: find(function (b) { return b.type === "list" && b.tone === "safety"; }),
        step: function (id) { return find(function (b) { return b.type === "step" && b.id === id; }); }
      };
    }
    var I = {
      pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
      nav: '<path d="M3 11 22 2l-9 19-2-8-8-2z"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m4.5 4.5 15 15"/>',
      down: '<path d="m6 9 6 6 6-6"/>',
      img: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
      help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
      tick: '<path d="M20 6 9 17l-5-5"/>',
      check: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
      zoom: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      left: '<path d="m15 18-6-6 6-6"/>',
      chev: '<path d="m9 18 6-6-6-6"/>'
    };
    function ic(name, cls) {
      return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || "") + "</svg>";
    }
    function pending(text) {
      return '<div class="pk-pending"><span class="pk-pend-tag">' + esc(T().pending) + "</span>" + (text ? "<span>" + rich(text) + "</span>" : "") + "</div>";
    }
    function slot(text) {
      return '<div class="pk-slot">' + ic("img") + "<span>" + esc(text) + "</span></div>";
    }
    function photoFig(stepKey) {
      var t = T();
      var step = t[stepKey] || {};
      if (!step.photo) return slot(t.photoSlot);
      var src = ((window.DEL_PICKUP || {}).imgBase || "") + step.photo;
      var alt = step.photoAlt || step.caption || "";
      var cap = step.caption || "";
      var w = step.photoW || 1200, h = step.photoH || 900;
      return '<figure class="pk-photo"><button type="button" class="zoom" data-zoom-group="pickup" data-src="' + esc(src) + '" data-alt="' + esc(alt) + '" aria-label="' + esc((t.zoom || "Zoom") + ": " + alt) + '">' +
        '<img loading="lazy" decoding="async" src="' + esc(src) + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '">' +
        '<span class="zoom-badge">' + ic("zoom") + "</span></button>" +
        (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
    }
    function shotFig(key) {
      var t = T();
      var step = (t.shots || {})[key];
      if (!step || !step.photo) return slot(t.shotSlot);
      var src = ((window.DEL_PICKUP || {}).shotBase || "") + step.photo;
      var alt = step.photoAlt || step.caption || "";
      var cap = step.caption || "";
      return '<figure class="pk-photo is-shot"><button type="button" class="zoom" data-zoom-group="pickup" data-src="' + esc(src) + '" data-alt="' + esc(alt) + '" aria-label="' + esc((t.zoom || "Zoom") + ": " + alt) + '">' +
        '<img loading="lazy" decoding="async" src="' + esc(src) + '" width="' + (step.photoW || 1000) + '" height="' + (step.photoH || 600) + '" alt="' + esc(alt) + '">' +
        '<span class="zoom-badge">' + ic("zoom") + "</span></button>" +
        (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
    }
    function lightboxHtml() {
      var t = T();
      return '<div class="lb" id="pk-lb" hidden role="dialog" aria-modal="true" aria-label="' + esc(t.zoom || "Zoom") + '"><div class="lb-top"><span class="lb-count" id="pk-lb-count"></span><button type="button" class="lb-btn" id="pk-lb-close" aria-label="' + esc(t.close || "Close") + '">' + ic("x") + "<span>" + esc(t.close || "Close") + "</span></button></div>" +
        '<div class="lb-stage"><img id="pk-lb-img" alt=""></div><p class="lb-cap" id="pk-lb-cap"></p>' +
        '<div class="lb-nav"><button type="button" class="lb-btn" id="pk-lb-prev">' + ic("left") + "<span>" + esc(t.prev || "Previous") + "</span></button>" +
        '<button type="button" class="lb-btn" id="pk-lb-next"><span>' + esc(t.next || "Next") + "</span>" + ic("chev") + "</button></div></div>";
    }
    function site(block, opts) {
      if (!block) return "";
      var text = block.text || "";
      var danger = /\$65/.test(text) || block.tone === "fine";
      return '<div class="pk-rule' + (danger ? " is-danger" : "") + '">' + (block.title ? "<strong>" + esc(block.title) + "</strong><br>" : "") + rich(text) + "</div>";
    }
    function stepLink(n) {
      return '<a class="btn2 pk-go" href="#step-' + n + '" data-goto="step-' + n + '">' + esc(T().goStep.replace("{n}", n)) + " →</a>";
    }
    function diag(inner, cls) {
      return '<figure class="pk-diag ' + (cls || "") + '"><span class="pk-diag-tag">' + esc(T().diagram) + "</span>" + inner + "</figure>";
    }
    function loadingDiagram() {
      var t = T();
      return diag('<div class="pk-ls"><div class="pk-ls-top"><span class="pk-ls-route">1204-FAY008-batch15221:B</span><span class="pk-ls-title">Loading Scan</span><span class="pk-ls-start">Start Route</span></div>' +
        '<div class="pk-ls-tabs"><span>Not scanned (8/155)</span><span class="is-hit">Scanned (<b>147</b>/155)</span></div>' +
        '<div class="pk-ls-call">↑ ' + esc(t.s5.callout) + "</div></div>", "is-ls");
    }
    function alertDiagram() {
      return diag('<div class="pk-alert"><b>Alert</b><p>you need to contact the local dispatcher to get the approve_code before starting route</p><div class="pk-alert-in">approve_code</div><div class="pk-alert-btns"><span>Go back</span><span class="is-hit">Submit</span></div></div>', "is-alert");
    }
    function sheetDiagram() {
      var t = T();
      var cols = ["route", "SUB", "NAME", "VOLUME", "SCAN-VOLUME", "Miss packages#", "SIGN"];
      var row = [["15", 0], ["C", 0], [t.s6.sample, 1], ["", 0], ["147", 1], ["29/64", 1], ["<i>A.S.</i>", 1]];
      return diag('<div class="pk-sheet-h">SpeedX Driver Route Assignment Summary – batch#</div><div class="pk-sheet-scroll"><table class="pk-sheet"><thead><tr>' +
        cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody><tr>" +
        row.map(function (c) { return '<td class="' + (c[1] ? "is-fill" : "") + '">' + (c[0].indexOf("<i>") === 0 ? c[0] : esc(c[0])) + "</td>"; }).join("") +
        '</tr></tbody></table></div><p class="pk-legend"><span class="pk-swatch"></span>' + esc(t.s6.fill) + "</p>", "is-sheet");
    }
    function countExample() {
      var t = T().s5;
      return '<div class="pk-ex"><h4>' + esc(t.exH) + '</h4><div class="pk-ex-row"><div><span>' + esc(t.exTodo) + '</span><b>147</b></div><div class="pk-op">−</div><div><span>' + esc(t.exCount) + '</span><b>145</b></div><div class="pk-op">=</div><div class="is-miss"><span>' + esc(t.exMiss) + "</span><b>2</b></div></div><p>" + rich(t.exDo) + "</p></div>";
    }
    function mcard() {
      var cards = ((h.C().home || {}).cards) || [];
      for (var i = 0; i < cards.length; i++) if (cards[i].href === "missing.html") return cards[i];
      return {};
    }
    function missingRules() {
      var mb = (((h.C().pages || {}).missing || {}).blocks) || [];
      return mb.filter(function (b) { return b.type === "step" && (b.id === "missing-wrong" || b.id === "missing-damaged"); }).map(function (b) { return site(b); }).join("");
    }
    function scheduleLinks() {
      var lb = find(function (b) { return b.type === "links"; });
      return ((lb || {}).items || []).map(function (it) {
        return '<a href="' + esc(it.href) + '">' + icon("calendar") + '<div class="grow"><b>' + esc(h.displayTitle(it.href, it.title || "")) + "</b>" + (it.sub ? "<span>" + esc(it.sub) + "</span>" : "") + "</div>" + icon("chev") + "</a>";
      }).join("");
    }
    function ol(items) {
      return '<ol class="pk-ol">' + items.map(function (x, i) { return '<li><span class="pk-n">' + (i + 1) + "</span><span>" + rich(x) + "</span></li>"; }).join("") + "</ol>";
    }
    function stepBodies() {
      var t = T(), r = R();
      var ready = r.step("pickup-ready");
      return [
        '<p class="pk-key">' + esc(t.s1.dont) + "</p><p>" + rich(t.s1.screen) + "</p><p>" + esc(t.s1.fixed) + "</p>" + site(r.elig) +
          site(ready) +
          '<a class="btn2" href="policies.html#route">' + esc(t.s1.why) + " →</a>" + shotFig("s1"),
        '<p class="pk-key">' + rich(t.s2.how) + "</p>" + site(r.step("pickup-crowd")) + photoFig("s2"),
        "<p>" + rich(t.s3.screen) + "</p>" + site(r.step("pickup-optimize")) + site(r.step("pickup-scan-own")) + "<p>" + esc(t.s3.ask) + "</p>" + shotFig("s3"),
        site(r.step("pickup-count")) + h.diagramHtml() + "<p>" + esc(t.s4.then) + "</p>" + photoFig("s4"),
        "<p>" + rich(t.s5.read) + "</p>" + shotFig("s5") + '<p class="pk-key">' + rich(t.s5.rule) + "</p>" + countExample() + site(r.defs) + site(r.sheet) +
          "<p>" + rich(t.s5.toSheet) + "</p>" + stepLink(6),
        "<h4>" + esc(t.s6.sheetH) + "</h4><p>" + rich(t.s6.sheetName) + "</p>" + ol(t.s6.rows) + sheetDiagram() + slot(t.sheetSlot) +
          "<h4>" + esc(t.s6.codeH) + "</h4>" + ol(t.s6.code) + '<p class="pk-key">' + esc(t.s6.must) + "</p>" + shotFig("s6") + site(r.fine65)
      ];
    }
    function acc(id, numHtml, title, short, body) {
      return '<div class="acc pk-acc" id="' + id + '"><button type="button" class="acc-btn pk-acc-btn" id="' + id + '-btn" aria-expanded="false" aria-controls="' + id + '-panel">' + numHtml +
        '<span class="grow"><b>' + esc(title) + "</b>" + (short ? "<span>" + esc(short) + "</span>" : "") + '</span><span class="acc-ic" aria-hidden="true">' + ic("down") + "</span></button>" +
        '<div class="acc-panel pk-panel" id="' + id + '-panel" role="region" aria-labelledby="' + id + '-btn" hidden>' + body + "</div></div>";
    }
    function render() {
      var t = T(), r = R(), d = window.DEL_PICKUP || {};
      var hrs = (r.hours || {}).items || [];
      var html = '<h1 class="v4-title">' + esc(t.title) + '</h1><p class="v4-lede">' + esc(t.lede) + "</p>" + h.notices("pickup");
      html += '<section class="pk-info"><div class="pk-info-main"><div class="pk-row pk-am">' + icon("sun") + '<div><span class="pk-lbl">' + esc(t.morning) + '</span><b class="pk-big">' + esc((hrs[0] || {}).time || "") + "</b></div></div>" +
        '<div class="pk-row">' + icon("moon") + "<div><span>" + esc(t.evening) + (lang() === "zh" ? "：" : ": ") + "<b>" + esc((hrs[1] || {}).time || "") + "</b></span></div></div>" +
        '<div class="pk-row">' + ic("pin") + "<div><span>" + esc(t.warehouse) + " <b>" + esc(d.address) + "</b></span></div></div></div>" +
        '<a class="pk-navbtn" href="' + esc(d.mapUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t.directions + ": " + t.warehouse + " " + d.address) + '">' + ic("nav") + "<span>" + esc(t.directions) + "</span></a></section>";
      var sf = (r.safety || {}).items || [];
      html += '<section class="pk-kids" role="note"><div class="pk-kids-h">' + ic("shield") + "<b>" + esc(sf[0] || "") + "</b></div>" +
        (sf.length > 1 ? '<p class="pk-kids-k">' + esc(t.safetyMore) + '</p><ul>' + sf.slice(1).map(function (x) { return "<li>" + h.markX() + "<span>" + rich(x) + "</span></li>"; }).join("") + "</ul>" : "") + "</section>";
      var bodies = stepBodies();
      html += '<h2 class="pk-h2">' + esc(t.stepsTitle) + '</h2><p class="hint">' + esc(t.stepsHint) + '</p><div class="accs">' + t.steps.map(function (s, i) {
        return acc("step-" + (i + 1), '<span class="num sq pk-num">' + (i + 1) + "</span>", s.title, s.short, bodies[i]);
      }).join("") + "</div>";
      html += '<a class="act act-plain pk-missbtn" href="#problem-missing" data-goto="problem-missing">' + icon("alert") + "<span>" + esc(t.missingBtn) + '</span><span class="act-arrow">→</span></a>';
      html += '<section class="pk-leave" id="before-you-leave"><h2>' + ic("check") + esc(t.leaveTitle) + '</h2><ul>' + t.leave.map(function (x) {
        return '<li><button type="button" class="pk-chk" role="checkbox" aria-checked="false"><span class="pk-box" aria-hidden="true">' + ic("tick") + '</span><span class="grow"><b>' + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></span></button></li>";
      }).join("") + "</ul></section>";
      var p = t.probs;
      var probs = [
        ["late", site(r.eight)],
        ["noroute", "<p>" + esc(t.noroute) + "</p>"],
        ["notfound", "<p>" + rich(t.notfound) + "</p><p>" + rich(t.notfoundStep) + "</p>" + stepLink(6)],
        ["missing", site(r.sheet) + "<p>" + rich(t.s5.toSheet) + "</p>" + stepLink(6)],
        ["wrong", site(r.step("pickup-scan-own")) + missingRules() + '<a class="btn2" href="missing.html">' + esc(mcard().title || t.missingLink[0]) + " →</a>"],
        ["crowded", site(r.step("pickup-crowd"))],
        ["exitcode", "<p>" + rich(t.exitcode) + "</p>" + site(r.fine65) + stepLink(6)]
      ];
      html += '<div class="flow-nav-slot"></div>';
      html += '<section class="pk-prob" id="problems"><h2 class="pk-h2">' + ic("help") + esc(t.probTitle) + '</h2><p class="hint">' + esc(t.probHint) + '</p><div class="accs">' + probs.map(function (row) {
        return acc("problem-" + row[0], '<span class="pk-qi" aria-hidden="true">!</span>', p[row[0]], "", row[1] + h.contact());
      }).join("") + "</div></section>";
      html += '<h2 class="sec-h">' + esc(t.morePages) + '</h2><div class="list">' +
        '<a href="policies.html#route">' + icon("file") + '<div class="grow"><b>' + esc(t.policiesLink[0]) + "</b><span>" + esc(t.policiesLink[1]) + "</span></div>" + icon("chev") + "</a>" +
        scheduleLinks() +
        '<a href="missing.html">' + icon("file") + '<div class="grow"><b>' + esc(mcard().title || t.missingLink[0]) + "</b><span>" + esc(mcard().sub || t.missingLink[1]) + "</span></div>" + icon("chev") + "</a></div>";
      return html + lightboxHtml();
    }
    function openId(root, id, scroll) {
      var box = document.getElementById(id);
      if (!box) return false;
      var btn = box.querySelector(".acc-btn"), panel = btn && document.getElementById(btn.getAttribute("aria-controls"));
      if (btn && panel) { btn.setAttribute("aria-expanded", "true"); panel.hidden = false; }
      if (scroll) {
        var target = btn || box;
        var top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo(0, top);
        try { (btn || box).focus({ preventScroll: true }); } catch (e) {}
      }
      return true;
    }
    function fromHash(root) {
      var id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
      if (id) openId(root, id, true);
    }
    function bind(root) {
      root.querySelectorAll(".pk-acc-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          var open = b.getAttribute("aria-expanded") === "true";
          b.setAttribute("aria-expanded", String(!open));
          var panel = document.getElementById(b.getAttribute("aria-controls"));
          if (panel) panel.hidden = open;
          var id = b.id.replace(/-btn$/, "");
          var u = new URL(location.href);
          u.hash = open ? "" : id;
          history.replaceState(null, "", u.href.replace(/#$/, ""));
        });
      });
      root.querySelectorAll("[data-goto]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          var id = a.getAttribute("data-goto");
          var u = new URL(location.href); u.hash = id; history.replaceState(null, "", u.href);
          openId(root, id, true);
        });
      });
      root.querySelectorAll(".pk-chk").forEach(function (b) {
        b.addEventListener("click", function () { b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true")); });
      });
      fromHash(root);
      bindZoom(root);
      if (!window.__pkHash) {
        window.__pkHash = true;
        window.addEventListener("hashchange", function () { fromHash(document.getElementById("app")); });
      }
    }
    function bindZoom(root) {
      var lb = document.getElementById("pk-lb"), lbImg = document.getElementById("pk-lb-img"), lbCap = document.getElementById("pk-lb-cap"), lbCount = document.getElementById("pk-lb-count");
      if (!lb || !lbImg) return;
      var cur = { list: [], i: 0, opener: null };
      function show(i) {
        var n = cur.list.length; if (!n) return;
        cur.i = (i + n) % n;
        var b = cur.list[cur.i];
        lbImg.src = b.getAttribute("data-src"); lbImg.alt = b.getAttribute("data-alt") || "";
        lbCap.textContent = b.getAttribute("data-alt") || "";
        lbCount.textContent = (cur.i + 1) + " / " + n;
        var multi = n > 1;
        document.getElementById("pk-lb-prev").hidden = !multi;
        document.getElementById("pk-lb-next").hidden = !multi;
      }
      function openLb(btn) {
        cur.list = Array.prototype.slice.call(root.querySelectorAll('.zoom[data-zoom-group="pickup"]'));
        cur.opener = btn;
        lb.hidden = false; document.body.classList.add("lb-open");
        var idx = cur.list.indexOf(btn);
        show(idx < 0 ? 0 : idx);
        document.getElementById("pk-lb-close").focus();
      }
      function closeLb() {
        lb.hidden = true; document.body.classList.remove("lb-open"); lbImg.removeAttribute("src");
        if (cur.opener) try { cur.opener.focus({ preventScroll: true }); } catch (e) {}
      }
      root.querySelectorAll(".pk-photo .zoom").forEach(function (b) { b.addEventListener("click", function () { openLb(b); }); });
      document.getElementById("pk-lb-close").addEventListener("click", closeLb);
      document.getElementById("pk-lb-prev").addEventListener("click", function () { show(cur.i - 1); });
      document.getElementById("pk-lb-next").addEventListener("click", function () { show(cur.i + 1); });
      lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
      var sx = null;
      lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function (e) {
        if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
        if (Math.abs(dx) > 50 && cur.list.length > 1) show(cur.i + (dx < 0 ? 1 : -1));
      }, { passive: true });
      if (!window.__pkLbKeys) {
        window.__pkLbKeys = true;
        document.addEventListener("keydown", function (e) {
          var box = document.getElementById("pk-lb");
          if (!box || box.hidden) return;
          if (e.key === "Escape") document.getElementById("pk-lb-close").click();
          if (e.key === "ArrowLeft") document.getElementById("pk-lb-prev").click();
          if (e.key === "ArrowRight") document.getElementById("pk-lb-next").click();
        });
      }
    }
    return { render: render, bind: bind };
  }
  window.DEL_PICKUP_PAGE = make;
})();

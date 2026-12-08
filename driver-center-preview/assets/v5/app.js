(function () {
  var LANGS = ["en", "es", "zh"];
  var KEY = "del-driver-lang";
  var WA = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path fill="#fff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var WA_GLYPH = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#fff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var WA_ARROW = '<svg class="wa-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  function waSupportLink(cls, wa) {
    var t = {
      en: ["Contact Driver Support", "Chat with us on WhatsApp"],
      es: ["Contactar soporte para conductores", "Chatea con nosotros por WhatsApp"],
      zh: ["联系司机客服", "在 WhatsApp 上和我们聊天"]
    }[lang()];
    return '<a class="' + cls + ' wa-support" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="wa-txt"><span class="wa-head"><span class="wa-ic">' + WA_GLYPH + '</span><b>' + esc(t[0]) + '</b>' + WA_ARROW + '</span>' +
      '<small>' + esc(t[1]) + '</small></span></a>';
  }
  var PATHS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    headset: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 0 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chev: '<path d="m9 18 6-6-6-6"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    play: '<path d="M7 4l13 8-13 8V4z" fill="currentColor"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>'
  };
  var GRID = {
    "pickup.html": "package",
    "pod.html": "camera",
    "returns.html": "undo",
    "finish.html": "check"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || PATHS.file) + "</svg>";
  }
  function markX() {
    return '<span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">' + PATHS.x + "</svg></span>";
  }
  function lang() {
    var q = /(?:^|[?&])lang=(en|es|zh)/.exec(location.search);
    if (q) { try { localStorage.setItem(KEY, q[1]); } catch (e) {} return q[1]; }
    try { var s = localStorage.getItem(KEY); if (LANGS.indexOf(s) >= 0) return s; } catch (e2) {}
    return "en";
  }
  function C() { return (window.DEL_CONTENT || {})[lang()] || window.DEL_CONTENT.en; }
  function cfg() { return window.DEL_CONFIG || {}; }
  function pageId() { return document.body.getAttribute("data-page") || "home"; }
  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  }
  function assetSrc(path) {
    var p = String(path || "").replace(/^\//, "");
    if (!p) return "";
    if (/^https?:/i.test(p)) return p;
    return p;
  }
  function photoPath(id) {
    var steps = (cfg().steps || {});
    return String((steps[id] || {}).photo || "").trim();
  }
  function weeklyName() {
    return { en: "Weekly Schedule", es: "Horario semanal", zh: "每周排班" }[lang()];
  }
  function displayTitle(href, title) {
    var file = String(href || "").split("#")[0].split("?")[0];
    if (file === "schedule.html") return weeklyName();
    var map = { en: { "Schedule Your Pickup": "Weekly Schedule" }, es: { "Programe su recolección": "Horario semanal" }, zh: { "预约取货": "每周排班" } };
    return (map[lang()] || {})[title] || title;
  }
  function cardBy(href) {
    var cards = ((C().home || {}).cards) || [];
    for (var i = 0; i < cards.length; i++) if (cards[i].href === href) return cards[i];
    return null;
  }
  function applyLabel() {
    return { en: "Fill the onboarding application", es: "Llenar la solicitud de ingreso", zh: "填写入职申请表" }[lang()];
  }
  function centerName() {
    return { en: "FAY Driver Center", es: "Centro de conductores FAY", zh: "FAY 司机中心" }[lang()];
  }
  function navLabel(id) {
    if (id === "home") return C().back || "Home";
    if (id === "schedule") return weeklyName();
    if (id === "payment") return { en: "Payment", es: "Pago", zh: "工资" }[lang()];
    return C().navSupport || "Support";
  }
  function setLang(code) {
    try { localStorage.setItem(KEY, code); } catch (e) {}
    var u = new URL(location.href);
    u.searchParams.set("lang", code);
    history.replaceState(null, "", u);
    /* V8: keep opened steps / folds open and stay at the same scroll position when the language changes */
    var openIds = [].slice.call(document.querySelectorAll(".acc-btn[aria-expanded=\"true\"]")).map(function (b) { return b.id; }).filter(Boolean);
    var openFolds = [].slice.call(document.querySelectorAll("details.fold[open]")).map(function (d) { return d.id; }).filter(Boolean);
    var keepY = window.pageYOffset;
    draw();
    openIds.forEach(function (id) {
      var b = document.getElementById(id);
      var panel = b && document.getElementById(b.getAttribute("aria-controls"));
      if (b && panel) { b.setAttribute("aria-expanded", "true"); panel.hidden = false; }
    });
    openFolds.forEach(function (id) { var d = document.getElementById(id); if (d) d.open = true; });
    if (openIds.length || openFolds.length) window.scrollTo(0, keepY);
  }
  function nyParts(date) {
    var parts = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(date).forEach(function (part) { parts[part.type] = part.value; });
    return { y: +parts.year, m: +parts.month, d: +parts.day, w: parts.weekday };
  }
  function addYmd(ymd, days) {
    var dt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d, 17, 0, 0));
    dt.setUTCDate(dt.getUTCDate() + days);
    return nyParts(dt);
  }
  function fmtYmd(ymd) {
    var dt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d, 17, 0, 0));
    var loc = lang() === "zh" ? "zh-CN" : (lang() === "es" ? "es" : "en-US");
    return new Intl.DateTimeFormat(loc, { timeZone: "UTC", month: "short", day: "numeric", weekday: "short" }).format(dt);
  }
  function activeNotes(where) {
    var list = window.DEL_ANNOUNCEMENTS || [];
    var now = Date.now();
    return list.filter(function (item) {
      if (!item || !item.startsAt || !item.expiresAt) return false;
      var start = Date.parse(item.startsAt), end = Date.parse(item.expiresAt);
      if (isNaN(start) || isNaN(end) || now < start || now >= end) return false;
      if (where === "pickup") return item.type === "hours" || item.type === "truck-delay" || item.type === "pickup-cancelled";
      return true;
    });
  }
  function notices(where) {
    return activeNotes(where).map(function (item) {
      var title = (item.title && (item.title[lang()] || item.title.en)) || "";
      var body = (item.body && (item.body[lang()] || item.body.en)) || "";
      if (!title && !body) return "";
      return '<div class="notice" role="status"><strong>' + esc(title) + "</strong>" + (body ? "<p>" + rich(body) + "</p>" : "") + "</div>";
    }).join("");
  }

  function previewBanner() {
    var t = {
      en: "PREVIEW — not the live Driver Center. Open Payment to try the new pay check. Sample amounts are demo data until the lookup backend is redeployed.",
      es: "VISTA PREVIA — no es el Driver Center en vivo. Abra Pago para probar la nueva consulta. Las cantidades de ejemplo son de demostración hasta que se vuelva a implementar el backend.",
      zh: "预览版 — 这不是正式上线的司机中心。请到「工资」页试用新的收入查询。在查询后台重新部署之前，金额为示例数据。"
    };
    return '<div class="dc-preview-banner" role="status">' + esc(t[lang()] || t.en) + "</div>";
  }
  function bar() {
    var l = lang();
    return '<header class="v4-bar"><a class="v4-home" href="index.html" aria-label="' + esc(centerName() + " — " + navLabel("home")) + '"><img class="v4-logo" src="assets/speedx-logo.svg" alt="SpeedX"><span class="v4-brand"><b>' + esc(centerName()) + '</b></span></a><div class="v4-lang" role="group">' +
      LANGS.map(function (code) {
        return '<button type="button" data-lang="' + code + '" aria-pressed="' + (code === l) + '">' + (code === "zh" ? "中" : code.toUpperCase()) + "</button>";
      }).join("") + "</div></header>";
  }
  /* ---- Navigation: parent back button + next/previous step (links only, no history.back) ---- */
  var FLOW = ["pickup.html", "pod.html", "returns.html", "finish.html"];
  function backTo(name) {
    return { en: "Back to ", es: "Volver a ", zh: "返回" }[lang()] + name;
  }
  function navBack() {
    var id = pageId();
    if (id === "home") return "";
    var href = "index.html", label = backTo(navLabel("home"));
    if (id === "pod" && window.DEL_PODG && window.DEL_PODG.isSub()) {
      href = "pod.html";
      label = window.DEL_PODG.backLabel(lang());
    }
    return '<nav class="navback-wrap" aria-label="' + esc(label) + '"><a class="navback" data-nav="back" href="' + href + '">' + pi("left") + "<span>" + esc(label) + "</span></a></nav>";
  }
  function flowNav() {
    var id = pageId();
    var i = FLOW.indexOf(id + ".html");
    if (i < 0) return "";
    if (id === "pod" && window.DEL_PODG && window.DEL_PODG.isSub()) return "";
    var l = lang();
    var title = function (h) { return displayTitle(h, (cardBy(h) || {}).title || h); };
    var html = '<nav class="flow-nav" aria-label="' + esc({ en: "Next step", es: "Siguiente paso", zh: "下一项" }[l]) + '">';
    if (i < FLOW.length - 1) {
      var nx = FLOW[i + 1];
      html += '<a class="flow-next" data-nav="next" href="' + nx + '"><span>' + esc({ en: "Next: ", es: "Siguiente: ", zh: "下一项：" }[l] + title(nx)) + '</span><span class="flow-arrow" aria-hidden="true">→</span></a>';
    } else {
      html += '<a class="flow-next" data-nav="home" href="index.html"><span>' + esc(backTo(navLabel("home"))) + '</span><span class="flow-arrow" aria-hidden="true">→</span></a>';
    }
    if (i > 0) {
      var pv = FLOW[i - 1];
      html += '<a class="flow-prev" data-nav="prev" href="' + pv + '">' + pi("left") + "<span>" + esc({ en: "Previous: ", es: "Anterior: ", zh: "上一项：" }[l] + title(pv)) + "</span></a>";
    }
    return html + "</nav>";
  }
  function nav() {
    var cur = pageId();
    var items = [["home", "index.html", "home"], ["schedule", "schedule.html", "calendar"], ["payment", "payment.html", "wallet"], ["support", "support.html", "headset"]];
    return '<nav class="v4-nav">' + items.map(function (it) {
      var on = cur === it[0];
      return '<a href="' + it[1] + '"' + (on ? ' aria-current="page"' : "") + ">" + icon(it[2]) + "<span>" + esc(navLabel(it[0])) + "</span></a>";
    }).join("") + "</nav>";
  }

  function home() {
    var c = C();
    var hoursBlock = ((((c.pages || {}).pickup || {}).blocks) || []).filter(function (b) { return b && b.type === "hours"; })[0] || {};
    var slots = hoursBlock.items || [];
    var wa = (cfg().support || {}).whatsapp || "";
    var pair = '<div class="pair">' +
      (wa ? waSupportLink("wa", wa) : "") +
      '<a class="apply" href="https://is.gd/AKMsfH" target="_blank" rel="noopener noreferrer"><span>' + esc(applyLabel()) + " →</span></a></div>";
    var hours = '<section class="hours"><h2>' + esc(c.hoursTitle || "") + '</h2><div class="hour-row">' + slots.map(function (item, i) {
      return '<div class="hour"><div class="when">' + icon(i === 0 ? "sun" : "moon") + esc(item.label || "") + '</div><div class="time">' + esc(item.time || "") + "</div></div>";
    }).join("") + "</div></section>";
    var tiles = ["pickup.html", "pod.html", "returns.html", "finish.html"].map(function (href) {
      var card = cardBy(href) || {};
      return '<a class="tile" href="' + href + '">' + icon(GRID[href]) + "<b>" + esc(card.title || href) + "</b>" + icon("chev") + "</a>";
    }).join("");
    var rows = ["onboarding.html", "unable-to-finish.html", "missing.html"].map(function (href) {
      var card = cardBy(href) || {};
      return '<a href="' + href + '">' + icon("file") + '<div class="grow"><b>' + esc(displayTitle(href, card.title || "")) + "</b>" + (card.sub ? "<span>" + esc(card.sub) + "</span>" : "") + "</div>" + icon("chev") + "</a>";
    }).join("");
    var pol = { en: ["Policies & Safety", "Rules already on this site"], es: ["Políticas y seguridad", "Reglas que ya están en el sitio"], zh: ["规章与安全", "网站上已有的规矩"] }[lang()];
    rows += '<a href="policies.html">' + icon("file") + '<div class="grow"><b>' + esc(pol[0]) + "</b><span>" + esc(pol[1]) + "</span></div>" + icon("chev") + "</a>";
    var schedCard = cardBy("schedule.html") || {};
    var schedTitle = displayTitle("schedule.html", schedCard.title || "");
    var schedSub = schedCard.sub || "";
    var openLbl = (P().entryCta) || { en: "Open", es: "Abrir", zh: "打开" }[lang()] || "Open";
    var sched = '<section class="special" data-where="home-schedule"><a class="entry" href="schedule.html"><span class="entry-ic">' + icon("calendar") + '</span><span class="grow"><b>' + esc(schedTitle) + "</b>" + (schedSub ? "<span>" + esc(schedSub) + "</span>" : "") + '</span><span class="entry-go">' + esc(openLbl) + " →</span></a></section>";
    /* Home: "Enter your payment info" card directly under the Weekly Schedule card; opens the same direct-deposit form
       (same URL + same-tab behaviour) as the Payment page's "Submit / update your bank info" button. */
    var bankUrl = lang() === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
    var bankCopy = {
      en: ["Enter Your Payment Info", "Required before you can get paid: direct deposit form", "Fill out"],
      es: ["Ingresa tu información de pago", "Obligatorio para recibir tu pago: formulario de depósito directo", "Llenar"],
      zh: ["填写您的收款信息", "领工资前必须填写银行直接转账表", "填写"]
    }[lang()];
    var bank = bankUrl ? '<a class="entry" data-where="home-bank" style="margin-top:10px" href="' + esc(bankUrl) + '"><span class="entry-ic">' + icon("card") + '</span><span class="grow"><b>' + esc(bankCopy[0]) + "</b><span>" + esc(bankCopy[1]) + '</span></span><span class="entry-go">' + esc(bankCopy[2]) + " →</span></a>" : "";
    sched = sched.replace("</section>", bank + "</section>");
    var tPudo = P();
    var pudoRow = tPudo.entryTitle ? ('<section class="special" data-where="home"><h2 class="sec-h">' + esc(tPudo.sectionTitle) + '</h2><div class="list"><a href="' + esc(pudoHref()) + '">' + icon("store") + '<div class="grow"><b>' + esc(tPudo.entryTitle) + "</b>" + (tPudo.entrySub ? "<span>" + esc(tPudo.entrySub) + "</span>" : "") + "</div>" + icon("chev") + "</a></div></section>") : "";
    return pair + notices("home") + hours + '<div class="grid4">' + tiles + '</div>' + sched + pudoRow + '<div class="list">' + rows + '</div><div class="callout warn"><strong>' + esc(c.reminderTitle || "") + "</strong><br>" + esc(c.reminder || "") + "</div>";
  }

  function diagramHtml() {
    var cols = [["1–10", ["1", "2", "3", "10"]], ["11–20", ["11", "12", "13", "20"]], ["21–30", ["21", "22", "23", "30"]], null, ["91–100", ["91", "92", "93", "100"]]];
    var html = '<figure class="diagram"><figcaption>' + esc(C().diagramTitle) + '</figcaption><div class="cols" role="img" aria-label="' + esc(C().diagramAria) + '">';
    cols.forEach(function (col) {
      if (!col) { html += '<div class="gap" aria-hidden="true">…</div>'; return; }
      html += '<div class="col" aria-hidden="true"><span>' + col[0] + "</span>";
      col[1].forEach(function (n, i) {
        html += (i === 3 ? '<div class="dots">⋮</div>' : "") + '<div class="cell">' + n + "</div>";
      });
      html += "</div>";
    });
    return html + '</div><p class="muted">' + esc(C().diagramNote) + "</p></figure>";
  }
  function stepPhoto(id) {
    var all = {
      "returns-bring": {
        src: "assets/v5/pickup/returns-cage.webp?v=20261206",
        w: 1200,
        h: 1600,
        alt: {
          en: "Blue warehouse cage labeled Returns, under an EXIT sign",
          es: "Jaula azul del almacén etiquetada Returns, bajo un letrero de EXIT",
          zh: "仓库里标着 Returns 的蓝色退货框，上方有 EXIT 指示灯"
        },
        caption: {
          en: "The warehouse Returns cage. Put undelivered packages here.",
          es: "La jaula de devoluciones (Returns) del almacén. Deje aquí los paquetes no entregados.",
          zh: "仓库的退货框（Returns），未送出的包裹放这里。"
        }
      }
    };
    return all[id] || null;
  }
  function shotLabels() {
    return {
      zoom: { en: "Zoom", es: "Ampliar", zh: "放大" }[lang()] || "Zoom",
      close: { en: "Close", es: "Cerrar", zh: "关闭" }[lang()] || "Close",
      prev: { en: "Previous", es: "Anterior", zh: "上一张" }[lang()] || "Previous",
      next: { en: "Next", es: "Siguiente", zh: "下一张" }[lang()] || "Next"
    };
  }
  function shot(id, alt, badge) {
    var prev = stepPhoto(id);
    if (prev) {
      var cap = (prev.caption && (prev.caption[lang()] || prev.caption.en)) || "";
      var a = (prev.alt && (prev.alt[lang()] || prev.alt.en)) || alt || cap;
      var L = shotLabels();
      return '<figure class="shot shot-real" id="photo-' + esc(id) + '"><button type="button" class="zoom" data-zoom-group="shot" data-src="' + esc(assetSrc(prev.src)) + '" data-alt="' + esc(a) + '" aria-label="' + esc(L.zoom + ": " + a) + '">' +
        '<img loading="lazy" decoding="async" src="' + esc(assetSrc(prev.src)) + '" width="' + (prev.w || "") + '" height="' + (prev.h || "") + '" alt="' + esc(a) + '">' +
        '<span class="zoom-badge">' + pi("zoom") + "</span></button>" +
        (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : (badge ? "<figcaption>" + esc(badge) + "</figcaption>" : "")) + "</figure>";
    }
    var path = photoPath(id);
    if (!path) return "";
    return '<figure class="shot"><img src="' + esc(assetSrc(path)) + '" alt="' + esc(alt || "") + '">' + (badge ? "<figcaption>" + esc(badge) + "</figcaption>" : "") + "</figure>";
  }
  function shotLightbox() {
    var L = shotLabels();
    return '<div class="lb" id="shot-lb" hidden role="dialog" aria-modal="true" aria-label="' + esc(L.zoom) + '"><div class="lb-top"><span class="lb-count" id="shot-lb-count"></span><button type="button" class="lb-btn" id="shot-lb-close" aria-label="' + esc(L.close) + '">' + icon("x") + "<span>" + esc(L.close) + "</span></button></div>" +
      '<div class="lb-stage"><img id="shot-lb-img" alt=""></div><p class="lb-cap" id="shot-lb-cap"></p>' +
      '<div class="lb-nav"><button type="button" class="lb-btn" id="shot-lb-prev">' + pi("left") + "<span>" + esc(L.prev) + "</span></button>" +
      '<button type="button" class="lb-btn" id="shot-lb-next"><span>' + esc(L.next) + "</span>" + icon("chev") + "</button></div></div>";
  }
  function bindShotZoom(root) {
    var lb = document.getElementById("shot-lb"), lbImg = document.getElementById("shot-lb-img"), lbCap = document.getElementById("shot-lb-cap"), lbCount = document.getElementById("shot-lb-count");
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
      document.getElementById("shot-lb-prev").hidden = !multi;
      document.getElementById("shot-lb-next").hidden = !multi;
    }
    function openLb(btn) {
      cur.list = Array.prototype.slice.call(root.querySelectorAll('.shot .zoom[data-zoom-group="shot"]'));
      cur.opener = btn;
      lb.hidden = false; document.body.classList.add("lb-open");
      var idx = cur.list.indexOf(btn);
      show(idx < 0 ? 0 : idx);
      document.getElementById("shot-lb-close").focus();
    }
    function closeLb() {
      lb.hidden = true; document.body.classList.remove("lb-open"); lbImg.removeAttribute("src");
      if (cur.opener) try { cur.opener.focus({ preventScroll: true }); } catch (e) {}
    }
    root.querySelectorAll(".shot .zoom").forEach(function (b) { b.addEventListener("click", function () { openLb(b); }); });
    document.getElementById("shot-lb-close").addEventListener("click", closeLb);
    document.getElementById("shot-lb-prev").addEventListener("click", function () { show(cur.i - 1); });
    document.getElementById("shot-lb-next").addEventListener("click", function () { show(cur.i + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && cur.list.length > 1) show(cur.i + (dx < 0 ? 1 : -1));
    }, { passive: true });
    if (!window.__shotLbKeys) {
      window.__shotLbKeys = true;
      document.addEventListener("keydown", function (e) {
        var box = document.getElementById("shot-lb");
        if (!box || box.hidden) return;
        if (e.key === "Escape") document.getElementById("shot-lb-close").click();
        if (e.key === "ArrowLeft") document.getElementById("shot-lb-prev").click();
        if (e.key === "ArrowRight") document.getElementById("shot-lb-next").click();
      });
    }
  }
  function blocks(list) {
    var total = 0, index = 0;
    (list || []).forEach(function (b) { if (b && b.type === "step") total += 1; });
    return (list || []).map(function (b) {
      if (!b) return "";
      if (b.type === "step") {
        index += 1;
        var title = b.heading || (C().stepShort || {})[b.id] || "";
        var danger = b.tone === "fine" || /\$65/.test(b.text || "");
        return '<div class="step' + (danger ? " is-danger" : "") + '"><div class="num">' + index + '</div><div><h3>' + esc(title) + "</h3><p>" + rich(b.text || "") + "</p>" +
          (b.diagram ? diagramHtml() : "") + shot(b.id, b.photo, b.badge) + "</div></div>";
      }
      if (b.type === "banner") {
        var tone = (b.tone === "fine" || /\$65/.test(b.text || "")) ? "danger" : (b.tone === "important" ? "warn" : "info");
        return '<div class="callout ' + tone + '">' + (tone === "danger" ? markX() + " " : "") + (b.title ? "<strong>" + esc(b.title) + "</strong><br>" : "") + rich(b.text || "") + "</div>";
      }
      if (b.type === "hours") {
        return '<div class="hour-row" style="margin-bottom:12px">' + (b.items || []).map(function (item) {
          return '<div class="hour" style="background:#fff"><div class="when">' + esc(item.label || "") + '</div><div class="time">' + esc(item.time || "") + '</div><div class="days">' + rich(item.text || "") + "</div></div>";
        }).join("") + "</div>";
      }
      if (b.type === "list" || b.type === "checks" || b.type === "ol") {
        var safety = b.tone === "safety";
        var tag = b.type === "ol" ? "ol" : "ul";
        return '<div class="card"><h2>' + esc(b.title || "") + "</h2><" + tag + ">" + (b.items || []).map(function (item, i) {
          var body = rich(item);
          if (safety) body = markX() + "<span>" + body + "</span>";
          if (b.type === "ol") body = '<span class="num">' + (i + 1) + "</span><span>" + rich(item) + "</span>";
          return '<li class="' + (safety || b.type === "ol" ? "safety" : "") + '">' + body + "</li>";
        }).join("") + "</" + tag + "></div>";
      }
      if (b.type === "links") {
        return '<div class="list">' + (b.items || []).map(function (item) {
          return '<a href="' + esc(item.href) + '"><div class="grow"><b>' + esc(displayTitle(item.href, item.title || "")) + "</b>" + (item.sub ? "<span>" + esc(item.sub) + "</span>" : "") + "</div>" + icon("chev") + "</a>";
        }).join("") + "</div>";
      }
      if (b.type === "gallery") {
        return '<div class="card"><h2>' + esc(b.title || "") + "</h2>" + (b.note ? "<p>" + rich(b.note) + "</p>" : "") + '<div class="bad-grid">' + (b.items || []).map(function (item) {
          return '<figure class="bad"><img src="' + esc(assetSrc(item.src)) + '" alt="' + esc(item.text || "") + '"><figcaption>' + markX() + "<span>" + esc(item.text || "") + "</span></figcaption></figure>";
        }).join("") + "</div></div>";
      }
      if (b.type === "prose") return '<p class="prose">' + rich(b.text || "") + "</p>";
      if (b.type === "contact") return contact();
      if (b.type === "pay" || b.type === "bank") return payButton(b);
      return "";
    }).join("");
  }
  function contact() {
    var wa = (cfg().support || {}).whatsapp || "";
    if (!wa) return "";
    return waSupportLink("wa-full", wa);
  }
  /* V8: the bank form link, so the Policies payment fold points to the same form as the Payment page */
  function payLink() {
    var url = lang() === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
    return url ? '<p><a class="btn" href="' + esc(url) + '">' + esc(C().openForm || "") + "</a></p>" : "";
  }
  function payButton(b) {
    var url = lang() === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
    var html = "";
    if (b && b.text) html += '<div class="card"><p>' + rich(b.text) + "</p>" + (url ? '<a class="btn" href="' + esc(url) + '">' + esc(C().openForm || "") + "</a>" : "") + (b.note ? '<p class="muted" style="margin-top:8px">' + rich(b.note) + "</p>" : "") + "</div>";
    else if (url) html += '<div class="card"><p>' + esc(C().bankStep || "") + '</p><a class="btn" href="' + esc(url) + '">' + esc(C().openForm || "") + "</a></div>";
    var payday = ((cfg().payday || {})[lang()] || "").trim();
    if (payday) html += '<div class="card"><h2>' + esc(C().paydayHeading || "") + "</h2><p>" + rich(payday) + "</p></div>";
    return html;
  }
  /* Same content as payButton's bank card, but with a secondary outlined button so it does not compete with "Send code". */
  function bankCard(b) {
    var url = lang() === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
    var text = (b && b.text) || C().bankStep || "";
    return '<div class="card bank-card"><p>' + rich(text) + "</p>" +
      (url ? '<a class="btn2 wide bank-btn" href="' + esc(url) + '">' + esc(C().openForm || "") + " →</a>" : "") +
      (b && b.note ? '<p class="muted bank-note">' + rich(b.note) + "</p>" : "") + "</div>";
  }
  function timeline() {
    var weekMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var today = nyParts(new Date());
    var start = addYmd(today, -((weekMap[today.w] - 6 + 7) % 7));
    var end = addYmd(start, 6);
    var pay = addYmd(end, 7);
    var copy = {
      en: ["Work period", "Payment initiated", "Expected deposit", "Estimate only, using the schedule already on this page: Saturday–Friday work week, DEL Finance initiates payment the following Friday, and the deposit usually arrives Monday–Wednesday after that. This is not your actual payment status."],
      es: ["Periodo de trabajo", "Pago iniciado", "Depósito esperado", "Solo una estimación, según el horario que ya está en esta página: semana de sábado a viernes, Finanzas de DEL inicia el pago el viernes siguiente, y el depósito suele llegar de lunes a miércoles después de eso. No es el estado real de su pago."],
      zh: ["工作周期", "发起付款", "预计到账", "这只是估算，依据本页已有的规则：工作周为周六到周五，DEL 财务在接下来的周五发起付款，钱通常在那之后的周一到周三到账。这不是您的实际工资状态。"]
    }[lang()];
    var rows = [[copy[0], fmtYmd(start) + " – " + fmtYmd(end)], [copy[1], fmtYmd(pay)], [copy[2], fmtYmd(addYmd(pay, 3)) + " – " + fmtYmd(addYmd(pay, 5))]];
    return '<div class="card"><div class="timeline">' + rows.map(function (row) {
      return '<div class="tl"><div class="rail"><div class="dot"></div><div class="stem"></div></div><div><h3>' + esc(row[0]) + '</h3><div class="date">' + esc(row[1]) + "</div><p></p></div></div>";
    }).join("") + '</div><p class="muted">' + esc(copy[3]) + "</p></div>";
  }
  function quote(block) {
    if (!block) return "";
    if (block.type === "banner" || block.type === "prose") {
      var danger = /\$65/.test(block.text || "") || block.tone === "fine";
      return '<p class="' + (danger ? "callout danger" : "") + '">' + (danger ? markX() + " " : "") + rich(block.text || "") + "</p>";
    }
    if (block.type === "hours") {
      return (block.items || []).map(function (item) {
        return "<p><strong>" + esc(item.label) + " · " + esc(item.time) + "</strong><br>" + rich(item.text) + "</p>";
      }).join("");
    }
    if (block.type === "gallery") {
      return "<h3>" + esc(block.title || "") + "</h3>" + (block.note ? "<p>" + rich(block.note) + "</p>" : "") + '<div class="bad-grid">' + (block.items || []).map(function (item) {
        return '<figure class="bad"><img src="' + esc(assetSrc(item.src)) + '" alt=""><figcaption>' + markX() + "<span>" + esc(item.text || "") + "</span></figcaption></figure>";
      }).join("") + "</div>";
    }
    if (block.type === "step") {
      var title = block.heading || (C().stepShort || {})[block.id] || "";
      return "<h3>" + esc(title) + "</h3><p>" + rich(block.text || "") + "</p>" + shot(block.id, block.photo, block.badge);
    }
    if (block.items) {
      return (block.title ? "<h3>" + esc(block.title) + "</h3>" : "") + "<ul>" + block.items.map(function (item) {
        if (typeof item === "string") return "<li>" + rich(item) + "</li>";
        return "<li>" + esc(item.text || item.title || "") + "</li>";
      }).join("") + "</ul>";
    }
    if (block.text) return "<p>" + rich(block.text) + "</p>";
    return "";
  }
  function policies() {
    var titles = {
      en: ["Policies & Safety", "Warehouse Rules", "Attendance", "Delivery Standards", "Return Policies", "Penalties & Appeals", "Payment Terms"],
      es: ["Políticas y seguridad", "Reglas del almacén", "Asistencia", "Normas de entrega", "Políticas de devolución", "Multas y apelaciones", "Condiciones de pago"],
      zh: ["规章与安全", "仓库规则", "出勤", "派送标准", "退货规则", "罚款与申诉", "工资条款"]
    }[lang()];
    function found(id, pred) { return (((C().pages || {})[id] || {}).blocks || []).filter(pred); }
    function many(list) { return (list || []).map(quote).join(""); }
    var pickup = found("pickup", function () { return true; });
    var safety = pickup.filter(function (b) { return b.type === "list" && b.tone === "safety"; })[0];
    var hours = pickup.filter(function (b) { return b.type === "hours"; })[0];
    var eight = pickup.filter(function (b) { return b.type === "banner" && /8:00|8：00/.test(b.text || ""); })[0];
    var fine65 = pickup.filter(function (b) { return b.type === "banner" && /\$65/.test(b.text || ""); })[0];
    var eligibility = pickup.filter(function (b) { return b.type === "banner" && b.tone === "fine"; })[0];
    var sheet = pickup.filter(function (b) { return b.type === "banner" && b.tone === "important" && !/\$65/.test(b.text || "") && !/8:00|8：00/.test(b.text || ""); })[0];
    var schedule = (((C().pages || {}).schedule || {}).blocks || [])[0];
    var sections = [
      ["warehouse", titles[1], quote(safety) + quote(found("onboarding", function (b) { return b.type === "step"; })[0])],
      ["route", ((window.DEL_PICKUP || {})[lang()] || {}).routePolicy || "Route assignment", quote(pickup.filter(function (b) { return b.type === "step" && b.id === "pickup-route"; })[0]) + quote(eligibility)],
      ["attendance", titles[2], quote(hours) + quote(eight) + quote(schedule)],
      ["delivery", titles[3], pudoPolicy() + many(found("pod", function (b) { return (b.type === "step" || b.type === "banner" || b.type === "gallery") && !(b.type === "banner" && /QR|二维码/.test(b.text || "")); }))],
      ["returns", titles[4], many(found("returns", function (b) { return b.type === "step" || b.type === "banner"; })) + many(found("unable-to-finish", function (b) { return b.type === "banner" || b.type === "step"; })) + quote(found("finish", function (b) { return b.type === "checks"; })[0])],
      ["penalties", titles[5], quote(fine65) + quote(eligibility) + quote(sheet) + many(found("returns", function (b) { return b.type === "banner"; }))],
      ["payment", titles[6], many(found("payment", function (b) { return b.type === "pay" || b.type === "list"; })) + payLink()]
    ];
    var meta = ((window.DEL_V3 || window.DEL_V4 || {}).policyMeta) || {};
    var vlabel = { en: "Version", es: "Versión", zh: "版本" }[lang()];
    var elabel = { en: "Effective date", es: "Fecha de vigencia", zh: "生效日期" }[lang()];
    return '<h1 class="v4-title">' + esc(titles[0]) + "</h1>" + sections.map(function (row) {
      var m = meta[row[0]] || {};
      var want = decodeURIComponent((location.hash || "").replace(/^#/, ""));
      var isOpen = want === row[0];
      var metaParts = [];
      if (m.version) metaParts.push(esc(vlabel) + ": " + esc(m.version));
      if (m.effective) metaParts.push(esc(elabel) + ": " + esc(m.effective));
      var metaHtml = metaParts.length ? '<p class="meta">' + metaParts.join(". ") + ".</p>" : "";
      return '<details class="fold" id="' + esc(row[0]) + '"' + (isOpen ? " open" : "") + "><summary>" + esc(row[1]) + icon("chev") + '</summary><div class="body">' + metaHtml + '<div class="quote">' + row[2] + "</div></div></details>";
    }).join("");
  }
  function bindPolicies() {
    var want = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    var el = want && document.getElementById(want);
    if (el && el.tagName === "DETAILS") { el.open = true; window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - 70); }
    if (!window.__polHash) { window.__polHash = true; window.addEventListener("hashchange", function () { if (pageId() === "policies") bindPolicies(); }); }
  }
  function faq() {
    var headings = { en: "FAQ", es: "Preguntas frecuentes", zh: "常见问题" };
    function blocksOf(id) { return ((C().pages[id] || {}).blocks) || []; }
    var items = [
      ["pickup.html", { en: "When does pickup stop in the morning?", es: "¿A qué hora termina la recolección de la mañana?", zh: "早上取货几点截止？" }, quote(blocksOf("pickup")[0])],
      ["pickup.html", { en: "What are the evening pickup hours?", es: "¿Cuál es el horario de recolección de la tarde?", zh: "晚上取货是几点？" }, quote(blocksOf("pickup")[1])],
      ["pickup.html", { en: "Do I tap Optimize?", es: "¿Debo tocar Optimize?", zh: "要不要点优化（Optimize）？" }, quote(blocksOf("pickup").filter(function (b) { return b && b.id === "pickup-optimize"; })[0])],
      ["returns.html", { en: "How long do I have to return a package, and can I appeal?", es: "¿Cuánto tiempo tengo para devolver un paquete, y puedo apelar?", zh: "包裹要在多长时间内退回，可以申诉吗？" }, quote(blocksOf("returns").filter(function (b) { return b && b.type === "banner" && /\$65/.test(b.text || ""); })[0])],
      ["unable-to-finish.html", { en: "What if I cannot finish by 10 PM?", es: "¿Qué hago si no termino antes de las 10 p. m.?", zh: "晚上 10 点前做不完怎么办？" }, quote(blocksOf("unable-to-finish")[0])],
      ["payment.html", { en: "When do I get paid?", es: "¿Cuándo me pagan?", zh: "什么时候发工资？" }, quote(blocksOf("payment").filter(function (b) { return b && b.type === "list"; })[0])],
      ["schedule.html", { en: "When is the weekly form sent?", es: "¿Cuándo envían el formulario semanal?", zh: "每周的表什么时候发？" }, quote(blocksOf("schedule")[0])]
    ];
    var unanswered = {
      en: "Not answered here, because the site does not say: the weekly form deadline, a warehouse street address, an SMS number, or the exact day inside the Monday–Wednesday deposit window.",
      es: "Aquí no se responde, porque el sitio no lo dice: la fecha límite del formulario semanal, la dirección del almacén, un número de SMS, ni el día exacto dentro de la ventana de lunes a miércoles.",
      zh: "这里不回答，因为网站没有写：每周表格的截止时间、仓库街道地址、短信号码，以及周一到周三到账区间里的具体哪一天。"
    };
    return '<h1 class="v4-title">' + esc(headings[lang()] || headings.en) + "</h1>" + pudoFaq() + items.map(function (row) {
      if (!row[2]) return "";
      var pageName = row[0].replace(".html", "");
      return '<div class="card"><h2>' + esc(row[1][lang()] || row[1].en) + "</h2>" + row[2] +
        '<p><a href="' + esc(row[0]) + '">' + esc(displayTitle(row[0], ((C().pages || {})[pageName] || {}).title || "")) + "</a></p></div>";
    }).join("") + '<div class="card"><p>' + esc(unanswered[lang()] || unanswered.en) + "</p></div>";
  }
  function exceptionForm() {
    var copy = {
      en: { h: "Exception report", name: "Driver name", id: "Driver ID", route: "Route", count: "Remaining packages", reason: "Reason", other: "Other detail", send: "Open WhatsApp", reasons: ["I cannot finish by 10:00 PM", "No access", "Damaged package", "This package is not mine", "DNR", "Suspect stolen", "Other"] },
      es: { h: "Reporte de excepción", name: "Nombre del conductor", id: "ID del conductor", route: "Ruta", count: "Paquetes que quedan", reason: "Motivo", other: "Otro detalle", send: "Abrir WhatsApp", reasons: ["No puedo terminar antes de las 10:00 p. m.", "Sin acceso", "Paquete dañado", "Este paquete no es mío", "DNR", "Suspect stolen", "Otro"] },
      zh: { h: "异常上报", name: "司机姓名", id: "司机编号", route: "路线", count: "剩余包裹数量", reason: "原因", other: "其他说明", send: "打开 WhatsApp", reasons: ["晚上 10:00 前做不完", "无法进入", "包裹破损", "这个包裹不是我的", "DNR", "Suspect stolen", "其他"] }
    };
    var t = copy[lang()] || copy.en;
    var href = (cfg().support || {}).whatsapp || "";
    var fields = [["name", t.name], ["id", t.id], ["route", t.route], ["count", t.count]];
    return '<h1 class="v4-title">' + esc(t.h) + '</h1><form class="card v4-form" id="exception-form">' +
      fields.map(function (f) {
        return "<label>" + esc(f[1]) + '<input name="' + f[0] + '"' + (f[0] === "count" ? ' inputmode="numeric"' : "") + " required></label>";
      }).join("") +
      "<label>" + esc(t.reason) + '<select name="reason">' + t.reasons.map(function (reason) {
        return '<option value="' + esc(reason) + '">' + esc(reason) + "</option>";
      }).join("") + "</select></label>" +
      "<label>" + esc(t.other) + '<input name="other"></label>' +
      (href ? '<a class="btn" id="exception-send" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(t.send) + "</a>" : "") +
      "</form>";
  }
  function bindException() {
    var form = document.getElementById("exception-form");
    var link = document.getElementById("exception-send");
    var base = (cfg().support || {}).whatsapp || "";
    if (!form || !link || !base) return;
    function update() {
      var data = new FormData(form);
      var lines = ["SpeedX-FAY driver", "My full name is : " + (data.get("name") || ""), "Driver ID: " + (data.get("id") || ""), "Route: " + (data.get("route") || ""), "Remaining packages: " + (data.get("count") || ""), "Reason: " + (data.get("reason") || ""), "Other: " + (data.get("other") || "")];
      var url = new URL(base);
      url.searchParams.set("text", lines.join("\n"));
      link.href = url.toString();
    }
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
  }
  /* ---- Business & PUDO Delivery module v2 (content: pudo-content.js) ---- */
  var PUDO_ICONS = {
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/>',
    hand: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m14.5 9.5-5 5"/><path d="m9.5 9.5 5 5"/>',
    xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    zoom: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    left: '<path d="m15 18-6-6 6-6"/>'
  };
  function pi(name, cls) {
    return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PUDO_ICONS[name] || PATHS[name] || "") + "</svg>";
  }
  function P() { var d = window.DEL_PUDO || {}; return d[lang()] || d.en || {}; }
  function pudoHref() { return (window.DEL_PUDO || {}).href || "pudo.html"; }
  function showPenalty() { return !!(window.DEL_PUDO || {}).SHOW_PENALTY; }
  function pudoEntry(where) {
    var t = P();
    if (!t.entryTitle) return "";
    return '<section class="special" data-where="' + esc(where) + '"><h2 class="sec-h">' + esc(t.sectionTitle) + '</h2>' +
      '<a class="entry" href="' + esc(pudoHref()) + '">' + '<span class="entry-ic">' + icon("store") + '</span><span class="grow"><b>' + esc(t.entryTitle) + "</b><span>" + esc(t.entrySub) + '</span></span><span class="entry-go">' + esc(t.entryCta) + " →</span></a></section>";
  }
  function pudoFaq() {
    var t = P();
    if (!t.faqQ) return "";
    return '<div class="card"><h2>' + esc(t.faqQ) + "</h2><p>" + rich(t.faqA) + "</p></div>" + pudoEntry("faq");
  }
  function pudoPolicy() {
    var t = P();
    if (!t.policyNote) return "";
    return "<p>" + rich(t.policyNote) + "</p>" + pudoEntry("policies");
  }
  function pudoMode() { return /^#full\b/.test(location.hash) ? "full" : "quick"; }
  function zoomImg(src, alt, group, idx, extra) {
    return '<button type="button" class="zoom" data-zoom-group="' + esc(group) + '" data-zoom-idx="' + idx + '" data-src="' + esc(src) + '" data-alt="' + esc(alt) + '" aria-label="' + esc(P().zoom + ": " + alt) + '">' +
      '<img loading="lazy" src="' + esc(src) + '" alt="' + esc(alt) + '"><span class="zoom-badge">' + pi("zoom") + "</span>" + (extra || "") + "</button>";
  }
  function podPhotos() {
    var t = P();
    return '<div class="pod3">' + t.pods.map(function (pd, i) {
      return '<figure class="podx p-ok"><div class="podimg">' + zoomImg("assets/pudo/" + pd[0] + "?v=2", pd[1], "pod", i, '<span class="badge p-ok">' + (i + 1) + "</span>") + "</div><figcaption>" + esc(pd[1]) + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function exceptionsHtml() {
    var t = P();
    return t.ex.map(function (e) {
      return '<div class="ex-card"><h3>' + icon("alert") + "<span>" + esc(e.title) + "</span></h3><ol>" + e.lines.map(function (x, i) { return '<li><span class="exn">' + (i + 1) + "</span><span>" + rich(x) + "</span></li>"; }).join("") + "</ol></div>";
    }).join("") + '<a class="btn2 wide" href="returns.html">' + esc(t.returnsCta) + " →</a>";
  }
  function actionButtons() {
    var t = P();
    return '<button type="button" class="act act-danger" data-open="pudo-ex-panel" aria-expanded="false" aria-controls="pudo-ex-panel"><span>' + esc(t.exBtn) + '</span><span class="act-arrow">→</span></button>' +
      '<button type="button" class="act act-plain" data-open="pudo-pod-panel" aria-expanded="false" aria-controls="pudo-pod-panel">' + pi("camera") + "<span>" + esc(t.podBtn) + '</span><span class="act-arrow">→</span></button>';
  }
  function panels() {
    var t = P();
    return '<section class="panel panel-ex" id="pudo-ex-panel" hidden tabindex="-1"><div class="panel-head"><h2>' + icon("alert") + "<span>" + esc(t.exTitle) + '</span></h2><button type="button" class="panel-x" data-close="pudo-ex-panel" aria-label="' + esc(t.close) + '">' + pi("x") + "</button></div>" + exceptionsHtml() + "</section>" +
      '<section class="panel" id="pudo-pod-panel" hidden tabindex="-1"><div class="panel-head"><h2>' + pi("camera") + "<span>" + esc(t.podTitle) + '</span></h2><button type="button" class="panel-x" data-close="pudo-pod-panel" aria-label="' + esc(t.close) + '">' + pi("x") + '</button></div><p class="muted">' + esc(t.podSub) + " " + esc(t.tapZoom) + "</p>" + podPhotos() + "</section>";
  }
  function quickHtml() {
    var t = P();
    return '<section id="pudo-quick"><h2 class="qg-h">' + esc(t.mustTitle) + "</h2>" +
      t.must.map(function (m) {
        return '<div class="must"><span class="must-ic">' + pi(m[0]) + '</span><div><span class="must-k">' + esc(m[1]) + "</span><b>" + esc(m[2]) + "</b><span class=\"must-s\">" + esc(m[3]) + "</span></div></div>";
      }).join("") +
      '<div class="stopbox" role="note"><div class="stop-h">' + pi("shield") + "<b>" + esc(t.stopTitle) + "</b></div><ul>" +
      t.stops.map(function (s) { return "<li>" + pi("xc") + "<span>" + esc(s) + "</span></li>"; }).join("") + "</ul></div>" +
      actionButtons() +
      '<a class="act act-solid" href="#full" data-mode="full" data-jump="pudo-video">' + icon("play") + "<span>" + esc(t.fullBtn) + '</span><span class="act-arrow">→</span></a></section>';
  }
  function pudoVideo(vl) {
    var d = window.DEL_PUDO.media, t = P();
    return '<button type="button" class="vid-poster" id="pudo-play" data-vlang="' + vl + '" aria-label="' + esc(t.play) + '">' +
      '<img src="' + esc(d.posters[vl]) + '" alt="" width="544" height="960">' +
      '<span class="vid-play"><span class="vid-circle">' + icon("play") + '</span><span class="vid-label">' + esc(t.play) + " · " + esc(d.duration) + " · " + esc(d.sizeMb[vl]) + " MB</span></span></button>";
  }
  function fullHtml() {
    var t = P(), l = lang();
    var html = '<section id="pudo-full">';
    html += '<div id="pudo-video"><button type="button" class="vcard" id="pudo-vcard" aria-expanded="false" aria-controls="pudo-vpanel"><span class="vcard-ic">' + icon("play") + '</span><span class="grow"><b>' + esc(t.videoCard) + "</b><span>" + esc(t.videoMeta) + '</span></span><span class="act-arrow">→</span></button>' +
      '<div class="card vpanel" id="pudo-vpanel" hidden><div class="seg" role="group" aria-label="' + esc(t.videoLangLabel) + '">' +
      [["en", "English"], ["es", "Español"], ["zh", "中文"]].map(function (v) {
        return '<button type="button" data-vl="' + v[0] + '" aria-pressed="' + (v[0] === l) + '">' + v[1] + "</button>";
      }).join("") + '</div><div class="vid-box" id="pudo-vbox">' + pudoVideo(l) + '</div><p class="muted">' + esc(t.videoNote) + "</p></div></div>";
    html += '<h2 class="sec-h">' + esc(t.stepsTitle) + '</h2><p class="hint">' + esc(t.tapZoom) + "</p>";
    html += '<div class="accs">' + t.steps.map(function (st, i) {
      var n = st.img.length, group = "step" + (i + 1);
      var shots = st.img.map(function (im, k) {
        return '<figure class="pshot">' + zoomImg("assets/pudo/" + im[0] + "?v=2", im[1], group, k) + "<figcaption>" + esc(im[1]) + "</figcaption></figure>";
      }).join("");
      var strip = n > 1 ? '<div class="strip-wrap"><div class="shots is-strip" data-strip="' + group + '">' + shots + '</div><div class="strip-foot"><span class="strip-count" data-count="' + group + '">1 / ' + n + '</span><span class="strip-hint">' + esc(t.swipe) + " →</span></div></div>" : '<div class="shots">' + shots + "</div>";
      return '<div class="acc"><button type="button" class="acc-btn" id="pudo-step-' + (i + 1) + '-btn" aria-expanded="false" aria-controls="pudo-step-' + (i + 1) + '"><span class="num sq">' + (i + 1) + '</span><span class="grow">' + esc(st.title) + '</span><span class="acc-ic" aria-hidden="true">' + pi("down") + "</span></button>" +
        '<div class="acc-panel" id="pudo-step-' + (i + 1) + '" role="region" aria-labelledby="pudo-step-' + (i + 1) + '-btn" hidden>' + st.text.map(function (x) { return "<p>" + rich(x) + "</p>"; }).join("") +
        strip + '<p class="legend">' + esc(t.legend) + "</p></div></div>";
    }).join("") + "</div>";
    html += '<section class="card" id="pudo-cw"><h2>' + esc(t.cwTitle) + '</h2><div class="cw">' +
      '<figure class="podx p-ok"><div class="podimg">' + zoomImg("assets/pudo/" + t.right.img + "?v=2", t.right.text, "cw", 0, '<span class="badge p-ok">✓</span>') + '</div><figcaption><b class="tag p-ok">' + esc(t.right.tag) + "</b>" + esc(t.right.text) + "</figcaption></figure>" +
      '<figure class="podx p-bad"><div class="podimg">' + zoomImg("assets/pudo/" + t.wrong.img + "?v=2", t.wrong.text, "cw", 1, '<span class="badge p-bad">✕</span>') + '</div><figcaption><b class="tag p-bad">' + esc(t.wrong.tag) + "</b>" + esc(t.wrong.text) + "</figcaption></figure></div>" +
      (showPenalty() ? '<div class="penalty" id="pudo-penalty"><b>' + esc(t.fine) + "</b><span>" + esc(t.fineNote) + "</span></div>" : "") + "</section>";
    html += actionButtons() + "</section>";
    return html;
  }
  function pudoPage() {
    var t = P(), mode = pudoMode();
    var html = '<h1 class="v4-title">' + esc(t.title) + '</h1><p class="v4-lede">' + esc(t.subtitle) + "</p>";
    html += '<section class="check"><div class="check-row"><span class="entry-ic">' + icon("store") + '</span><div><b>' + esc(t.checkQ) + "</b><span>" + esc(t.checkSub) + '</span></div></div><a class="btn2 wide" href="pod.html">' + esc(t.noPudo) + " →</a></section>";
    html += '<div class="modes" role="tablist" aria-label="' + esc(t.modeLabel) + '">' +
      '<a role="tab" href="#quick" data-mode="quick" aria-selected="' + (mode === "quick") + '">' + esc(t.modeQuick) + "</a>" +
      '<a role="tab" href="#full" data-mode="full" aria-selected="' + (mode === "full") + '">' + esc(t.modeFull) + "</a></div>";
    html += mode === "full" ? fullHtml() : quickHtml();
    html += panels();
    html += contact() + '<p class="muted src">' + esc(t.source) + "</p>";
    html += '<div class="lb" id="pudo-lb" hidden role="dialog" aria-modal="true"><div class="lb-top"><span class="lb-count" id="pudo-lb-count"></span><button type="button" class="lb-btn" id="pudo-lb-close" aria-label="' + esc(t.close) + '">' + pi("x") + "<span>" + esc(t.close) + '</span></button></div>' +
      '<div class="lb-stage"><img id="pudo-lb-img" alt=""></div><p class="lb-cap" id="pudo-lb-cap"></p>' +
      '<div class="lb-nav"><button type="button" class="lb-btn" id="pudo-lb-prev">' + pi("left") + "<span>" + esc(t.prev) + '</span></button><button type="button" class="lb-btn" id="pudo-lb-next"><span>' + esc(t.next) + "</span>" + icon("chev") + "</button></div></div>";
    return html;
  }
  function bindPudo() {
    var root = document.getElementById("app");
    function setMode(mode, jump) {
      var u = new URL(location.href);
      u.hash = mode === "full" ? "full" : "quick";
      history.replaceState(null, "", u);
      draw();
      var target = jump && document.getElementById(jump);
      if (target) {
        if (jump === "pudo-video") { var vc = document.getElementById("pudo-vcard"); if (vc) vc.click(); }
        target.scrollIntoView({ block: "start" }); window.scrollBy(0, -72);
      } else {
        var m = document.querySelector(".modes"); if (m) { m.scrollIntoView({ block: "start" }); window.scrollBy(0, -72); }
      }
    }
    root.querySelectorAll("[data-mode]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        setMode(a.getAttribute("data-mode"), a.getAttribute("data-jump"));
      });
    });
    function openPanel(id) {
      var p = document.getElementById(id);
      if (!p) return;
      p.hidden = false;
      root.querySelectorAll('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
      p.scrollIntoView({ block: "start" }); window.scrollBy(0, -72);
      try { p.focus({ preventScroll: true }); } catch (e) {}
    }
    function closePanel(id) {
      var p = document.getElementById(id);
      if (!p) return;
      p.hidden = true;
      var btn = root.querySelector('[data-open="' + id + '"]');
      root.querySelectorAll('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      if (btn) { btn.scrollIntoView({ block: "center" }); try { btn.focus({ preventScroll: true }); } catch (e) {} }
    }
    root.querySelectorAll("[data-open]").forEach(function (b) { b.addEventListener("click", function () { openPanel(b.getAttribute("data-open")); }); });
    root.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { closePanel(b.getAttribute("data-close")); }); });
    root.querySelectorAll(".acc-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") === "true";
        b.setAttribute("aria-expanded", String(!open));
        var panel = document.getElementById(b.getAttribute("aria-controls"));
        if (panel) panel.hidden = open;
      });
    });
    root.querySelectorAll("[data-strip]").forEach(function (s) {
      var g = s.getAttribute("data-strip"), c = root.querySelector('[data-count="' + g + '"]'), n = s.children.length;
      s.addEventListener("scroll", function () {
        var w = s.children[0] ? s.children[0].getBoundingClientRect().width + 10 : 1;
        var i = Math.min(n - 1, Math.round(s.scrollLeft / w));
        if (s.scrollLeft + s.clientWidth >= s.scrollWidth - 4) i = n - 1;
        if (c) c.textContent = (i + 1) + " / " + n;
      }, { passive: true });
    });
    var vcard = document.getElementById("pudo-vcard");
    if (vcard) vcard.addEventListener("click", function () {
      var p = document.getElementById("pudo-vpanel");
      var open = vcard.getAttribute("aria-expanded") === "true";
      vcard.setAttribute("aria-expanded", String(!open));
      if (p) p.hidden = open;
    });
    function wirePlay() {
      var btn = document.getElementById("pudo-play");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var vl = btn.getAttribute("data-vlang"), d = window.DEL_PUDO.media;
        var v = document.createElement("video");
        v.controls = true; v.setAttribute("playsinline", ""); v.preload = "none";
        v.poster = d.posters[vl]; v.src = d.videos[vl]; v.className = "vid";
        v.setAttribute("width", "544"); v.setAttribute("height", "960");
        btn.parentNode.replaceChild(v, btn);
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      });
    }
    wirePlay();
    root.querySelectorAll("[data-vl]").forEach(function (b) {
      b.addEventListener("click", function () {
        var vl = b.getAttribute("data-vl");
        root.querySelectorAll("[data-vl]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var box = document.getElementById("pudo-vbox");
        var old = box.querySelector("video"); if (old) { try { old.pause(); old.removeAttribute("src"); old.load(); } catch (e) {} }
        box.innerHTML = pudoVideo(vl);
        wirePlay();
      });
    });
    // Lightbox
    var lb = document.getElementById("pudo-lb"), lbImg = document.getElementById("pudo-lb-img"), lbCap = document.getElementById("pudo-lb-cap"), lbCount = document.getElementById("pudo-lb-count");
    var cur = { list: [], i: 0, opener: null };
    function show(i) {
      var n = cur.list.length; if (!n) return;
      cur.i = (i + n) % n;
      var b = cur.list[cur.i];
      lbImg.src = b.getAttribute("data-src"); lbImg.alt = b.getAttribute("data-alt");
      lbCap.textContent = b.getAttribute("data-alt");
      lbCount.textContent = (cur.i + 1) + " / " + n;
      var multi = n > 1;
      document.getElementById("pudo-lb-prev").hidden = !multi;
      document.getElementById("pudo-lb-next").hidden = !multi;
    }
    function openLb(btn) {
      var g = btn.getAttribute("data-zoom-group");
      cur.list = Array.prototype.slice.call(root.querySelectorAll('.zoom[data-zoom-group="' + g + '"]'));
      cur.opener = btn;
      lb.hidden = false; document.body.classList.add("lb-open");
      show(cur.list.indexOf(btn));
      document.getElementById("pudo-lb-close").focus();
    }
    function closeLb() {
      lb.hidden = true; document.body.classList.remove("lb-open"); lbImg.removeAttribute("src");
      if (cur.opener) try { cur.opener.focus({ preventScroll: true }); } catch (e) {}
    }
    root.querySelectorAll(".zoom").forEach(function (b) { b.addEventListener("click", function () { openLb(b); }); });
    document.getElementById("pudo-lb-close").addEventListener("click", closeLb);
    document.getElementById("pudo-lb-prev").addEventListener("click", function () { show(cur.i - 1); });
    document.getElementById("pudo-lb-next").addEventListener("click", function () { show(cur.i + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && cur.list.length > 1) show(cur.i + (dx < 0 ? 1 : -1));
    }, { passive: true });
    if (!window.__pudoKeys) {
      window.__pudoKeys = true;
      document.addEventListener("keydown", function (e) {
        var box = document.getElementById("pudo-lb");
        if (!box || box.hidden) return;
        if (e.key === "Escape") document.getElementById("pudo-lb-close").click();
        if (e.key === "ArrowLeft") document.getElementById("pudo-lb-prev").click();
        if (e.key === "ArrowRight") document.getElementById("pudo-lb-next").click();
      });
      window.addEventListener("hashchange", function () { if (pageId() === "pudo") draw(); });
    }
  }

  /* ---- POD Visual Guide (content: pod-content.js, renderer: pod-guide.js) ---- */
  function podExtras() {
    var links = ((((C().pages || {}).pod || {}).blocks) || []).filter(function (b) { return b && b.type === "links"; })[0] || {};
    var r = (links.items || []).filter(function (it) { return it.href === "returns.html"; })[0] || {};
    return { returns: { title: r.title || "", sub: r.sub || "" } };
  }
  function bindPod(root) {
    window.DEL_PODG.bind(root);
    if (!window.__podHash) {
      window.__podHash = true;
      window.addEventListener("hashchange", function () {
        if (pageId() !== "pod") return;
        draw();
        var h = (location.hash || "").replace(/^#/, "");
        var el = /^nv-\d+$/.test(h) ? document.getElementById(h) : null;
        if (el) el.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
      });
    }
  }
  var __pk = null;
  function pickupApi() {
    if (!window.DEL_PICKUP_PAGE || !window.DEL_PICKUP) return null;
    if (!__pk) __pk = window.DEL_PICKUP_PAGE({ esc: esc, rich: rich, icon: icon, lang: lang, C: C, notices: notices, diagramHtml: diagramHtml, contact: contact, markX: markX, displayTitle: displayTitle });
    return __pk;
  }
  function page() {
    var id = pageId();
    if (id === "home") return home();
    if (id === "pudo") return pudoPage();
    if (id === "pod" && window.DEL_PODG) return window.DEL_PODG.render(lang(), podExtras());
    if (id === "policies") return policies();
    if (id === "faq") return faq();
    if (id === "exception") return exceptionForm();
    var p = (C().pages || {})[id];
    if (!p) return '<p class="prose">This page is missing from assets/content.js (' + esc(id) + ").</p>";
    var title = id === "schedule" ? weeklyName() : p.title;
    var head = '<h1 class="v4-title">' + esc(title) + "</h1>" + (p.lede ? '<p class="v4-lede">' + esc(p.lede) + "</p>" : "");
    if (id === "schedule") return head + '<div id="wa-root"></div><div class="rules">' + blocks(p.blocks) + "</div>";
    if (id === "payment") {
      /* Preview: move the bank / direct-deposit block up, directly under the pay-lookup buttons; the timeline estimate goes below it. */
      var bankBlocks = (p.blocks || []).filter(function (b) { return b && (b.type === "pay" || b.type === "bank"); });
      var restBlocks = (p.blocks || []).filter(function (b) { return !(b && (b.type === "pay" || b.type === "bank")); });
      return head + '<div id="pay-lookup"></div>' + bankBlocks.map(bankCard).join("") + timeline() + blocks(restBlocks);
    }
    if (id === "pickup" && pickupApi()) return pickupApi().render();
    if (id === "pickup") return head + notices("pickup") + blocks(p.blocks);
    if (id === "pod" || id === "onboarding") return head + pudoEntry(id) + blocks(p.blocks);
    return head + blocks(p.blocks);
  }
  function draw() {
    var root = document.getElementById("app");
    if (!root) return;
    document.documentElement.lang = lang() === "zh" ? "zh-Hans" : lang();
    root.innerHTML = '<div class="v4 v4-frame">' + previewBanner() + bar() + '<div class="v4-layout"><main class="v4-main">' + navBack() + page() + flowNav() + "</main>" + nav() + "</div>" + shotLightbox() + "</div>";
    var slot = root.querySelector(".flow-nav-slot");
    var flow = root.querySelector(".flow-nav");
    if (slot && flow) slot.replaceWith(flow);
    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    if (pageId() === "schedule" && window.DEL_AVAILABILITY) {
      window.DEL_AVAILABILITY.mount(document.getElementById("wa-root"), lang());
    }
    if (pageId() === "payment" && window.DEL_PAY_LOOKUP) {
      window.DEL_PAY_LOOKUP.mount(document.getElementById("pay-lookup"), lang());
    }
    if (pageId() === "exception") bindException();
    if (pageId() === "pudo") bindPudo();
    if (pageId() === "pod" && window.DEL_PODG) bindPod(root);
    if (pageId() === "pickup" && pickupApi()) pickupApi().bind(root);
    if (pageId() === "policies") bindPolicies();
    bindShotZoom(root);
    var shown = (pageId() === "pod" && window.DEL_PODG) ? window.DEL_PODG.title() : pageId() === "home" ? centerName() : (document.querySelector(".v4-title") || {}).textContent || centerName();
    document.title = shown + " · DEL × SpeedX FAY";
  }
  document.addEventListener("touchstart", function () {}, { passive: true });
  document.addEventListener("DOMContentLoaded", draw);
})();

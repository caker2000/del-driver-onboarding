(function () {
  var LANGS = ["en", "es", "zh"];
  var KEY = "del-driver-lang";
  var WA = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path fill="#fff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var PATHS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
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
    chev: '<path d="m9 18 6-6-6-6"/>'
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
    draw();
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

  function bar() {
    var l = lang();
    return '<header class="v4-bar"><img class="v4-logo" src="assets/speedx-logo.svg" alt="SpeedX"><div class="v4-brand"><b>' + esc(centerName()) + '</b></div><div class="v4-lang" role="group">' +
      LANGS.map(function (code) {
        return '<button type="button" data-lang="' + code + '" aria-pressed="' + (code === l) + '">' + (code === "zh" ? "中" : code.toUpperCase()) + "</button>";
      }).join("") + "</div></header>";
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
      (wa ? '<a class="wa" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' + WA + "<span>" + esc(c.whatsapp || "WhatsApp") + "</span></a>" : "") +
      '<a class="apply" href="https://caker2000.github.io/del-driver-onboarding/" target="_blank" rel="noopener noreferrer"><span>' + esc(applyLabel()) + "</span></a></div>";
    var hours = '<section class="hours"><h2>' + esc(c.hoursTitle || "") + '</h2><div class="hour-row">' + slots.map(function (item, i) {
      return '<div class="hour"><div class="when">' + icon(i === 0 ? "sun" : "moon") + esc(item.label || "") + '</div><div class="time">' + esc(item.time || "") + "</div></div>";
    }).join("") + "</div></section>";
    var tiles = ["pickup.html", "pod.html", "returns.html", "finish.html"].map(function (href) {
      var card = cardBy(href) || {};
      return '<a class="tile" href="' + href + '">' + icon(GRID[href]) + "<b>" + esc(card.title || href) + "</b></a>";
    }).join("");
    var rows = ["schedule.html", "unable-to-finish.html", "missing.html"].map(function (href) {
      var card = cardBy(href) || {};
      return '<a href="' + href + '">' + icon(href === "schedule.html" ? "calendar" : "file") + '<div class="grow"><b>' + esc(displayTitle(href, card.title || "")) + "</b>" + (card.sub ? "<span>" + esc(card.sub) + "</span>" : "") + "</div>" + icon("chev") + "</a>";
    }).join("");
    var pol = { en: ["Policies & Safety", "Rules already on this site"], es: ["Políticas y seguridad", "Reglas que ya están en el sitio"], zh: ["规章与安全", "网站上已有的规矩"] }[lang()];
    rows += '<a href="policies.html">' + icon("file") + '<div class="grow"><b>' + esc(pol[0]) + "</b><span>" + esc(pol[1]) + "</span></div>" + icon("chev") + "</a>";
    return pair + notices("home") + hours + '<div class="grid4">' + tiles + '</div><div class="list">' + rows + '</div><div class="callout warn"><strong>' + esc(c.reminderTitle || "") + "</strong><br>" + esc(c.reminder || "") + "</div>";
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
  function shot(id, alt, badge) {
    var path = photoPath(id);
    if (!path) return "";
    return '<figure class="shot"><img src="' + esc(assetSrc(path)) + '" alt="' + esc(alt || "") + '">' + (badge ? "<figcaption>" + esc(badge) + "</figcaption>" : "") + "</figure>";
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
    return '<a class="wa-full" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' + WA + "<span>" + esc(C().whatsapp || "WhatsApp") + "</span></a>";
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
      ["attendance", titles[2], quote(hours) + quote(eight) + quote(schedule)],
      ["delivery", titles[3], many(found("pod", function (b) { return b.type === "step" || b.type === "banner" || b.type === "gallery"; }))],
      ["returns", titles[4], many(found("returns", function (b) { return b.type === "step" || b.type === "banner"; })) + many(found("unable-to-finish", function (b) { return b.type === "banner" || b.type === "step"; })) + quote(found("finish", function (b) { return b.type === "checks"; })[0])],
      ["penalties", titles[5], quote(fine65) + quote(eligibility) + quote(sheet) + many(found("returns", function (b) { return b.type === "banner"; }))],
      ["payment", titles[6], many(found("payment", function (b) { return b.type === "pay" || b.type === "list"; }))]
    ];
    var meta = ((window.DEL_V3 || window.DEL_V4 || {}).policyMeta) || {};
    var missing = { en: "Not set", es: "Sin definir", zh: "未设置" }[lang()];
    var vlabel = { en: "Version", es: "Versión", zh: "版本" }[lang()];
    var elabel = { en: "Effective date", es: "Fecha de vigencia", zh: "生效日期" }[lang()];
    return '<h1 class="v4-title">' + esc(titles[0]) + "</h1>" + sections.map(function (row, i) {
      var m = meta[row[0]] || {};
      return '<details class="fold"' + (i === 2 ? " open" : "") + "><summary>" + esc(row[1]) + icon("chev") + '</summary><div class="body"><p class="meta">' +
        esc(vlabel) + ": " + esc(m.version || missing) + ". " + esc(elabel) + ": " + esc(m.effective || missing) + '.</p><div class="quote">' + row[2] + "</div></div></details>";
    }).join("");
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
    return '<h1 class="v4-title">' + esc(headings[lang()] || headings.en) + "</h1>" + items.map(function (row) {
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
  function page() {
    var id = pageId();
    if (id === "home") return home();
    if (id === "policies") return policies();
    if (id === "faq") return faq();
    if (id === "exception") return exceptionForm();
    var p = (C().pages || {})[id];
    if (!p) return '<p class="prose">This page is missing from assets/content.js (' + esc(id) + ").</p>";
    var title = id === "schedule" ? weeklyName() : p.title;
    var head = '<h1 class="v4-title">' + esc(title) + "</h1>" + (p.lede ? '<p class="v4-lede">' + esc(p.lede) + "</p>" : "");
    if (id === "schedule") return head + '<div id="wa-root"></div><div class="rules">' + blocks(p.blocks) + "</div>";
    if (id === "payment") return head + timeline() + blocks(p.blocks);
    if (id === "pickup") return head + notices("pickup") + blocks(p.blocks);
    return head + blocks(p.blocks);
  }
  function draw() {
    var root = document.getElementById("app");
    if (!root) return;
    document.documentElement.lang = lang() === "zh" ? "zh-Hans" : lang();
    root.innerHTML = '<div class="v4 v4-frame">' + bar() + '<div class="v4-layout"><main class="v4-main">' + page() + "</main>" + nav() + "</div></div>";
    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    if (pageId() === "schedule" && window.DEL_AVAILABILITY) {
      window.DEL_AVAILABILITY.mount(document.getElementById("wa-root"), lang());
    }
    if (pageId() === "exception") bindException();
    var shown = pageId() === "home" ? centerName() : (document.querySelector(".v4-title") || {}).textContent || centerName();
    document.title = shown + " · DEL × SpeedX FAY";
  }
  document.addEventListener("DOMContentLoaded", draw);
})();

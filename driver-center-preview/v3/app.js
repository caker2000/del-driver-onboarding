/* Renders every page from assets/content.js and assets/config.js. */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var LANG_KEY = "del-driver-lang";

  if (!app) return;

  if (!window.DEL_CONFIG || !window.DEL_CONTENT) {
    app.textContent = "Missing assets/config.js or assets/content.js";
    return;
  }

  var lang = initLang();

  function initLang() {
    var params = new URLSearchParams(location.search);
    var q = params.get("lang");
    if (q) q = String(q).toLowerCase();
    if (q === "es" || q === "en" || q === "zh") {
      saveLang(q);
      return q;
    }
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "es" || saved === "en" || saved === "zh") return saved;
    } catch (err) { /* private mode */ }
    return "en";
  }

  function saveLang(value) {
    try { localStorage.setItem(LANG_KEY, value); } catch (err) { /* ignore */ }
  }

  function setLang(next) {
    if (next !== "en" && next !== "es" && next !== "zh") return;
    lang = next;
    saveLang(next);
    var url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    render();
  }

  function C() { return window.DEL_CONTENT[lang] || window.DEL_CONTENT.en; }
  function cfg() { return window.DEL_CONFIG; }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function rich(value) {
    var html = esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    var href = waHref((cfg().support || {}).whatsapp);
    if (!href) return html;
    ["WhatsApp Support", "Soporte de WhatsApp", "WhatsApp 客服"].forEach(function (phrase) {
      var safe = esc(phrase);
      html = html.split(safe).join(
        '<a class="wa-inline" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + safe + "</a>"
      );
    });
    return html;
  }

  function trim(value) {
    return String(value == null ? "" : value).trim();
  }

  var V3_PAGES = {
    "index.html": 1, "pickup.html": 1, "pod.html": 1, "returns.html": 1, "finish.html": 1,
    "schedule.html": 1, "payment.html": 1, "support.html": 1, "onboarding.html": 1,
    "unable-to-finish.html": 1, "missing.html": 1, "policies.html": 1, "faq.html": 1, "exception.html": 1
  };

  function assetSrc(path) {
    var raw = trim(path);
    if (!raw || /^https?:/i.test(raw) || raw.indexOf("../") === 0) return raw;
    return "../" + raw.replace(/^\//, "");
  }

  function localHref(href) {
    var raw = trim(href);
    if (!raw || /^(https?:|mailto:|tel:|sms:)/i.test(raw) || raw.indexOf("../") === 0) return raw;
    var file = raw.split("#")[0].split("?")[0];
    if (V3_PAGES[file]) return raw;
    return "../" + raw;
  }

  function weeklyName() {
    return { en: "Weekly Schedule", es: "Horario semanal", zh: "每周排班" }[lang] || "Weekly Schedule";
  }

  function displayTitle(href, title) {
    var file = trim(href).split("#")[0].split("?")[0];
    if (file === "schedule.html") return weeklyName();
    var map = {
      en: { "Schedule Your Pickup": "Weekly Schedule" },
      es: { "Programe su recolección": "Horario semanal" },
      zh: { "预约取货": "每周排班" }
    };
    var table = map[lang] || {};
    return table[title] || title;
  }

  function stepCfg(id) {
    var steps = cfg().steps || {};
    return steps[id] || {};
  }

  function youtubeId(url) {
    var raw = trim(url);
    if (!raw) return "";
    var match = raw.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{6,})/);
    if (match) return match[1];
    var query = raw.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
    return query ? query[1] : "";
  }

  function photoPath(id) {
    return trim(stepCfg(id).photo);
  }

  var svgAttr = 'viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  function waSvg(size) {
    var s = size || 28;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="12" fill="#25D366"/>' +
      '<path fill="#ffffff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>' +
      "</svg>";
  }

  var ICONS = {
    pickup: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M12 3.2 20 7.3v9.4L12 20.8 4 16.7V7.3L12 3.2Z"/><path d="M12 12.2 20 7.5M12 12.2 4 7.5M12 12.2v8.4"/></svg>'
    },
    returns: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M8.2 6.2A5 5 0 0 1 16 7.2"/><path d="M15.2 3.6v3.6h-3.4"/><path d="M4.5 10.2h15v8.2l-7.5 2.2-7.5-2.2v-8.2Z"/><path d="M4.5 13.4h15"/></svg>'
    },
    pod: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M4 8.2h3.1l1.5-2.2h6.8L16.9 8.2H20v9.6H4V8.2Z"/><circle cx="12" cy="13" r="2.7"/></svg>'
    },
    missing: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M3.8 8.2 12 4.2l8.2 4-8.2 4-8.2-4Z"/><path d="M3.8 8.2v7.6L12 19.8l8.2-4V8.2"/><path d="M12 12.2v7.6"/><path d="M16.2 6.2 19.5 4"/></svg>'
    },
    unable: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M3 8h10.5v7.2H3V8Z"/><path d="M13.5 11h3.4L20 13.6v1.6h-6.5"/><circle cx="6.6" cy="17.4" r="1.5"/><circle cx="16.4" cy="17.4" r="1.5"/></svg>'
    },
    payment: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2"/></svg>'
    },
    schedule: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2M8 13h3.2M8 16h6"/></svg>'
    },
    support: {
      bg: "transparent",
      fg: "#ffffff",
      svg: waSvg(48)
    },
    start: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2c.8-2.8 3.2-4.2 6.5-4.2s5.7 1.4 6.5 4.2"/></svg>'
    },
    signoff: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M7 4.5h8.2L19 8.2V19.5H7z"/><path d="M15 4.6V8.4h3.6"/><path d="M9 13.2h6M9 16.2h4"/></svg>'
    }
  };

  function chevron() {
    return '<span class="chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>';
  }

  function iconWrap(name) {
    var icon = ICONS[name] || ICONS.pickup;
    var style = icon.bg === "transparent" ? "" : ' style="background:' + icon.bg + ';color:' + icon.fg + '"';
    return '<span class="icon"' + style + ">" + icon.svg + "</span>";
  }

  function mediaHtml(id, label, mark, badge) {
    var path = photoPath(id);
    if (!path) return "";
    var img = '<img class="step-photo" src="' + esc(assetSrc(path)) + '" alt="' + esc(label || "") + '">';
    if (!mark && !badge) return img;
    var overlay = "";
    if (badge) overlay += '<span class="photo-badge">' + esc(badge) + "</span>";
    if (mark === "good") overlay += '<span class="mark mark-good" aria-hidden="true">✓</span>';
    return '<div class="shot">' + img + overlay + "</div>";
  }

  function videoHtml(id) {
    var raw = trim(stepCfg(id).video);
    if (!raw) return "";
    var yt = youtubeId(raw);
    if (!yt) return '<p class="video-bad">' + esc(C().videoBad) + "</p>";
    return '<div class="video" data-yt="' + esc(yt) + '">' +
      '<button type="button" class="video-play">' +
      '<span class="play-tri" aria-hidden="true"></span>' +
      "<span>" + esc(C().playVideo) + "</span></button></div>";
  }

  function diagramHtml() {
    var cols = [
      ["1–10", ["1", "2", "3", "10"]],
      ["11–20", ["11", "12", "13", "20"]],
      ["21–30", ["21", "22", "23", "30"]],
      null,
      ["91–100", ["91", "92", "93", "100"]]
    ];
    var html = '<figure class="diagram"><figcaption class="diagram-title">' + esc(C().diagramTitle) + "</figcaption>";
    html += '<div class="cols" role="img" aria-label="' + esc(C().diagramAria) + '">';
    cols.forEach(function (col) {
      if (!col) {
        html += '<div class="col-gap" aria-hidden="true">…</div>';
        return;
      }
      html += '<div class="col" aria-hidden="true"><span class="col-range">' + col[0] + "</span>";
      col[1].forEach(function (n, index) {
        if (index === 3) {
          html += '<div class="dots">⋮</div><div class="cell cell-last">' + n + "</div>";
        } else {
          html += '<div class="cell">' + n + "</div>";
        }
      });
      html += "</div>";
    });
    html += "</div>";
    html += '<p class="diagram-note">' + esc(C().diagramNote) + "</p></figure>";
    return html;
  }

  function kicker(block) {
    if (block.title) return block.title;
    var tone = block.tone;
    if (tone === "important") return C().mostImportant;
    if (tone === "fine") return C().fineLabel;
    if (tone === "safety") return C().safetyLabel;
    return "";
  }

  function renderBanner(block) {
    var tone = block.tone || "info";
    var kick = kicker(block);
    return '<aside class="banner banner-' + esc(tone) + '">' +
      (kick ? '<p class="kicker">' + esc(kick) + "</p>" : "") +
      '<p class="banner-text">' + rich(block.text) + "</p></aside>";
  }

  function stepNumHtml(block, index, total) {
    if (block && block.heading) return '<p class="step-heading">' + esc(block.heading) + "</p>";
    if (!index || !total || total < 2) return "";
    var label = String(C().stepLabel || "Step {i} / {n}")
      .replace("{i}", String(index))
      .replace("{n}", String(total));
    return '<p class="step-num">' + esc(label) + "</p>";
  }

  function renderStep(block, index, total) {
    var tone = block.tone || "";
    var cls = "step step-row" + (tone ? " step-" + tone : "") + (index === total ? " is-last" : "");
    var shorts = C().stepShort || {};
    var title = block.heading || block.short || shorts[block.id] || "";
    var diagram = block.diagram ? diagramHtml() : "";
    var hasPhoto = !!photoPath(block.id);
    var media = hasPhoto ? mediaHtml(block.id, block.photo || "", block.mark, block.badge) : "";
    var kick = tone ? kicker(block) : "";
    return '<article class="' + cls + '">' +
      '<div class="step-index" aria-hidden="true">' + index + "</div>" +
      '<div class="step-copy">' +
      (kick ? '<p class="kicker">' + esc(kick) + "</p>" : "") +
      (title ? '<p class="step-title">' + esc(title) + "</p>" : "") +
      '<p class="step-text">' + rich(block.text) + "</p>" +
      diagram + videoHtml(block.id) + media +
      "</div></article>";
  }

  function renderGallery(block) {
    var items = (block.items || []).map(function (item) {
      return '<figure class="bad-shot">' +
        '<div class="bad-frame">' +
        '<img src="' + esc(assetSrc(item.src)) + '" alt="' + esc(item.text) + '" loading="lazy">' +
        '<span class="mark mark-bad" aria-hidden="true">✕</span></div>' +
        "<figcaption>" + esc(item.text) + "</figcaption></figure>";
    }).join("");
    return '<section class="bad-grid">' +
      "<h2>" + esc(block.title || "") + "</h2>" +
      (block.note ? "<p>" + rich(block.note) + "</p>" : "") +
      '<div class="bad-grid-items">' + items + "</div></section>";
  }

  function renderList(block, checks) {
    var tone = block.tone || "info";
    var items = block.items || [];
    var lis = items.map(function (item, index) {
      if (checks) {
        return '<li class="check-row"><span class="tick" aria-hidden="true">✓</span><span>' + rich(item) + "</span></li>";
      }
      if (block.type === "ol") {
        return '<li class="ol-row"><span class="num" aria-hidden="true">' + (index + 1) + "</span><span>" + rich(item) + "</span></li>";
      }
      return "<li>" + rich(item) + "</li>";
    }).join("");
    var tag = "ul";
    return '<section class="panel panel-' + esc(tone) + '">' +
      (block.title ? "<h2>" + esc(block.title) + "</h2>" : "") +
      "<" + tag + ">" + lis + "</" + tag + "></section>";
  }

  function renderHours(block) {
    var cards = (block.items || []).map(function (item, index) {
      var kind = item.kind || (index === 0 ? "morning" : "evening");
      return '<article class="hour-card hour-card-' + esc(kind) + '">' +
        '<p class="hour-label">' + esc(item.label) + "</p>" +
        '<p class="hour-time">' + rich(item.time) + "</p>" +
        '<p class="hour-line">' + rich(item.text) + "</p></article>";
    }).join("");
    return '<div class="hours">' + cards + "</div>";
  }

  function renderLinks(block) {
    var cards = (block.items || []).map(function (item) {
      return '<a class="home-card" href="' + esc(localHref(item.href)) + '">' +
        '<span class="home-card-text"><span class="home-card-title">' + esc(displayTitle(item.href, item.title)) + "</span>" +
        (item.sub ? '<span class="home-card-sub">' + esc(item.sub) + "</span>" : "") +
        "</span>" + chevron() + "</a>";
    }).join("");
    return '<nav class="also" aria-label="' + esc(block.title || C().alsoSee) + '">' +
      "<h2>" + esc(block.title || C().alsoSee) + "</h2>" +
      '<div class="also-list">' + cards + "</div></nav>";
  }

  function phoneHref(value) {
    var tel = trim(value).replace(/[^\d+]/g, "");
    if (tel.replace(/\D/g, "").length < 7) return "";
    return "tel:" + tel;
  }

  function smsHref(value) {
    var tel = trim(value).replace(/[^\d+]/g, "");
    if (tel.replace(/\D/g, "").length < 7) return "";
    return "sms:" + tel;
  }

  function waHref(value) {
    var raw = trim(value);
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    var digits = raw.replace(/\D/g, "");
    if (digits.length < 8) return "";
    return "https://wa.me/" + digits;
  }

  function contactButton(href, label, detail, external, wa) {
    var extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    var cls = "contact-btn" + (wa ? " contact-btn-wa" : "");
    var icon = wa ? waSvg(40) : ICONS.support.svg;
    return '<a class="' + cls + '" href="' + esc(href) + '"' + extra + ">" +
      '<span class="contact-ico" aria-hidden="true">' + icon + "</span>" +
      "<span><strong>" + esc(label) + "</strong><small>" + esc(detail) + "</small></span></a>";
  }

  function contactBlock() {
    var support = cfg().support || {};
    var phone = phoneHref(support.phone);
    var wa = waHref(support.whatsapp);
    var sms = smsHref(support.sms);
    var html = "";
    if (phone) html += contactButton(phone, C().call, trim(support.phone), false);
    if (wa) html += contactButton(wa, C().whatsapp, "wa.me/15558754974", true, true);
    if (sms) html += contactButton(sms, C().textMsg, trim(support.sms), false);
    if (!html) {
      return '<section class="panel panel-info"><p>' + esc(C().askManager) + "</p></section>";
    }
    return html;
  }

  function paydayBlock() {
    var payday = cfg().payday || {};
    var text = trim(payday[lang]);
    if (!text) return "";
    return '<section class="panel panel-info"><h2>' + esc(C().paydayHeading) + "</h2><p>" + rich(text) + "</p></section>";
  }

  function paymentUrl() {
    return lang === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
  }

  function bankButton(extraClass) {
    var url = paymentUrl();
    var cls = "btn btn-secondary" + (extraClass ? " " + extraClass : "");
    return '<a class="' + cls + '" href="' + esc(url) + '">' + esc(C().openForm) + "</a>";
  }

  function payBlock(block) {
    var url = paymentUrl();
    var pretty = esc(url).replace(/([/?])/g, "$1<wbr>");
    return '<p class="prose">' + rich(block.text) + "</p>" +
      bankButton() +
      '<p class="url-note">' + pretty + "</p>" +
      (block.note ? '<p class="prose">' + rich(block.note) + "</p>" : "") +
      paydayBlock();
  }

  function bankBlock() {
    return '<p class="prose">' + esc(C().bankStep) + "</p>" + bankButton();
  }

  function renderBlock(block) {
    if (!block || !block.type) return "";
    if (block.type === "banner") return renderBanner(block);
    if (block.type === "step") return renderStep(block);
    if (block.type === "list" || block.type === "checks" || block.type === "ol") return renderList(block, block.type === "checks");
    if (block.type === "links") return renderLinks(block);
    if (block.type === "contact") return contactBlock();
    if (block.type === "pay") return payBlock(block);
    if (block.type === "prose") return '<p class="prose">' + rich(block.text) + "</p>";
    if (block.type === "gallery") return renderGallery(block);
    if (block.type === "hours") return renderHours(block);
    if (block.type === "bank") return bankBlock();
    return "";
  }

  function renderBlocks(blocks) {
    var list = blocks || [];
    var total = 0;
    list.forEach(function (block) {
      if (block && block.type === "step") total += 1;
    });
    var index = 0;
    return list.map(function (block) {
      if (block && block.type === "step") {
        index += 1;
        return renderStep(block, index, total);
      }
      return renderBlock(block);
    }).join("");
  }

  function langBar() {
    function btn(code, shortName, fullName) {
      var on = lang === code;
      return '<button type="button" class="lang' + (on ? " is-on" : "") + '" data-set-lang="' + code + '" aria-label="' + esc(fullName) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        shortName + "</button>";
    }
    return '<div class="lang-bar" role="group" aria-label="' + esc(C().langLabel) + '">' +
      btn("en", "EN", "English") + btn("es", "ES", "Español") + btn("zh", "中", "中文") + "</div>";
  }

  function header(isHome) {
    var dict = C();
    var inner = '<span class="brand-logo-wrap"><img class="brand-logo" src="../assets/speedx-logo.svg" alt="SpeedX" width="72" height="16"></span>' +
      '<span class="brand-center">' + esc(dict.center) + "</span>";
    var brand = isHome
      ? '<h1 class="brand">' + inner + "</h1>"
      : '<a class="brand" href="index.html">' + inner + "</a>";
    return '<header class="site-header">' + brand + langBar() + "</header>";
  }

  function waHomeCard() {
    var href = waHref((cfg().support || {}).whatsapp);
    if (!href) return "";
    return contactButton(href, C().whatsapp, "wa.me/15558754974", true, true);
  }

  function bankQuietLink() {
    return '<p class="bank-quiet"><a href="' + esc(paymentUrl()) + '">' + esc(C().openForm) + "</a></p>";
  }

  function cardByHref(href) {
    var cards = (C().home && C().home.cards) || [];
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].href === href) return cards[i];
    }
    return null;
  }

  function hoursCard() {
    var page = (C().pages || {}).pickup || {};
    var blocks = page.blocks || [];
    var hours = null;
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i] && blocks[i].type === "hours") hours = blocks[i];
    }
    if (!hours) return "";
    var rows = (hours.items || []).map(function (item) {
      return '<div class="hours-row"><span>' + esc(item.label) + "</span><strong>" + esc(item.time) + "</strong></div>";
    }).join("");
    return '<section class="home-block"><h2>' + esc(C().hoursTitle) + "</h2>" +
      '<div class="hours-card">' + rows + "</div></section>";
  }

  function tileHtml(card) {
    if (!card) return "";
    return '<a class="quick-tile" href="' + esc(localHref(card.href)) + '">' +
      iconWrap(card.icon) +
      '<span class="quick-title">' + esc(displayTitle(card.href, card.title)) + "</span>" +
      '<span class="quick-sub">' + esc(card.sub) + "</span></a>";
  }

  function listRow(card) {
    if (!card) return "";
    var waCard = card.icon === "support" ? " home-card-wa" : "";
    return '<a class="home-card' + waCard + '" href="' + esc(localHref(card.href)) + '">' +
      iconWrap(card.icon) +
      '<span class="home-card-text"><span class="home-card-title">' + esc(displayTitle(card.href, card.title)) + "</span>" +
      '<span class="home-card-sub">' + esc(card.sub) + "</span></span>" +
      chevron() + "</a>";
  }

  function extraRow(href, title, sub) {
    return '<a class="home-card" href="' + esc(localHref(href)) + '">' +
      '<span class="home-card-text"><span class="home-card-title">' + esc(title) + "</span>" +
      (sub ? '<span class="home-card-sub">' + esc(sub) + "</span>" : "") +
      "</span>" + chevron() + "</a>";
  }

  function extraNav() {
    var copy = {
      en: [
        ["policies.html", "Policies & Safety", "Rules already on this site"],
        ["faq.html", "FAQ", "Answers from the current pages"],
        ["exception.html", "Exception report", "Opens a WhatsApp message"]
      ],
      es: [
        ["policies.html", "Políticas y seguridad", "Reglas que ya están en el sitio"],
        ["faq.html", "Preguntas frecuentes", "Respuestas de las páginas actuales"],
        ["exception.html", "Reporte de excepción", "Abre un mensaje de WhatsApp"]
      ],
      zh: [
        ["policies.html", "规章与安全", "网站上已有的规矩"],
        ["faq.html", "常见问题", "答案来自现有页面"],
        ["exception.html", "异常上报", "打开一条 WhatsApp 消息"]
      ]
    };
    return (copy[lang] || copy.en).map(function (row) {
      return extraRow(row[0], row[1], row[2]);
    }).join("");
  }

  function applyButton() {
    var label = {
      en: "Fill the onboarding application",
      es: "Llenar la solicitud de ingreso",
      zh: "填写入职申请表"
    }[lang];
    return '<a class="btn" href="https://is.gd/AKMsfH" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>";
  }

  function renderHome() {
    var quick = ["pickup.html", "pod.html", "returns.html", "finish.html"];
    var rest = ["schedule.html", "onboarding.html", "unable-to-finish.html", "missing.html", "payment.html", "support.html"];
    var tiles = quick.map(function (href) { return tileHtml(cardByHref(href)); }).join("");
    var rows = rest.map(function (href) {
      var row = listRow(cardByHref(href));
      if (href === "onboarding.html") row += applyButton();
      return row;
    }).join("") + extraNav();
    return announcementsHtml("home") + waHomeCard() +
      hoursCard() +
      '<section class="home-block"><h2>' + esc(C().quickTitle) + "</h2>" +
      '<nav class="quick-grid" aria-label="' + esc(C().quickTitle) + '">' + tiles + "</nav></section>" +
      '<nav class="home-list">' + rows + "</nav>" +
      '<section class="home-block"><h2 class="reminder-label">' + esc(C().reminderTitle) + "</h2>" +
      '<p class="reminder">' + esc(C().reminder) + "</p></section>" +
      bankQuietLink();
  }

  function weekSlot(slot) {
    slot = slot || {};
    var url = String(slot.url || "").trim();
    if (!/^https:\/\//i.test(url)) url = "";
    return { url: url, label: String(slot.label || "").trim() };
  }

  function weekButton(slot, title) {
    var data = weekSlot(slot);
    var name = "<strong>" + esc(title) + "</strong>";
    var range = data.label ? '<span class="week-range">' + esc(data.label) + "</span>" : "";
    if (!data.url) {
      return '<div class="week-btn is-closed">' + name + range +
        "<p>" + rich(C().weekClosed) + "</p></div>";
    }
    return '<a class="week-btn" href="' + esc(data.url) + '" target="_blank" rel="noopener noreferrer">' +
      name + range + "</a>";
  }

  function scheduleFormsHtml() {
    if ((document.body.getAttribute("data-page") || "") !== "schedule") return "";
    var links = window.DEL_SCHEDULE_LINKS || {};
    var deadline = scheduleDeadlineHtml();
    return '<section class="week-forms" aria-label="' + esc(weeklyName()) + '">' +
      deadline +
      weekButton(links.thisWeek, C().thisWeek) +
      weekButton(links.nextWeek, C().nextWeek) +
      "</section>";
  }

  function renderPage(page) {
    var pageId = document.body.getAttribute("data-page") || "";
    var title = pageId === "schedule" ? weeklyName() : page.title;
    var blocks = renderBlocks(page.blocks);
    var lead = page.lede ? '<p class="lede">' + esc(page.lede) + "</p>" : "";
    return '<a class="back" href="index.html">‹ ' + esc(C().back) + "</a>" +
      '<div class="page-intro"><h1>' + esc(title) + "</h1>" +
      lead +
      "</div>" + (pageId === "onboarding" ? applyButton() : "") +
      (pageId === "pickup" ? announcementsHtml("pickup") : "") +
      (pageId === "payment" ? payEstimateHtml() : "") +
      scheduleFormsHtml() + blocks + pager();
  }

  function pager() {
    var flow = ["schedule", "pickup", "pod", "finish", "unable-to-finish", "returns", "missing", "payment", "support"];
    var pageId = document.body.getAttribute("data-page") || "";
    var index = flow.indexOf(pageId);
    var label = esc(C().pagerLabel);
    if (index < 0) {
      return '<nav class="pager" aria-label="' + label + '">' +
        '<a class="pager-btn pager-next" href="index.html">' + esc(C().back) + "</a></nav>";
    }
    var prev = index === 0 ? "index.html" : flow[index - 1] + ".html";
    var html = '<nav class="pager" aria-label="' + label + '">' +
      '<a class="pager-btn pager-back" href="' + esc(localHref(prev)) + '">' + esc(C().backBtn) + "</a>";
    if (index < flow.length - 1) {
      html += '<a class="pager-btn pager-next" href="' + esc(localHref(flow[index + 1] + ".html")) + '">' + esc(C().nextBtn) + "</a>";
    } else {
      html += '<a class="pager-btn pager-next" href="index.html">' + esc(C().back) + "</a>";
    }
    return html + "</nav>";
  }

  function tabIcon(name) {
    var paths = {
      home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"/>',
      guide: '<path d="M6 4.5h9.2L19 8.2V19.5H6z"/><path d="M15 4.6V8.4h3.6M8.5 12.5h7M8.5 16h5"/>',
      schedule: '<rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2"/>',
      payment: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
      support: '<path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><path d="M4 13.2h3.2v5.2H4zM16.8 13.2H20v5.2h-3.2z"/>'
    };
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || "") + "</svg>";
  }

  function tabBar(pageId) {
    function tab(href, id, label, icon) {
      var on = id === "schedule" ? pageId === "schedule" :
        id === "payment" ? pageId === "payment" :
        id === "support" ? pageId === "support" :
        pageId !== "schedule" && pageId !== "payment" && pageId !== "support";
      return '<a class="tab' + (on ? " is-on" : "") + '" href="' + href + '">' +
        tabIcon(icon) + "<span>" + esc(label) + "</span></a>";
    }
    var payLabel = { en: "Payment", es: "Pago", zh: "工资" }[lang] || "Payment";
    return '<nav class="tabbar" aria-label="' + esc(C().pagerLabel) + '">' +
      tab("index.html", "home", C().back, "home") +
      tab("schedule.html", "schedule", weeklyName(), "schedule") +
      tab("payment.html", "payment", payLabel, "payment") +
      tab("support.html", "support", C().navSupport, "support") +
      "</nav>";
  }

  function footerHtml(dict) {
    var href = waHref((cfg().support || {}).whatsapp);
    var wa = href
      ? '<a class="footer-wa" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + waSvg(18) + "<span>" + esc(dict.waFooter) + "</span></a>"
      : "";
    return '<footer class="footer">' + wa + "<p>" + esc(dict.footer) + "</p></footer>";
  }

  function v3cfg() { return window.DEL_V3 || {}; }

  function scheduleDeadlineHtml() {
    var all = (v3cfg().scheduleDeadline) || {};
    var text = trim(all[lang] || all.en || "");
    if (!text) return "";
    return '<p class="lede">' + rich(text) + "</p>";
  }

  function activeAnnouncements(where) {
    var list = window.DEL_ANNOUNCEMENTS || [];
    var now = Date.now();
    return list.filter(function (item) {
      if (!item || !item.startsAt || !item.expiresAt) return false;
      var start = Date.parse(item.startsAt);
      var end = Date.parse(item.expiresAt);
      if (isNaN(start) || isNaN(end) || now < start || now >= end) return false;
      if (where === "pickup") {
        return item.type === "hours" || item.type === "truck-delay" || item.type === "pickup-cancelled";
      }
      return true;
    });
  }

  function announcementsHtml(where) {
    var items = activeAnnouncements(where);
    if (!items.length) return "";
    return items.map(function (item) {
      var title = (item.title && (item.title[lang] || item.title.en)) || "";
      var body = (item.body && (item.body[lang] || item.body.en)) || "";
      if (!title && !body) return "";
      return '<section class="panel panel-info v3-note"><h2>' + esc(title) + "</h2><p>" + rich(body) + "</p></section>";
    }).join("");
  }

  function nyParts(date) {
    var parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric", month: "2-digit", day: "2-digit", weekday: "short"
    }).formatToParts(date).forEach(function (part) { parts[part.type] = part.value; });
    return { y: +parts.year, m: +parts.month, d: +parts.day, w: parts.weekday };
  }

  function addYmd(ymd, days) {
    var dt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d, 17, 0, 0));
    dt.setUTCDate(dt.getUTCDate() + days);
    return nyParts(dt);
  }

  function fmtYmd(ymd) {
    var dt = new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d, 17, 0, 0));
    var loc = lang === "zh" ? "zh-CN" : (lang === "es" ? "es" : "en-US");
    return new Intl.DateTimeFormat(loc, { timeZone: "UTC", month: "short", day: "numeric", weekday: "short" }).format(dt);
  }

  function payEstimateHtml() {
    var weekMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var today = nyParts(new Date());
    var back = (weekMap[today.w] - 6 + 7) % 7;
    var start = addYmd(today, -back);
    var end = addYmd(start, 6);
    var pay = addYmd(end, 7);
    var depA = addYmd(pay, 3);
    var depB = addYmd(pay, 5);
    var copy = {
      en: {
        h: "Estimate from the NET 7 schedule",
        w: "Current work week",
        p: "Payment initiated",
        d: "Expected deposit window",
        note: "Estimate only, using the schedule already on this page: Saturday–Friday work week, DEL Finance initiates payment the following Friday, and the deposit usually arrives Monday–Wednesday after that. This is not your actual payment status."
      },
      es: {
        h: "Estimación según el horario NET 7",
        w: "Semana de trabajo actual",
        p: "Inicio del pago",
        d: "Ventana estimada del depósito",
        note: "Solo una estimación, según el horario que ya está en esta página: semana de sábado a viernes, Finanzas de DEL inicia el pago el viernes siguiente, y el depósito suele llegar de lunes a miércoles después de eso. No es el estado real de su pago."
      },
      zh: {
        h: "按 NET 7 规则估算",
        w: "当前工作周",
        p: "发起付款",
        d: "预计到账区间",
        note: "这只是估算，依据本页已有的规则：工作周为周六到周五，DEL 财务在接下来的周五发起付款，钱通常在那之后的周一到周三到账。这不是您的实际工资状态。"
      }
    };
    var t = copy[lang] || copy.en;
    return '<section class="panel panel-info v3-note"><h2>' + esc(t.h) + "</h2>" +
      '<p><strong>' + esc(t.w) + "</strong><br>" + esc(fmtYmd(start) + " – " + fmtYmd(end)) + "</p>" +
      '<p><strong>' + esc(t.p) + "</strong><br>" + esc(fmtYmd(pay)) + "</p>" +
      '<p><strong>' + esc(t.d) + "</strong><br>" + esc(fmtYmd(depA) + " – " + fmtYmd(depB)) + "</p>" +
      "<p>" + esc(t.note) + "</p></section>";
  }

  function policyMeta(id) {
    var all = (v3cfg().policyMeta) || {};
    var row = all[id] || {};
    var missing = { en: "Not set", es: "Sin definir", zh: "未设置" }[lang];
    var version = trim(row.version) || missing;
    var effective = trim(row.effective) || missing;
    var label = { en: "Version", es: "Versión", zh: "版本" }[lang];
    var when = { en: "Effective date", es: "Fecha de vigencia", zh: "生效日期" }[lang];
    return '<p class="policy-meta">' + esc(label) + ": " + esc(version) + ". " + esc(when) + ": " + esc(effective) + ".</p>";
  }

  function findBlocks(pageId, pred) {
    var blocks = ((C().pages[pageId] || {}).blocks) || [];
    return blocks.filter(pred);
  }

  function quoteBlock(block) {
    if (!block) return "";
    if (block.type === "banner" || block.type === "prose") return "<p>" + rich(block.text) + "</p>";
    if (block.type === "hours") {
      return (block.items || []).map(function (item) {
        return "<p><strong>" + esc(item.label) + " · " + esc(item.time) + "</strong><br>" + rich(item.text) + "</p>";
      }).join("");
    }
    if (block.items) {
      return "<ul>" + block.items.map(function (item) {
        if (typeof item === "string") return "<li>" + rich(item) + "</li>";
        return "<li>" + esc(item.text || item.title || "") + "</li>";
      }).join("") + "</ul>";
    }
    if (block.text) return "<p>" + rich(block.text) + "</p>";
    return "";
  }

  function policySection(id, title, html) {
    return '<section class="panel panel-info v3-note"><h2>' + esc(title) + "</h2>" + policyMeta(id) + html + "</section>";
  }

  function renderPolicies() {
    var titles = {
      en: ["Policies & Safety", "Warehouse Rules", "Attendance", "Delivery Standards", "Return Policies", "Penalties & Appeals", "Payment Terms"],
      es: ["Políticas y seguridad", "Reglas del almacén", "Asistencia", "Normas de entrega", "Políticas de devolución", "Multas y apelaciones", "Condiciones de pago"],
      zh: ["规章与安全", "仓库规则", "出勤", "派送标准", "退货规则", "罚款与申诉", "工资条款"]
    };
    var t = titles[lang] || titles.en;
    var pickup = findBlocks("pickup", function () { return true; });
    var safety = pickup.filter(function (b) { return b.type === "list" && b.tone === "safety"; })[0];
    var hours = pickup.filter(function (b) { return b.type === "hours"; })[0];
    var eight = pickup.filter(function (b) { return b.type === "banner" && b.tone === "important" && /8:00|8：00/.test(b.text || ""); })[0];
    var fine65 = pickup.filter(function (b) { return b.type === "banner" && /\$65/.test(b.text || ""); })[0];
    var eligibility = pickup.filter(function (b) { return b.type === "banner" && b.tone === "fine"; })[0];
    var sheet = pickup.filter(function (b) { return b.type === "banner" && b.tone === "important" && !/\$65/.test(b.text || "") && !/8:00|8：00/.test(b.text || ""); })[0];
    var schedule = ((C().pages.schedule || {}).blocks || [])[0];
    var pod = findBlocks("pod", function (b) { return b.type === "step" || b.type === "banner" || b.type === "gallery"; });
    var returns = findBlocks("returns", function (b) { return b.type === "step" || b.type === "banner"; });
    var unable = findBlocks("unable-to-finish", function (b) { return b.type === "banner" || b.type === "step"; });
    var finish = findBlocks("finish", function (b) { return b.type === "checks"; })[0];
    var pay = findBlocks("payment", function (b) { return b.type === "pay" || b.type === "list"; });
    function many(list) { return (list || []).map(quoteBlock).join(""); }
    var html = '<a class="back" href="index.html">‹ ' + esc(C().back) + "</a>" +
      '<div class="page-intro"><h1>' + esc(t[0]) + "</h1></div>" +
      policySection("warehouse", t[1], quoteBlock(safety) + quoteBlock(findBlocks("onboarding", function (b) { return b.type === "step"; })[0])) +
      policySection("attendance", t[2], quoteBlock(hours) + quoteBlock(eight) + quoteBlock(schedule)) +
      policySection("delivery", t[3], many(pod)) +
      policySection("returns", t[4], many(returns) + many(unable) + quoteBlock(finish)) +
      policySection("penalties", t[5], quoteBlock(fine65) + quoteBlock(eligibility) + quoteBlock(sheet) + many(returns.filter(function (b) { return b.type === "banner"; }))) +
      policySection("payment", t[6], many(pay));
    return html;
  }

  function renderFaq() {
    var headings = { en: "FAQ", es: "Preguntas frecuentes", zh: "常见问题" };
    function blocksOf(id) { return ((C().pages[id] || {}).blocks) || []; }
    var items = [
      ["pickup.html", { en: "When does pickup stop in the morning?", es: "¿A qué hora termina la recolección de la mañana?", zh: "早上取货几点截止？" }, quoteBlock(blocksOf("pickup")[0])],
      ["pickup.html", { en: "What are the evening pickup hours?", es: "¿Cuál es el horario de recolección de la tarde?", zh: "晚上取货是几点？" }, quoteBlock(blocksOf("pickup")[1])],
      ["pickup.html", { en: "Do I tap Optimize?", es: "¿Debo tocar Optimize?", zh: "要不要点优化（Optimize）？" }, quoteBlock(blocksOf("pickup").filter(function (b) { return b && b.id === "pickup-optimize"; })[0])],
      ["returns.html", { en: "How long do I have to return a package, and can I appeal?", es: "¿Cuánto tiempo tengo para devolver un paquete, y puedo apelar?", zh: "包裹要在多长时间内退回，可以申诉吗？" }, quoteBlock(blocksOf("returns").filter(function (b) { return b && b.type === "banner" && /\$65/.test(b.text || ""); })[0])],
      ["unable-to-finish.html", { en: "What if I cannot finish by 10 PM?", es: "¿Qué hago si no termino antes de las 10 p. m.?", zh: "晚上 10 点前做不完怎么办？" }, quoteBlock(blocksOf("unable-to-finish")[0])],
      ["payment.html", { en: "When do I get paid?", es: "¿Cuándo me pagan?", zh: "什么时候发工资？" }, quoteBlock(blocksOf("payment").filter(function (b) { return b && b.type === "list"; })[0])],
      ["schedule.html", { en: "When is the weekly form sent?", es: "¿Cuándo envían el formulario semanal?", zh: "每周的表什么时候发？" }, quoteBlock(blocksOf("schedule")[0])]
    ];
    var html = items.map(function (row) {
      if (!row[2]) return "";
      var page = row[0].replace(".html", "");
      return '<section class="panel panel-info v3-note"><h2>' + esc(row[1][lang] || row[1].en) + "</h2>" +
        row[2] + '<p><a href="' + esc(localHref(row[0])) + '">' + esc(displayTitle(row[0], (C().pages[page] || {}).title || "")) + "</a></p></section>";
    }).join("");
    var unanswered = {
      en: "Not answered here, because the site does not say: the weekly form deadline, a warehouse street address, an SMS number, or the exact day inside the Monday–Wednesday deposit window.",
      es: "Aquí no se responde, porque el sitio no lo dice: la fecha límite del formulario semanal, la dirección del almacén, un número de SMS, ni el día exacto dentro de la ventana de lunes a miércoles.",
      zh: "这里不回答，因为网站没有写：每周表格的截止时间、仓库街道地址、短信号码，以及周一到周三到账区间里的具体哪一天。"
    };
    return '<a class="back" href="index.html">‹ ' + esc(C().back) + "</a>" +
      '<div class="page-intro"><h1>' + esc(headings[lang] || headings.en) + "</h1></div>" +
      html + '<section class="panel panel-info v3-note"><p>' + esc(unanswered[lang] || unanswered.en) + "</p></section>";
  }

  function renderException() {
    var copy = {
      en: {
        h: "Exception report",
        name: "Driver name",
        id: "Driver ID",
        route: "Route",
        count: "Remaining packages",
        reason: "Reason",
        other: "Other detail",
        send: "Open WhatsApp",
        reasons: ["I cannot finish by 10:00 PM", "No access", "Damaged package", "This package is not mine", "DNR", "Suspect stolen", "Other"]
      },
      es: {
        h: "Reporte de excepción",
        name: "Nombre del conductor",
        id: "ID del conductor",
        route: "Ruta",
        count: "Paquetes que quedan",
        reason: "Motivo",
        other: "Otro detalle",
        send: "Abrir WhatsApp",
        reasons: ["No puedo terminar antes de las 10:00 p. m.", "Sin acceso", "Paquete dañado", "Este paquete no es mío", "DNR", "Suspect stolen", "Otro"]
      },
      zh: {
        h: "异常上报",
        name: "司机姓名",
        id: "司机编号",
        route: "路线",
        count: "剩余包裹数量",
        reason: "原因",
        other: "其他说明",
        send: "打开 WhatsApp",
        reasons: ["晚上 10:00 前做不完", "无法进入", "包裹破损", "这个包裹不是我的", "DNR", "Suspect stolen", "其他"]
      }
    };
    var t = copy[lang] || copy.en;
    var options = t.reasons.map(function (reason) {
      return '<option value="' + esc(reason) + '">' + esc(reason) + "</option>";
    }).join("");
    var href = waHref((cfg().support || {}).whatsapp);
    var button = href
      ? '<a class="btn" id="exception-send" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(t.send) + "</a>"
      : "";
    return '<a class="back" href="index.html">‹ ' + esc(C().back) + "</a>" +
      '<div class="page-intro"><h1>' + esc(t.h) + "</h1></div>" +
      '<form class="v3-form" id="exception-form">' +
      "<label>" + esc(t.name) + '<input name="name" required></label>' +
      "<label>" + esc(t.id) + '<input name="id" required></label>' +
      "<label>" + esc(t.route) + '<input name="route" required></label>' +
      "<label>" + esc(t.count) + '<input name="count" inputmode="numeric" required></label>' +
      "<label>" + esc(t.reason) + '<select name="reason">' + options + "</select></label>" +
      "<label>" + esc(t.other) + '<input name="other"></label>' +
      button + "</form>";
  }

  function render() {
    var y = window.scrollY || 0;
    var pageId = document.body.getAttribute("data-page") || "home";
    var dict = C();
    document.documentElement.lang = lang === "es" ? "es" : (lang === "zh" ? "zh-Hans" : "en");
    var isHome = pageId === "home";
    var page = isHome ? dict.home : (dict.pages && dict.pages[pageId]);
    var main;
    if (pageId === "policies") {
      main = renderPolicies();
      document.title = "Policies · DEL × SpeedX FAY";
    } else if (pageId === "faq") {
      main = renderFaq();
      document.title = "FAQ · DEL × SpeedX FAY";
    } else if (pageId === "exception") {
      main = renderException();
      document.title = "Exception · DEL × SpeedX FAY";
      setTimeout(bindException, 0);
    } else if (!page) {
      main = '<p class="prose">This page is missing from assets/content.js (' + esc(pageId) + ").</p>";
      document.title = "DEL × SpeedX FAY";
    } else if (isHome) {
      main = renderHome();
      document.title = dict.center + " · DEL × SpeedX";
    } else {
      main = renderPage(page);
      var shown = pageId === "schedule" ? weeklyName() : page.title;
      document.title = shown + " · DEL × SpeedX FAY";
    }
    app.innerHTML = header(isHome) + "<main>" + main + "</main>" + footerHtml(dict) + tabBar(pageId);
    if (y) window.scrollTo(0, y);
  }

  function bindException() {
    var form = document.getElementById("exception-form");
    var link = document.getElementById("exception-send");
    var base = waHref((cfg().support || {}).whatsapp);
    if (!form || !link || !base) return;
    function update() {
      var data = new FormData(form);
      var lines = [
        "SpeedX-FAY driver",
        "My full name is : " + (data.get("name") || ""),
        "Driver ID: " + (data.get("id") || ""),
        "Route: " + (data.get("route") || ""),
        "Remaining packages: " + (data.get("count") || ""),
        "Reason: " + (data.get("reason") || ""),
        "Other: " + (data.get("other") || "")
      ];
      var url = new URL(base);
      url.searchParams.set("text", lines.join("\n"));
      link.href = url.toString();
    }
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
  }

  app.addEventListener("click", function (event) {
    var langBtn = event.target.closest("[data-set-lang]");
    if (langBtn) {
      event.preventDefault();
      setLang(langBtn.getAttribute("data-set-lang"));
      return;
    }
    var play = event.target.closest(".video-play");
    if (!play) return;
    var box = play.closest(".video");
    if (!box) return;
    var id = box.getAttribute("data-yt");
    if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) return;
    box.innerHTML = '<div class="video-frame"><iframe title="' + esc(C().playVideo) +
      '" src="https://www.youtube-nocookie.com/embed/' + id +
      '?rel=0&modestbranding=1&playsinline=1" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  });

  render();
})();

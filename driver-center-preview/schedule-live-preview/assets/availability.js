/* Weekly Availability — native page in the Driver Center.
   Reads this week / next week from Apps Script doGet. Until the new backend
   is deployed, a legacy doGet (single week, no thisWeek/nextWeek) is treated
   as next week only; the This week card shows as not yet available.
   POST is text/plain JSON (CORS simple request). No token in this file. */
(function () {
  "use strict";
  var KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var T = {
    en: {
      kicker: "DEL × SpeedX · FAY", title: "Weekly Availability", sub: "Select how many packages you can deliver each day",
      name: "Full Name", nameHint: "The name you used at onboarding", phone: "Phone Number", pin: "Driver PIN",
      pinHint: "Only if the warehouse gave you a PIN", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      weekend: "Delivering on weekends boosts your Tier priority.", submit: "Submit Availability", sending: "Sending…",
      openUntil: "Open · closes {t}", closedNext: "Not open yet · opens {t}", closed: "Submissions are closed for this week.",
      loading: "Loading this week's schedule…", notConnected: "Weekly availability is not connected yet. Contact WhatsApp Support for this week's schedule.",
      loadFail: "Could not load this week. Check your connection and try again.", retry: "Try again",
      pickAll: "Choose an option for every available day.", needName: "Enter your full name.", needPhone: "Enter a 10-digit US phone number.",
      netFail: "Could not send. Check your connection and try again.", done: "Submitted", doneSub: "Your availability for {w} is saved.",
      conf: "Confirmation", at: "Submitted", workingDays: "Days you can deliver", replaced: "This replaces your earlier submission.",
      again: "Change and submit again", home: "Back to home", backup: "Having trouble? Use the backup form",
      packages: "packages", wa: "WhatsApp Support",
      thisWeek: "This week", nextWeek: "Next week",
      pickSub: "Use Next week to submit next week's availability. You can submit again until Sunday 11:59 PM ET; the latest answer counts. This week is only for new drivers who missed last week's form, for the days still ahead.",
      lateNote: "Today and earlier days can't be changed here.",
      firstOnly: "You can only submit once for this week. To change it, contact WhatsApp Support.",
      noFuture: "No remaining days this week.",
      unavailable: "This week's form is not available yet.",
      backWeeks: "Back to This week / Next week",
      chooseWeek: "Choose a week",
      daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      fillAll: "All {v}",
      workingDaysLabel: "Working Days",
      capacityLabel: "Minimum Capacity"
    },
    es: {
      kicker: "DEL × SpeedX · FAY", title: "Disponibilidad semanal", sub: "Seleccione cuántos paquetes puede entregar cada día",
      name: "Nombre completo", nameHint: "El nombre que usó en el registro", phone: "Número de teléfono", pin: "PIN de conductor",
      pinHint: "Solo si el almacén le dio un PIN", days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
      weekend: "Repartir los fines de semana sube su prioridad de nivel (Tier).", submit: "Enviar disponibilidad", sending: "Enviando…",
      openUntil: "Abierto · cierra {t}", closedNext: "Aún no abre · abre {t}", closed: "El envío está cerrado para esta semana.",
      loading: "Cargando el horario de esta semana…", notConnected: "La disponibilidad semanal aún no está conectada. Contacte al Soporte de WhatsApp para el horario de esta semana.",
      loadFail: "No se pudo cargar esta semana. Revise su conexión e intente otra vez.", retry: "Intentar otra vez",
      pickAll: "Elija una opción para cada día disponible.", needName: "Escriba su nombre completo.", needPhone: "Escriba un número de EE. UU. de 10 dígitos.",
      netFail: "No se pudo enviar. Revise su conexión e intente otra vez.", done: "Enviado", doneSub: "Su disponibilidad para {w} quedó guardada.",
      conf: "Confirmación", at: "Enviado", workingDays: "Días que puede repartir", replaced: "Esto reemplaza su envío anterior.",
      again: "Cambiar y enviar otra vez", home: "Volver al inicio", backup: "¿Problemas? Use el formulario de respaldo",
      packages: "paquetes", wa: "Soporte de WhatsApp",
      thisWeek: "Esta semana", nextWeek: "Próxima semana",
      pickSub: "Use Próxima semana para enviar la disponibilidad de la próxima semana. Puede enviarla otra vez hasta el domingo a las 11:59 p. m., hora del Este; cuenta la última respuesta. Esta semana es solo para conductores nuevos que no enviaron el formulario la semana pasada, para los días que faltan.",
      lateNote: "Hoy y los días anteriores no se pueden cambiar aquí.",
      firstOnly: "Solo puede enviar una vez esta semana. Para cambiarlo, contacte al Soporte de WhatsApp.",
      noFuture: "No quedan días esta semana.",
      unavailable: "El formulario de esta semana aún no está disponible.",
      backWeeks: "Volver a Esta semana / Próxima semana",
      chooseWeek: "Elija una semana",
      daysShort: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      fillAll: "Todo {v}",
      workingDaysLabel: "Días de trabajo",
      capacityLabel: "Capacidad mínima"
    },
    zh: {
      kicker: "DEL × SpeedX · FAY", title: "每周排班", sub: "选择你每天能送多少件",
      name: "全名", nameHint: "填入职时用的名字", phone: "电话号码", pin: "司机 PIN",
      pinHint: "仓库给过你 PIN 才需要填", days: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      weekend: "周末出勤可以提高你的等级优先权。", submit: "提交排班", sending: "正在提交…",
      openUntil: "开放中 · {t} 截止", closedNext: "还没开放 · {t} 开放提交", closed: "本周排班已经截止。",
      loading: "正在读取排班…", notConnected: "每周排班还没接通。本周排班请联系 WhatsApp 客服。",
      loadFail: "读取失败，请检查网络后再试。", retry: "重试",
      pickAll: "每个可填的日期都要选一个件数。", needName: "请填写全名。", needPhone: "请填写 10 位美国电话号码。",
      netFail: "提交失败，请检查网络后再试。", done: "提交成功", doneSub: "{w} 的排班已保存。",
      conf: "确认编号", at: "提交时间", workingDays: "能出勤的天数", replaced: "这次提交会替换你之前的提交。",
      again: "修改后重新提交", home: "回到首页", backup: "提交有问题？用备用表单",
      packages: "件", wa: "WhatsApp 客服",
      thisWeek: "本周", nextWeek: "下周",
      pickSub: "请先填写下周排班。可以重复提交到周日晚上 11:59（美东），以最后一次为准。本周入口只给错过上周提交的新司机，补填今天之后的日期。",
      lateNote: "今天和之前的日期不能在这里改。",
      firstOnly: "本周只能提交一次。要修改请联系 WhatsApp 客服。",
      noFuture: "本周已经没有可填的日期。",
      unavailable: "本周排班暂不可用。",
      backWeeks: "返回本周 / 下周",
      chooseWeek: "选择一周",
      daysShort: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      fillAll: "全部 {v}",
      workingDaysLabel: "出勤天数",
      capacityLabel: "最低运力"
    }
  };
  // Server error codes → localized text. The server's generic identity message is
  // deliberately the same for every identity failure (no hint whether a phone exists).
  var ERR = {
    en: { verify: "We could not verify your details. Use the full name and phone number you gave at onboarding. If it still fails, contact WhatsApp Support.",
      locked: "Too many attempts. Try again in 15 minutes or contact WhatsApp Support.", rate: "Too many submissions. Try again later.",
      wrong_week: "This page was out of date. It has been refreshed; check your answers and submit again.", busy: "Busy. Try again in a moment.",
      error: "Could not save. Try again.",
      locked_record: "To change this schedule, contact WhatsApp Support." },
    es: { verify: "No pudimos verificar sus datos. Use el nombre completo y el teléfono que dio en el registro. Si sigue fallando, contacte al Soporte de WhatsApp.",
      locked: "Demasiados intentos. Intente en 15 minutos o contacte al Soporte de WhatsApp.", rate: "Demasiados envíos. Intente más tarde.",
      wrong_week: "La página estaba desactualizada. Ya se actualizó; revise sus respuestas y envíe otra vez.", busy: "Ocupado. Intente en un momento.",
      error: "No se pudo guardar. Intente otra vez.",
      locked_record: "Para cambiar este horario, contacte al Soporte de WhatsApp." },
    zh: { verify: "无法核实你的信息。请用入职时填的全名和电话号码。还是不行就联系 WhatsApp 客服。",
      locked: "尝试次数太多，请 15 分钟后再试，或联系 WhatsApp 客服。", rate: "提交次数太多，请稍后再试。",
      wrong_week: "页面已过期，已经刷新。请检查后重新提交。", busy: "系统忙，请稍后再试。", error: "保存失败，请再试一次。",
      locked_record: "要修改这份排班，请联系 WhatsApp 客服。" }
  };

  var S = { lang: "en", payload: null, selected: null, load: "idle", picks: {}, name: "", phone: "", pin: "", err: "", missing: {}, sending: false, done: null };
  var root = null;

  function cfg() { return window.DEL_AVAILABILITY_CONFIG || {}; }
  function t() { return T[S.lang] || T.en; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mockMode() { var m = /[?&]mock=(open|closed|verify|legacy)/.exec(location.search); return m ? m[1] : ""; }
  function waLink() {
    var raw = String(((window.DEL_CONFIG || {}).support || {}).whatsapp || "").trim();
    if (/^https?:\/\//i.test(raw)) return raw;
    var d = raw.replace(/\D/g, ""); return d.length >= 8 ? "https://wa.me/" + d : "";
  }
  function waText(s) { var h = waLink(); var w = t().wa; return h ? esc(s).split(esc(w)).join('<a href="' + esc(h) + '" target="_blank" rel="noopener">' + esc(w) + "</a>") : esc(s); }
  function when(iso, withDay) {
    if (!iso) return "";
    var loc = S.lang === "zh" ? "zh-CN" : (S.lang === "es" ? "es-US" : "en-US");
    var o = { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" };
    if (withDay) o.weekday = "short";
    return new Intl.DateTimeFormat(loc, o).format(new Date(iso)) + " ET";
  }
  function weekLabel(w) {
    if (!w || !w.dates || !w.dates[0]) return w && w.label ? w.label : "";
    var loc = S.lang === "zh" ? "zh-CN" : (S.lang === "es" ? "es-US" : "en-US");
    var f = new Intl.DateTimeFormat(loc, { month: "short", day: "numeric", timeZone: "UTC" });
    return f.format(new Date(w.dates[0].iso + "T12:00:00Z")) + " – " + f.format(new Date(w.dates[6].iso + "T12:00:00Z"));
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function datesFrom(startDay) {
    return KEYS.map(function (k, i) {
      var d = startDay + i;
      return { key: k, iso: "2026-12-" + pad(d), md: "12/" + pad(d) };
    });
  }
  
  function dateShort(d) {
    if (!d) return "";
    if (d.md) return String(d.md).replace(/\b0(\d)/g, "$1");
    if (d.iso) {
      var p = String(d.iso).split("-");
      return Number(p[1]) + "/" + Number(p[2]);
    }
    return "";
  }
  function fillVals() { return { "0": 0, "100+": 100, "150+": 150, "200+": 200 }; }
  function liveSummary(w) {
    var keys = editableKeys(w), vol = fillVals(), work = 0, cap = 0, filled = 0;
    keys.forEach(function (k) {
      var v = S.picks[k];
      if (!v) return;
      filled++;
      if (v !== "0") work++;
      cap += vol[v] || 0;
    });
    return { work: work, total: keys.length, cap: cap, filled: filled };
  }

function currentWeek() { return S.selected === "this" ? (S.payload && S.payload.thisWeek) : (S.payload && S.payload.nextWeek); }
  function editableKeys(w) {
    if (w && w.editableDays && w.editableDays.length) return w.editableDays;
    return KEYS.slice();
  }

  // ---------------------------------------------------------------- data
  function adaptPayload(j, legacyHint) {
    var options = (j && j.options) || ["0", "100+", "150+", "200+"];
    var pin = (j && j.pin) || "off";
    var backup = (j && j.backupFormUrl) || "";
    if (j && j.thisWeek && j.nextWeek) {
      return { ok: true, options: options, pin: pin, backupFormUrl: backup, thisWeek: j.thisWeek, nextWeek: j.nextWeek, dual: true };
    }
    if (j && j.weekId) {
      return {
        ok: true, options: options, pin: pin, backupFormUrl: backup, dual: false,
        thisWeek: null,
        nextWeek: {
          weekId: j.weekId, label: j.label, dates: j.dates, open: j.open, reason: j.reason,
          opensAt: j.opensAt, closesAt: j.closesAt, nextOpensAt: j.nextOpensAt
        }
      };
    }
    throw new Error(legacyHint || "bad");
  }
  function mockPayload(kind) {
    if (kind === "legacy") {
      return adaptPayload({
        ok: true, weekId: "2026-12-07", label: "Dec 7 – Dec 13", dates: datesFrom(7),
        options: ["0", "100+", "150+", "200+"], open: true, reason: "open",
        opensAt: "2026-12-03T00:00:00-05:00", closesAt: "2026-12-06T23:59:59-05:00",
        nextOpensAt: "", pin: "off", backupFormUrl: ""
      });
    }
    var thisOpen = kind !== "closed";
    return {
      ok: true, options: ["0", "100+", "150+", "200+"], pin: "off", backupFormUrl: "", dual: true,
      thisWeek: {
        weekId: "2026-12-07", label: "Dec 7 – Dec 13", dates: datesFrom(7),
        open: thisOpen, reason: thisOpen ? "open" : "no_future_days",
        opensAt: "2026-12-07T00:00:00-05:00", closesAt: "2026-12-13T23:59:59-05:00",
        editableDays: thisOpen ? ["wed", "thu", "fri", "sat", "sun"] : [],
        lockedDays: thisOpen ? ["mon", "tue"] : KEYS.slice(),
        firstSubmitOnly: true
      },
      nextWeek: {
        weekId: "2026-12-14", label: "Dec 14 – Dec 20", dates: datesFrom(14),
        open: false, reason: "not_open_yet",
        opensAt: "2026-12-10T00:00:00-05:00", closesAt: "2026-12-13T23:59:59-05:00",
        nextOpensAt: "2026-12-10T00:00:00-05:00"
      }
    };
  }
  function load() {
    var mm = mockMode();
    S.selected = null; S.done = null; S.err = ""; S.picks = {}; S.missing = {};
    if (mm) { S.payload = mockPayload(mm); S.load = "ok"; draw(); return; }
    var url = String(cfg().execUrl || "").trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(url)) { S.load = "none"; draw(); return; }
    S.load = "loading"; draw();
    fetch(url + "?t=" + Date.now(), { method: "GET", redirect: "follow", cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error("bad"); S.payload = adaptPayload(j); S.load = "ok"; draw(); })
      .catch(function () { S.load = "fail"; draw(); });
  }
  function attachMeta(w) {
    if (!w || !S.payload) return w;
    w = JSON.parse(JSON.stringify(w));
    w.options = S.payload.options;
    w.pin = S.payload.pin;
    w.backupFormUrl = S.payload.backupFormUrl;
    return w;
  }
  function send() {
    var w = attachMeta(currentWeek()), x = t();
    if (!w) return;
    S.err = ""; S.missing = {};
    var name = S.name.replace(/\s+/g, " ").trim(), digits = S.phone.replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
    if (!name) { S.err = x.needName; return draw(); }
    if (digits.length !== 10) { S.err = x.needPhone; return draw(); }
    var keys = editableKeys(w);
    keys.forEach(function (k) { if (!S.picks[k]) S.missing[k] = true; });
    if (Object.keys(S.missing).length) { S.err = x.pickAll; return draw(); }
    var hp = root.querySelector('input[name="company"]');
    var days = {};
    KEYS.forEach(function (k) { days[k] = keys.indexOf(k) >= 0 ? S.picks[k] : ""; });
    var body = { weekId: w.weekId, fullName: name, phone: S.phone, pin: S.pin, days: days, company: hp ? hp.value : "" };
    S.sending = true; draw();
    var mm = mockMode();
    var p = mm ? new Promise(function (res) { setTimeout(function () { res(mockSubmit(body, mm, w)); }, 400); })
      : fetch(cfg().execUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
        .then(function (r) { return r.json(); });
    p.then(function (r) {
      S.sending = false;
      if (r && r.ok) { S.done = r; window.scrollTo(0, 0); return draw(); }
      var code = (r && r.code) || "error";
      if (r && r.thisWeek && r.nextWeek && S.payload) {
        S.payload.thisWeek = r.thisWeek;
        S.payload.nextWeek = r.nextWeek;
        S.payload.dual = true;
      } else if ((code === "closed" || code === "wrong_week") && r.week && S.payload) {
        try { S.payload = adaptPayload(r.week); } catch (e) {}
      }
      if (code === "invalid") S.err = r.field === "phone" ? x.needPhone : (r.field === "fullName" ? x.needName : x.pickAll);
      else if (code === "closed") S.err = x.closed;
      else S.err = (ERR[S.lang] || ERR.en)[code] || (ERR[S.lang] || ERR.en).error;
      draw();
    }).catch(function () { S.sending = false; S.err = x.netFail; draw(); });
  }
  function mockSubmit(b, mm, w) {
    if (mm === "verify") return { ok: false, code: "verify" };
    var wd = 0, vol = 0, V = { "0": 0, "100+": 100, "150+": 150, "200+": 200 };
    KEYS.forEach(function (k) { if (b.days[k] && b.days[k] !== "0") wd++; if (b.days[k]) vol += (V[b.days[k]] || 0); });
    return { ok: true, confirmationId: w && w.firstSubmitOnly ? "WA1207-7KQ2XD" : "WA1214-7KQ2XD",
      weekId: b.weekId, label: w.label, dates: w.dates, submittedAt: new Date().toISOString(),
      days: b.days, workingDays: wd, expectedVolume: vol, replaced: false,
      source: w && w.firstSubmitOnly ? "center-late" : "center" };
  }

  // ---------------------------------------------------------------- views
  function header(w, titleExtra) {
    var x = t();
    return '<p class="wa-kicker">' + esc(x.kicker) + '</p><h2 class="wa-title">' + esc(x.title) + "</h2>" +
      (titleExtra ? titleExtra : "") +
      (w ? '<p class="wa-week">' + esc(weekLabel(w)) + "</p>" : "");
  }
  function stateText(w) {
    var x = t();
    if (!w) return x.unavailable;
    if (w.open) return x.openUntil.replace("{t}", when(w.closesAt, true));
    if (w.reason === "no_future_days") return x.noFuture;
    if (w.reason === "before_system_start") return x.unavailable;
    if (w.nextOpensAt) return x.closedNext.replace("{t}", when(w.nextOpensAt, true));
    return x.closed;
  }
  function stateLine(w) {
    if (!w) return '<p class="wa-state is-closed"><span class="wa-dot"></span>' + esc(t().unavailable) + "</p>";
    var open = !!w.open;
    return '<p class="wa-state ' + (open ? "is-open" : "is-closed") + '"><span class="wa-dot"></span>' + esc(stateText(w)) + "</p>";
  }
  function backupLink(w) {
    var u = String((w && w.backupFormUrl) || (S.payload && S.payload.backupFormUrl) || "").trim();
    return /^https:\/\//.test(u) ? '<p class="wa-backup"><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t().backup) + "</a></p>" : "";
  }
  function helpBlock(w) {
    var x = t();
    var html = '<div class="wa-help">';
    html += "<p>" + esc(x.pickSub) + "</p>";
    if (w) html += "<p>" + esc(x.weekend) + "</p>";
    if (w && w.firstSubmitOnly) html += "<p>" + waText(x.firstOnly) + "</p>";
    if (w && w.firstSubmitOnly && (w.lockedDays || []).length) html += '<p class="wa-late-note">' + esc(x.lateNote) + "</p>";
    html += "</div>";
    return html;
  }
  function backLink() {
    return '<button type="button" class="wa-back" data-wa="back">' + esc(t().backWeeks) + "</button>";
  }
  function weekCard(kind, w) {
    var x = t();
    var title = kind === "this" ? x.thisWeek : x.nextWeek;
    var open = !!(w && w.open);
    var disabled = !w || !open;
    var kindClass = kind === "this" ? " is-this" : " is-next";
    var stateClass = (w ? "" : " is-unavailable") + (open ? " is-open" : "");
    var tag = disabled ? "div" : "button";
    var attrs = disabled
      ? ' class="wa-week-btn' + kindClass + stateClass + '" role="group"'
      : ' type="button" class="wa-week-btn' + kindClass + stateClass + '" data-wa="pick-' + kind + '"';
    return "<" + tag + attrs + ">" +
      '<span class="wa-week-btn-kicker">' + esc(title) + "</span>" +
      '<span class="wa-week-btn-title">' + esc(w ? weekLabel(w) : "—") + "</span>" +
      '<span class="wa-week-btn-state">' + esc(stateText(w)) + "</span>" +
      "</" + tag + ">";
  }
  function pickerView() {
    var x = t(), p = S.payload || {};
    return (S.err ? '<p class="wa-err" role="alert">' + waText(S.err) + "</p>" : "") +
      '<div class="wa-weeks" role="group" aria-label="' + esc(x.chooseWeek) + '">' +
      weekCard("next", p.nextWeek) +
      weekCard("this", p.thisWeek) +
      "</div>" +
      helpBlock(null) +
      backupLink({ backupFormUrl: p.backupFormUrl });
  }
  function formView(w) {
    var x = t();
    w = attachMeta(w);
    var html = backLink() +
      '<h2 class="wa-title">' + esc(x.title) + "</h2>" +
      (w ? '<p class="wa-form-sub">' + esc(weekLabel(w)) + "</p>" : "");
    if (!w || !w.open) return html + stateLine(w) + helpBlock(w) + backupLink(w);
    html += '<form class="wa-form" novalidate autocomplete="on">' +
      '<label class="wa-field">' + esc(x.name) + '<input name="fullName" autocomplete="name" maxlength="80" value="' + esc(S.name) + '"><span class="wa-hint">' + esc(x.nameHint) + "</span></label>" +
      '<label class="wa-field">' + esc(x.phone) + '<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="' + esc(S.phone) + '"></label>' +
      (w.pin && w.pin !== "off" ? '<label class="wa-field">' + esc(x.pin) + '<input name="pin" inputmode="numeric" maxlength="8" value="' + esc(S.pin) + '">' +
        (w.pin === "if_set" ? '<span class="wa-hint">' + esc(x.pinHint) + "</span>" : "") + "</label>" : "") +
      '<div class="wa-hp" aria-hidden="true"><label>Company<input name="company" tabindex="-1" autocomplete="off"></label></div>';
    var keys = editableKeys(w);
    var fills = ["100+", "150+", "200+"];
    html += '<div class="wa-fills" role="group" aria-label="' + esc(x.fillAll.replace("{v}", "")) + '">';
    fills.forEach(function (o) {
      html += '<button type="button" class="wa-fill" data-wa="fill-all" data-val="' + esc(o) + '">' + esc(x.fillAll.replace("{v}", o)) + "</button>";
    });
    html += "</div>";
    (w.dates || []).forEach(function (d, i) {
      var k = KEYS[i];
      if (keys.indexOf(k) < 0) return;
      var short = (x.daysShort || x.days)[i];
      html += '<div class="wa-day' + (S.missing[k] ? " is-missing" : "") + '" role="group" aria-label="' + esc(x.days[i]) + '">' +
        '<div class="wa-day-label"><span class="wa-day-name">' + esc(short) + '</span><span class="wa-day-date">' + esc(dateShort(d)) + "</span></div>" +
        '<div class="wa-opts">' +
        (w.options || ["0", "100+", "150+", "200+"]).map(function (o) {
          return '<button type="button" class="wa-opt" data-day="' + k + '" data-val="' + esc(o) + '" aria-pressed="' + (S.picks[k] === o) + '">' + esc(o) + "</button>";
        }).join("") + "</div></div>";
    });
    var sum = liveSummary(w);
    html += '<hr class="wa-sum-rule">' +
      '<div class="wa-sum">' +
      '<div><div class="wa-sum-label">' + esc(x.workingDaysLabel) + '</div><div class="wa-sum-val">' + sum.work + " / " + sum.total + "</div></div>" +
      '<div><div class="wa-sum-label">' + esc(x.capacityLabel) + '</div><div class="wa-sum-val">' + sum.cap + "</div></div>" +
      "</div>";
    html += (S.err ? '<p class="wa-err" role="alert">' + waText(S.err) + "</p>" : "") +
      '<button class="wa-submit" type="submit"' + (S.sending ? " disabled" : "") + ">" + esc(S.sending ? x.sending : x.submit) + "</button></form>" +
      helpBlock(w) + backupLink(w);
    return html;
  }

  function doneView(r) {
    var x = t(), w = attachMeta(currentWeek()) || {};
    var dates = r.dates || w.dates || [];
    var rows = KEYS.map(function (k, i) {
      var v = r.days ? r.days[k] : "";
      if (!v) return "";
      var z = v === "0";
      return "<tr><td>" + esc(x.days[i]) + " · " + esc(dates[i] ? dates[i].md : "") + '</td><td class="' + (z ? "is-zero" : "") + '">' + esc(v) + "</td></tr>";
    }).join("");
    var firstOnly = !!(w.firstSubmitOnly || r.source === "center-late");
    var actions = firstOnly
      ? '<div class="wa-actions"><button type="button" class="wa-btn2" data-wa="back">' + esc(x.backWeeks) + "</button>" +
        '<a class="wa-btn2" href="index.html">' + esc(x.home) + "</a></div>"
      : '<div class="wa-actions"><button type="button" class="wa-btn2" data-wa="again">' + esc(x.again) + "</button>" +
        '<button type="button" class="wa-btn2" data-wa="back">' + esc(x.backWeeks) + "</button>" +
        '<a class="wa-btn2" href="index.html">' + esc(x.home) + "</a></div>";
    return '<div class="wa-done-icon" aria-hidden="true">✓</div>' + header(w) +
      '<p class="wa-sub"><strong>' + esc(x.done) + "</strong> · " + esc(x.doneSub.replace("{w}", weekLabel(w))) + "</p>" +
      '<div class="wa-conf">' + esc(x.conf) + ": <b>" + esc(r.confirmationId) + "</b><br>" + esc(x.at) + ": " + esc(when(r.submittedAt, true)) +
      (r.replaced ? "<br>" + esc(x.replaced) : "") + "</div>" +
      '<table class="wa-table">' + rows + "<tr><td>" + esc(x.workingDays) + "</td><td>" + esc(r.workingDays) + "</td></tr></table>" +
      actions;
  }
  function draw() {
    if (!root) return;
    var x = t(), body;
    if (S.load === "none") body = header(null) + '<p class="wa-sub">' + waText(x.notConnected) + "</p>";
    else if (S.load === "loading" || S.load === "idle") body = header(null) + '<p class="wa-sub">' + esc(x.loading) + "</p>";
    else if (S.load === "fail") body = header(null) + '<p class="wa-err">' + esc(x.loadFail) + '</p><div class="wa-actions"><button type="button" class="wa-btn2" data-wa="retry">' + esc(x.retry) + "</button></div>";
    else if (S.done) body = doneView(S.done);
    else if (S.selected) body = formView(currentWeek());
    else body = pickerView();
    root.innerHTML = '<section class="wa-card" aria-live="polite">' + body + "</section>";
  }
  function bind() {
    root.addEventListener("click", function (e) {
      var opt = e.target.closest(".wa-opt");
      if (opt) {
        var y = window.scrollY;
        S.picks[opt.getAttribute("data-day")] = opt.getAttribute("data-val");
        delete S.missing[opt.getAttribute("data-day")];
        draw();
        window.scrollTo(0, y);
        return;
      }
      var a = e.target.closest("[data-wa]");
      if (!a) return;
      var act = a.getAttribute("data-wa");
      if (act === "fill-all") {
        var y2 = window.scrollY, val = a.getAttribute("data-val"), w = attachMeta(currentWeek());
        editableKeys(w).forEach(function (k) { S.picks[k] = val; delete S.missing[k]; });
        S.err = "";
        draw();
        window.scrollTo(0, y2);
        return;
      }
      if (act === "pick-this" || act === "pick-next") {
        S.selected = act === "pick-this" ? "this" : "next";
        S.err = ""; S.picks = {}; S.missing = {}; S.done = null;
        window.scrollTo(0, 0);
        draw();
        return;
      }
      if (act === "back") { S.selected = null; S.done = null; S.err = ""; S.picks = {}; S.missing = {}; draw(); return; }
      if (act === "again") { S.done = null; S.err = ""; draw(); }
      if (act === "retry") load();
    });
    root.addEventListener("input", function (e) {
      var n = e.target.name;
      if (n === "fullName") S.name = e.target.value; else if (n === "phone") S.phone = e.target.value; else if (n === "pin") S.pin = e.target.value;
    });
    root.addEventListener("submit", function (e) { e.preventDefault(); if (!S.sending) send(); });
  }

  window.DEL_AVAILABILITY = {
    mount: function (el, lang) {
      if (!el) return;
      S.lang = T[lang] ? lang : "en";
      root = el; bind();
      if (S.load === "idle") load(); else draw();
    }
  };
})();

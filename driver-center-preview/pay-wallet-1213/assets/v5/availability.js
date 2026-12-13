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
      openUntil: "Open · closes {t}", openNextBy: "Open · Submit by {t}", closedNext: "Not open yet · opens {t}", closed: "Submissions are closed for this week.",
      loading: "Loading this week's schedule… Please wait.", notConnected: "Weekly availability is not connected yet. Contact WhatsApp Support for this week's schedule.",
      loadFail: "Could not load this week. Check your connection and try again.", retry: "Try again",
      pickAll: "Choose an option for every available day.", needName: "Enter your full name.", needPhone: "Enter a 10-digit US phone number.",
      netFail: "Could not send. Check your connection and try again.", done: "Submitted", doneSub: "Your availability for {w} is saved.",
      conf: "Confirmation", at: "Submitted", workingDays: "Days you can deliver", replaced: "This replaces your earlier submission.", routeNotice: "Submitting your availability does not guarantee a route assignment. Please wait for your route confirmation.",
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
      capacityLabel: "Minimum Capacity",
      startBtn: "Start Schedule →",
      extBtn: "Use this form for this week's remaining days →",
      updating: "Updating… Last updated {t}",
      updFail: "Couldn't update. Showing the schedule saved {t}.",
      startNote: "Start Schedule only opens the form. Nothing is sent until you tap Submit Availability.",
      lateBtn: "Submit Late Schedule →",
      closedBtn: "Closed",
      off: "OFF",
      dayOff: "Day Off",
      instruct: "Tap one option for each day. Select OFF if you cannot work.",
      fillLabel: "Set the same quantity for all days",
      progress: "{n}/{t} completed",
      missingDays: "Not filled: {d}",
      commitTitle: "Schedule Commitment", commitSub: "Required before submitting your availability.",
      commitText: "I understand that submitting my weekly schedule is a commitment to work on the selected days. Route assignments are based on operational needs. No-shows or last-minute cancellations may affect my future scheduling priority. Unexcused no-shows may result in a relocation driver fee being charged to me.",
      needCommit: "Please check the Schedule Commitment box before submitting.",
      weekendTitle: "Weekend Availability Required",
      weekendMsg: "You must be available to work at least one day on the weekend (Saturday or Sunday)."
    },
    es: {
      kicker: "DEL × SpeedX · FAY", title: "Disponibilidad semanal", sub: "Seleccione cuántos paquetes puede entregar cada día",
      name: "Nombre completo", nameHint: "El nombre que usó en el registro", phone: "Número de teléfono", pin: "PIN de conductor",
      pinHint: "Solo si el almacén le dio un PIN", days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
      weekend: "Repartir los fines de semana sube su prioridad de nivel (Tier).", submit: "Enviar disponibilidad", sending: "Enviando…",
      openUntil: "Abierto · cierra {t}", openNextBy: "Abierto · Envíe antes del {t}", closedNext: "Aún no abre · abre {t}", closed: "El envío está cerrado para esta semana.",
      loading: "Cargando el horario de esta semana… Espere un momento.", notConnected: "La disponibilidad semanal aún no está conectada. Contacte al Soporte de WhatsApp para el horario de esta semana.",
      loadFail: "No se pudo cargar esta semana. Revise su conexión e intente otra vez.", retry: "Intentar otra vez",
      pickAll: "Elija una opción para cada día disponible.", needName: "Escriba su nombre completo.", needPhone: "Escriba un número de EE. UU. de 10 dígitos.",
      netFail: "No se pudo enviar. Revise su conexión e intente otra vez.", done: "Enviado", doneSub: "Su disponibilidad para {w} quedó guardada.",
      conf: "Confirmación", at: "Enviado", workingDays: "Días que puede repartir", replaced: "Esto reemplaza su envío anterior.", routeNotice: "Enviar su disponibilidad no garantiza una asignación de ruta. Por favor, espere la confirmación de su ruta.",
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
      capacityLabel: "Capacidad mínima",
      startBtn: "Empezar horario →",
      extBtn: "Use este formulario para los días restantes de esta semana →",
      updating: "Actualizando… Última actualización: {t}",
      updFail: "No se pudo actualizar. Se muestra el horario guardado el {t}.",
      startNote: "Empezar horario solo abre el formulario. No se envía nada hasta que toque Enviar disponibilidad.",
      lateBtn: "Enviar horario atrasado →",
      closedBtn: "Cerrado",
      off: "LIBRE",
      dayOff: "Día libre",
      instruct: "Toque una opción para cada día. Elija LIBRE si no puede trabajar.",
      fillLabel: "Ponga la misma cantidad para todos los días",
      progress: "{n}/{t} completados",
      missingDays: "Sin elegir: {d}",
      commitTitle: "Compromiso de horario", commitSub: "Obligatorio antes de enviar su disponibilidad.",
      commitText: "Entiendo que enviar mi horario semanal es un compromiso de trabajar los días seleccionados. La asignación de rutas depende de las necesidades operativas. Las ausencias o cancelaciones de último momento pueden afectar mi prioridad en la programación futura. Las ausencias injustificadas pueden resultar en un cargo por el conductor de reemplazo (relocation driver).",
      needCommit: "Marque la casilla de Compromiso de horario antes de enviar.",
      weekendTitle: "Disponibilidad de fin de semana requerida",
      weekendMsg: "Debes estar disponible para trabajar al menos un día del fin de semana (sábado o domingo)."
    },
    zh: {
      kicker: "DEL × SpeedX · FAY", title: "每周排班", sub: "选择您每天能送多少件",
      name: "全名", nameHint: "填入职时用的名字", phone: "电话号码", pin: "司机 PIN",
      pinHint: "仓库给过您 PIN 才需要填", days: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      weekend: "周末出勤可以提高您的等级优先权。", submit: "提交排班", sending: "正在提交…",
      openUntil: "开放中 · {t} 截止", openNextBy: "开放中 · {t} 前提交", closedNext: "还没开放 · {t} 开放提交", closed: "本周排班已经截止。",
      loading: "正在读取排班…请稍等。", notConnected: "每周排班还没接通。本周排班请联系 WhatsApp 客服。",
      loadFail: "读取失败，请检查网络后再试。", retry: "重试",
      pickAll: "每个可填的日期都要选一个件数。", needName: "请填写全名。", needPhone: "请填写 10 位美国电话号码。",
      netFail: "提交失败，请检查网络后再试。", done: "提交成功", doneSub: "{w} 的排班已保存。",
      conf: "确认编号", at: "提交时间", workingDays: "能出勤的天数", replaced: "这次提交会替换您之前的提交。", routeNotice: "提交排班不代表一定会安排路线，请等待路线确认通知。",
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
      capacityLabel: "最低运力",
      startBtn: "开始排班 →",
      extBtn: "填写本周剩余日期的排班 →",
      updating: "更新中…上次更新：{t}",
      updFail: "暂时无法更新，显示的是 {t} 保存的排班。",
      startNote: "点「开始排班」只是打开表格。点「提交排班」后才会发送。",
      lateBtn: "补交本周排班 →",
      closedBtn: "已截止",
      off: "休息",
      dayOff: "不出勤",
      instruct: "每天点一个选项。不能出勤就选休息。",
      fillLabel: "所有日期设成同一个件数",
      progress: "已完成 {n}/{t}",
      missingDays: "还没选：{d}",
      commitTitle: "排班承诺", commitSub: "提交可出勤时间前必须勾选。",
      commitText: "我明白，提交每周排班即表示承诺在所选日期出勤。路线安排以运营需要为准。缺勤或临时取消可能会影响我之后的排班优先级。无故不来可能会被收取调派替班司机的费用。",
      needCommit: "请先勾选「排班承诺」再提交。",
      weekendTitle: "需要选择周末出勤",
      weekendMsg: "您必须选择周六或周日至少一天出勤。"
    }
  };
  // Server error codes → localized text. The server's generic identity message is
  // deliberately the same for every identity failure (no hint whether a phone exists).
  var ERR = {
    en: { verify: "We could not verify your details. Use the full name and phone number you gave at onboarding. If it still fails, contact WhatsApp Support.",
      locked: "Too many attempts. Try again in 15 minutes or contact WhatsApp Support.", rate: "Too many submissions. Try again later.",
      wrong_week: "This page was out of date. It has been refreshed; check your answers and submit again.", busy: "Busy. Try again in a moment.",
      error: "Could not save. Try again.",
      locked_record: "To change this schedule, contact WhatsApp Support.",
      weekend: "You must be available to work at least one day on the weekend (Saturday or Sunday)." },
    es: { verify: "No pudimos verificar sus datos. Use el nombre completo y el teléfono que dio en el registro. Si sigue fallando, contacte al Soporte de WhatsApp.",
      locked: "Demasiados intentos. Intente en 15 minutos o contacte al Soporte de WhatsApp.", rate: "Demasiados envíos. Intente más tarde.",
      wrong_week: "La página estaba desactualizada. Ya se actualizó; revise sus respuestas y envíe otra vez.", busy: "Ocupado. Intente en un momento.",
      error: "No se pudo guardar. Intente otra vez.",
      locked_record: "Para cambiar este horario, contacte al Soporte de WhatsApp.",
      weekend: "Debes estar disponible para trabajar al menos un día del fin de semana (sábado o domingo)." },
    zh: { verify: "无法核实您的信息。请用入职时填的全名和电话号码。还是不行就联系 WhatsApp 客服。",
      locked: "尝试次数太多，请 15 分钟后再试，或联系 WhatsApp 客服。", rate: "提交次数太多，请稍后再试。",
      wrong_week: "页面已过期，已经刷新。请检查后重新提交。", busy: "系统忙，请稍后再试。", error: "保存失败，请再试一次。",
      locked_record: "要修改这份排班，请联系 WhatsApp 客服。",
      weekend: "您必须选择周六或周日至少一天出勤。" }
  };

  var S = { lang: "en", payload: null, selected: null, load: "idle", picks: {}, name: "", phone: "", pin: "", err: "", missing: {}, sending: false, done: null, refreshing: false, refreshFail: false, stamp: 0, pending: null, changed: false, commit: false, commitMiss: false };
  var root = null;

  function cfg() { return window.DEL_AVAILABILITY_CONFIG || {}; }
  function t() { return T[S.lang] || T.en; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function asActive(w) { return w; }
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

function currentWeek() { return asActive(S.selected === "this" ? (S.payload && S.payload.thisWeek) : (S.payload && S.payload.nextWeek)); }
  /* Weekend rule: Saturday and Sunday are both chosen and both OFF. Not chosen yet = no warning (the normal "not filled" prompt covers it). */
  function weekendOff(w) {
    var keys = editableKeys(w);
    return keys.indexOf("sat") >= 0 && keys.indexOf("sun") >= 0 && S.picks.sat === "0" && S.picks.sun === "0";
  }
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
  // ---- V8 speed-up: show the last saved schedule at once, refresh in the background
  var CACHE_KEY = "del.avail.v1";
  function nyToday() { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date()); }
  function readCache() {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (!c || !c.j || !c.t) return null;
      var pl = adaptPayload(c.j), today = nyToday(), ok = true;
      [pl.thisWeek, pl.nextWeek].forEach(function (w) {
        if (!w) return;
        var d = w.dates || [], last = d.length ? (d[d.length - 1].iso || d[d.length - 1]) : "";
        if (!last || String(last) < today) ok = false;
        if (w.open && w.closesAt && Date.parse(w.closesAt) < Date.now()) { w.open = false; w.reason = ""; w.nextOpensAt = ""; }
      });
      if (pl.thisWeek) {
        var d0 = (pl.thisWeek.dates || [])[0]; d0 = d0 && (d0.iso || d0);
        if (!d0 || String(d0) > today) ok = false;
      }
      return ok ? { payload: pl, t: c.t } : null;
    } catch (e) { return null; }
  }
  function writeCache(j) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), j: j })); } catch (e) {} }
  function weekKey(w) {
    w = w && attachMeta(w);
    return JSON.stringify(w ? [w.weekId, !!w.open, w.editableDays || null, w.pin || "", w.options || null] : null);
  }
  function weekLastIso(w) {
    if (!w) return "";
    var d = (w.dates || [])[(w.dates || []).length - 1];
    if (d) return String(d.iso || d);
    if (w.weekId && /^\d{4}-\d{2}-\d{2}$/.test(w.weekId)) {
      var ms = Date.parse(w.weekId + "T12:00:00Z");
      if (!isNaN(ms)) return new Date(ms + 6 * 86400000).toISOString().slice(0, 10);
    }
    return "";
  }
  function externalUrlFor(w) {
    if (!w || !w.weekId) return "";
    var u = String(((cfg().EXTERNAL_WEEKS) || {})[w.weekId] || "").trim();
    if (!/^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)/i.test(u)) return "";
    var last = weekLastIso(w);
    if (last && last < nyToday()) return "";
    return u;
  }
  function fetchExec(url) {
    var pre = window.__availPre; window.__availPre = null;
    if (pre && pre.p && Date.now() - pre.t < 60000) return pre.p;
    return fetch(url + "?t=" + Date.now(), { method: "GET", redirect: "follow", cache: "no-store" }).then(function (r) { return r.json(); });
  }
  function load() {
    S.selected = null; S.done = null; S.err = ""; S.picks = {}; S.missing = {};
    var url = String(cfg().execUrl || "").trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(url)) { S.load = "none"; draw(); return; }
    var first = S.load === "idle", cached = first ? readCache() : null;
    S.refreshFail = false;
    if (cached) { S.payload = cached.payload; S.stamp = cached.t; S.load = "ok"; S.refreshing = true; }
    else { S.load = "loading"; S.refreshing = false; }
    draw();
    S.pending = fetchExec(url)
      .then(function (j) {
        if (!j || !j.ok) throw new Error("bad");
        var before = S.selected && !S.done ? weekKey(currentWeek()) : null;
        S.payload = adaptPayload(j); S.load = "ok"; S.refreshing = false; S.refreshFail = false; S.stamp = Date.now();
        writeCache(j);
        if (S.done) return;
        if (S.selected) {
          if (before !== weekKey(currentWeek())) { S.changed = true; S.err = (ERR[S.lang] || ERR.en).wrong_week; if (!S.sending) draw(); }
          else if (!S.sending) hintOnly();
          return;
        }
        draw();
      })
      .catch(function () {
        if (S.refreshing) { S.refreshing = false; S.refreshFail = true; if (S.selected && !S.sending) { hintOnly(); return; } } else { S.load = "fail"; }
        draw();
      });
  }
  /* update only the small hint line, so a form being typed in keeps its focus */
  function hintOnly() {
    var el = root && root.querySelector(".wa-upd");
    if (el) { var h = updLine(); if (h) el.outerHTML = h; else el.remove(); }
  }
  function updLine() {
    var x = t(), ts = S.stamp ? when(new Date(S.stamp).toISOString(), true) : "";
    if (S.refreshing) return '<p class="wa-upd" role="status">' + esc(x.updating.replace("{t}", ts)) + "</p>";
    if (S.refreshFail) return '<p class="wa-upd is-fail" role="status">' + esc(x.updFail.replace("{t}", ts)) + "</p>";
    return "";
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
    /* V8: if the page is still showing the saved copy, wait for the fresh data first, then send */
    if (S.refreshing && S.pending) {
      S.sending = true; S.changed = false; draw();
      var gate = Promise.race([S.pending, new Promise(function (res) { setTimeout(res, 8000); })]);
      gate.then(function () {
        S.sending = false;
        if (S.changed) { draw(); return; }
        doSend();
      });
      return;
    }
    doSend();
  }
  function doSend() {
    var w = attachMeta(currentWeek()), x = t();
    if (!w) return;
    S.err = ""; S.missing = {};
    var name = S.name.replace(/\s+/g, " ").trim(), digits = S.phone.replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
    if (!name) { S.err = x.needName; return draw(); }
    if (digits.length !== 10) { S.err = x.needPhone; return draw(); }
    var keys = editableKeys(w);
    keys.forEach(function (k) { if (!S.picks[k]) S.missing[k] = true; });
    if (Object.keys(S.missing).length) { S.err = missingLine(attachMeta(w), x); return draw(); }
    if (weekendOff(w)) return draw();   /* the red weekend warning is already on screen; nothing is sent */
    if (!S.commit) { S.err = x.needCommit; S.commitMiss = true; draw(); var cb = root.querySelector("#waCommit"); if (cb) { try { cb.focus({ preventScroll: true }); } catch (e) {} var card = root.querySelector(".wa-commit"); if (card && card.scrollIntoView) card.scrollIntoView({ block: "center", behavior: "smooth" }); } return; }
    S.commitMiss = false;
    var hp = root.querySelector('input[name="company"]');
    var days = {};
    KEYS.forEach(function (k) { days[k] = keys.indexOf(k) >= 0 ? S.picks[k] : ""; });
    var body = { weekId: w.weekId, fullName: name, phone: S.phone, pin: S.pin, days: days, company: hp ? hp.value : "" };
    S.sending = true; draw();
    var p = fetch(cfg().execUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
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
      else if (code === "weekend") S.err = x.weekendMsg;
      else S.err = (ERR[S.lang] || ERR.en)[code] || (ERR[S.lang] || ERR.en).error;
      draw();
    }).catch(function () { S.sending = false; S.err = x.netFail; draw(); });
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
  var LOCK = '<svg class="lock" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  var CHECK = '<svg class="opt-check" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var WARN = '<svg class="wa-warn-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>';
  function missingLine(w, x) {
    var keys = editableKeys(w), dates = (w && w.dates) || [], bits = [];
    keys.forEach(function (k) {
      if (S.picks[k]) return;
      var i = KEYS.indexOf(k);
      bits.push(((x.daysShort || x.days)[i] || "") + " " + dateShort(dates[i]));
    });
    return bits.length ? x.missingDays.replace("{d}", bits.join(", ")) : "";
  }
  function progressLine(w, x) {
    var keys = editableKeys(w), n = 0;
    keys.forEach(function (k) { if (S.picks[k]) n++; });
    return '<p class="wa-progress" aria-live="polite">' + esc(String(x.progress).replace("{n}", n).replace("{t}", keys.length)) + "</p>";
  }
  function optHtml(o, k, x) {
    var on = S.picks[k] === o;
    var face = o === "0"
      ? '<span class="opt-off">' + esc(x.off) + '</span><span class="opt-sub">' + esc(x.dayOff) + "</span>"
      : '<span class="opt-val">' + esc(o) + "</span>";
    return '<button type="button" class="wa-opt" data-day="' + k + '" data-val="' + esc(o) + '" aria-pressed="' + on + '">' + (on ? CHECK : "") + face + "</button>";
  }
  function weekCard(kind, w) {
    var x = t();
    w = asActive(w);
    var title = kind === "this" ? x.thisWeek : x.nextWeek;
    var open = !!(w && w.open);
    var kindClass = kind === "this" ? " is-this" : " is-next";
    var info = '<div class="wa-week-info">' +
      '<span class="wa-week-btn-kicker">' + esc(title) + "</span>" +
      '<span class="wa-week-btn-title">' + esc(w ? weekLabel(w) : "—") + "</span>" +
      '<span class="wa-week-btn-state">' + esc(kind === "next" && open && w.closesAt ? t().openNextBy.replace("{t}", when(w.closesAt, true)) : stateText(w)) + "</span></div>";
    var ext = externalUrlFor(w);
    var action = ext
      ? '<a class="wa-cta" href="' + esc(ext) + '">' + esc(x.extBtn) + "</a>"
      : (open
        ? (kind === "next"
          ? '<button type="button" class="wa-cta" data-wa="pick-next">' + esc(x.startBtn) + "</button>"
          : '<button type="button" class="wa-cta wa-cta-late" data-wa="pick-this">' + esc(x.lateBtn) + "</button>")
        : '<div class="wa-closed" aria-disabled="true">' + LOCK + "<span>" + esc(x.closedBtn) + "</span></div>");
    return '<div class="wa-week' + kindClass + (open ? " is-open" : " is-closed") + '">' + info + action + "</div>";
  }
  function pickerView() {
    var x = t(), p = S.payload || {};
    return updLine() + (S.err ? '<p class="wa-err" role="alert">' + waText(S.err) + "</p>" : "") +
      '<div class="wa-weeks" role="group" aria-label="' + esc(x.chooseWeek) + '">' +
      weekCard("next", p.nextWeek) +
      weekCard("this", p.thisWeek) +
      "</div>" +
      '<p class="wa-sub">' + esc(x.startNote) + "</p>" +
      helpBlock(null) +
      backupLink({ backupFormUrl: p.backupFormUrl });
  }
  function formView(w) {
    var x = t();
    w = attachMeta(w);
    var html = backLink() +
      '<h2 class="wa-title">' + esc(x.title) + "</h2>" +
      (w ? '<p class="wa-form-sub">' + esc(weekLabel(w)) + "</p>" : "") + updLine();
    if (!w || !w.open) return html + stateLine(w) + helpBlock(w) + backupLink(w);
    html += '<form class="wa-form" novalidate autocomplete="on">' +
      '<label class="wa-field">' + esc(x.name) + '<input name="fullName" autocomplete="name" maxlength="80" value="' + esc(S.name) + '"><span class="wa-hint">' + esc(x.nameHint) + "</span></label>" +
      '<label class="wa-field">' + esc(x.phone) + '<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="' + esc(S.phone) + '"></label>' +
      (w.pin && w.pin !== "off" ? '<label class="wa-field">' + esc(x.pin) + '<input name="pin" inputmode="numeric" maxlength="8" value="' + esc(S.pin) + '">' +
        (w.pin === "if_set" ? '<span class="wa-hint">' + esc(x.pinHint) + "</span>" : "") + "</label>" : "") +
      '<div class="wa-hp" aria-hidden="true"><label>Company<input name="company" tabindex="-1" autocomplete="off"></label></div>';
    var keys = editableKeys(w);
    var fills = ["100+", "150+", "200+"];
    html += '<p class="wa-fill-label">' + esc(x.fillLabel) + "</p>";
    html += '<div class="wa-fills" role="group" aria-label="' + esc(x.fillLabel) + '">';
    fills.forEach(function (o) {
      html += '<button type="button" class="wa-fill" data-wa="fill-all" data-val="' + esc(o) + '">' + esc(x.fillAll.replace("{v}", o)) + "</button>";
    });
    html += "</div>";
    html += '<p class="wa-instruct">' + esc(x.instruct) + "</p>" + progressLine(w, x);
    (w.dates || []).forEach(function (d, i) {
      var k = KEYS[i];
      if (keys.indexOf(k) < 0) return;
      var short = (x.daysShort || x.days)[i];
      html += '<div class="wa-day' + (S.missing[k] ? " is-missing" : "") + '" role="group" aria-label="' + esc(x.days[i]) + '">' +
        '<div class="wa-day-label"><span class="wa-day-name">' + esc(short) + '</span><span class="wa-day-date">' + esc(dateShort(d)) + "</span></div>" +
        '<div class="wa-opts">' +
        (w.options || ["0", "100+", "150+", "200+"]).map(function (o) { return optHtml(o, k, x); }).join("") +
        "</div></div>";
    });
    var sum = liveSummary(w);
    html += '<hr class="wa-sum-rule">' +
      '<div class="wa-sum">' +
      '<div><div class="wa-sum-label">' + esc(x.workingDaysLabel) + '</div><div class="wa-sum-val">' + sum.work + " / " + sum.total + "</div></div>" +
      '<div><div class="wa-sum-label">' + esc(x.capacityLabel) + '</div><div class="wa-sum-val">' + sum.cap + "</div></div>" +
      "</div>";
    var filled = 0;
    keys.forEach(function (k) { if (S.picks[k]) filled++; });
    var gap = (filled && filled < keys.length) ? missingLine(w, x) : "";
    var wkBad = weekendOff(w);
    var alertText = (wkBad && S.err === x.weekendMsg) ? "" : (S.err || gap);
    /* Schedule Commitment: required checkbox before submitting. Not sent to the backend. */
    html += '<div class="wa-commit' + (S.commitMiss && !S.commit ? " is-missing" : "") + '">' +
      '<div class="wa-commit-title" id="waCommitTitle">' + esc(x.commitTitle) + "</div>" +
      '<div class="wa-commit-sub">' + esc(x.commitSub) + "</div>" +
      '<label class="wa-commit-row" for="waCommit"><input type="checkbox" id="waCommit" name="commitment"' + (S.commit ? " checked" : "") +
      ' aria-describedby="waCommitTitle"><span class="wa-commit-box" aria-hidden="true">' + CHECK + '</span><span class="wa-commit-text">' + esc(x.commitText) + "</span></label>" +
      "</div>";
    html += '<div class="wa-submit-bar">' +
      (wkBad ? '<div class="wa-err wa-err-weekend" role="alert">' + WARN + "<div><strong>" + esc(x.weekendTitle) + "</strong><span>" + esc(x.weekendMsg) + "</span></div></div>" : "") +
      (alertText ? '<p class="wa-err" role="alert">' + waText(alertText) + "</p>" : "") +
      (S.commit || alertText === x.needCommit ? "" : '<p class="wa-commit-hint">' + esc(x.needCommit) + "</p>") +
      '<button class="wa-submit" type="submit"' + (S.sending || !S.commit || wkBad ? " disabled" : "") + (S.commit && !wkBad ? "" : ' aria-disabled="true"') + ">" + esc(S.sending ? x.sending : x.submit) + "</button></div></form>" +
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
    /* Confirmation screen: only "Back to home" remains; "Change and submit again" and "Back to This week / Next week" removed (Caker 12/9 22:32). */
    var actions = '<div class="wa-actions"><a class="wa-btn2" href="index.html">' + esc(x.home) + "</a></div>";
    return '<div class="wa-done-icon" aria-hidden="true">✓</div>' + header(w) +
      '<p class="wa-sub"><strong>' + esc(x.done) + "</strong> · " + esc(x.doneSub.replace("{w}", weekLabel(w))) + "</p>" +
      '<div class="wa-conf">' + esc(x.conf) + ": <b>" + esc(r.confirmationId) + "</b><br>" + esc(x.at) + ": " + esc(when(r.submittedAt, true)) +
      (r.replaced ? "<br>" + esc(x.replaced) : "") + "</div>" +
      '<table class="wa-table">' + rows + "<tr><td>" + esc(x.workingDays) + "</td><td>" + esc(r.workingDays) + "</td></tr></table>" +
      '<p class="wa-route-notice" role="note">' + esc(x.routeNotice) + "</p>" +
      actions;
  }
  function draw() {
    if (!root) return;
    var x = t(), body;
    if (S.load === "none") body = header(null) + '<p class="wa-sub">' + waText(x.notConnected) + "</p>";
    else if (S.load === "loading" || S.load === "idle") body = header(null) + '<p class="wa-sub">' + esc(x.loading) + '</p><div class="wa-skel" aria-hidden="true"><div></div><div></div></div>';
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
        if (S.err === t().weekendMsg) S.err = "";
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
        var picked = act === "pick-this" ? (S.payload && S.payload.thisWeek) : (S.payload && S.payload.nextWeek);
        var extTo = externalUrlFor(picked);
        if (extTo) { location.assign(extTo); return; }
        S.selected = act === "pick-this" ? "this" : "next";
        S.err = ""; S.picks = {}; S.missing = {}; S.done = null; S.commit = false; S.commitMiss = false;
        window.scrollTo(0, 0);
        draw();
        return;
      }
      if (act === "back") { S.selected = null; S.done = null; S.err = ""; S.picks = {}; S.missing = {}; S.commit = false; S.commitMiss = false; draw(); return; }
      if (act === "retry") load();
    });
    root.addEventListener("input", function (e) {
      var n = e.target.name;
      if (n === "fullName") S.name = e.target.value; else if (n === "phone") S.phone = e.target.value; else if (n === "pin") S.pin = e.target.value;
    });
    root.addEventListener("change", function (e) {
      if (e.target && e.target.id === "waCommit") {
        S.commit = !!e.target.checked;
        if (S.commit) { S.commitMiss = false; if (S.err === t().needCommit) S.err = ""; }
        var y = window.scrollY; draw(); window.scrollTo(0, y);
      }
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

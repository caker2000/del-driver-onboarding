/* Pay lookup v6.4 (Wallet UI, 2026-12-13 PREVIEW): running week shown as a one-line note, list = 3 most recent released periods,
   "no pay statements yet" state, "didn't get a code?" hint under the code-sent message.
   Pay lookup v6.2 (Wallet UI, 2026-12-13 PREVIEW): payment-status badge (付款状态) + bank-info-needed notice.
   Pay lookup v6.1 (Wallet UI, 2026-12-13 PREVIEW): name from 账款 roster, Released on = Friday payday,
   Contact Payment Support -> email spxsupportteam (and keeps the WhatsApp entry). Needs pay-lookup Apps Script v6.1.
   Pay lookup v6 (Wallet UI, 2026-12-13 PREVIEW): navy identity card (Master name from backend), Weekly Earnings with
   3 rolling Sat–Fri periods, released detail (Net Payment / Total / First+Second Stop / Penalties / formula / deposit).
   Sign-in (DEL_AUTH) unchanged. Needs pay-lookup Apps Script v6.
   Pay lookup v5: SMS or email code sign-in via DEL_AUTH (del-auth.js) + Weekly Pay History.
   Based on assets/v5/pay-lookup.js (kept in place for rollback). Talks to the pay-lookup Apps Script v5 (Auth.gs). */
(function () {
  var API = "https://script.google.com/macros/s/AKfycbyu3r1zo1EOwu6qxAOlKvCM5F1x8a_6YxT7RMIkn2T68aGhm00mPr7s2pX2LIVljNM7JQ/exec";
  var WA_URL = "https://wa.me/15558754974?text=" + encodeURIComponent("[Payment Question]\nI have a payment question.\nFull name: \nPhone: ");
  var STORE = "del-pay-sms-v1";
  var T = {
    en: {
      h1: "Check your pay",
      s1: "Enter the email you gave DEL. We will email you a 6-digit code. You will only see your own numbers.",
      phl: "Email", regLabel: "Registered Email", regPh: "Enter your email", latestLabel: "Latest Available Pay Period", latestAfter: "Earnings from {d} onward will be available once the statement is published.", cantView: "Worked during the available period but can't view your pay?", contactWa: "Contact Driver Support",
      send: "Send code",
      sending: "Sending…",
      bad: "Enter a valid email address.",
      h2: "Enter your code",
      s2: "If that email is on file, a 6-digit code was sent. Check spam too. It expires in 10 minutes.",
      cb: "Check your inbox (and spam) for a 6-digit code from DEL Driver Pay.",
      cdl: "6-digit code",
      verify: "Verify and view",
      verifying: "Verifying…",
      resend: "Use a different email",
      wrong: "That code is not correct or has expired.",
      net: "Something went wrong. Try again later.", nfTitle: "No Pay Statement Available Yet", nfP1: "If you are a new driver, please wait until your first pay statement is published.", nfP2: "If you have already worked during the available pay period but cannot access your statement, please contact Driver Support via WhatsApp.", latestPeriod: "Latest Available Pay Period: ",
      verified: "Identity verified",
      hist: "Weekly Pay History",
      histLede: "Select a pay period to view your payment details.",
      keys: { current: "Current Week", last: "Last Week", previous: "Previous Week" },
      payDate: "Pay date: ", eta: "Expected deposit: ", etaNote: " (1–3 business days after processing)",
      status: { in_progress: "In progress", pending: "Pending data", available: "Available" },
      pendingMsg: "No payment data available yet.",
      progressMsg: "This week is still in progress. Amounts will appear after the period is published.",
      totalPay: "Total payment",
      orders: "Total Orders",
      delivery: "Delivery Pay",
      adj: "Adjustments",
      penalty: "Penalty",
      delivered: "Delivered",
      failed: "Failed",
      rate: "On-time rate",
      days: "Days worked",
      foot: "Only the three most recent pay periods are displayed.",
      out: "Sign out", unpub: "Unpublished, preview only", unpubBanner: "Preview login: you are viewing one driver's bill before it is published. Drivers do not see unpublished amounts."
    },
    es: {
      h1: "Consulte su pago",
      s1: "Escriba el correo electrónico que dio a DEL. Le enviaremos un código de 6 dígitos. Solo verá sus propios datos.",
      phl: "Correo electrónico", regLabel: "Correo registrado", regPh: "Escribe tu correo", latestLabel: "Último periodo de pago disponible", latestAfter: "Los ingresos a partir del {d} estarán disponibles cuando se publique el estado de pago.", cantView: "¿Trabajaste durante el periodo disponible pero no puedes consultar tu pago?", contactWa: "Contactar soporte para conductores",
      send: "Enviar código",
      sending: "Enviando…",
      bad: "Escriba un correo electrónico válido.",
      h2: "Escriba su código",
      s2: "Si ese correo está registrado, se envió un código de 6 dígitos. Revise también el spam. Vence en 10 minutos.",
      cb: "Revise su bandeja de entrada (y el spam) para un código de 6 dígitos de DEL Driver Pay.",
      cdl: "Código de 6 dígitos",
      verify: "Verificar y ver",
      verifying: "Verificando…",
      resend: "Usar otro correo",
      wrong: "Ese código no es correcto o ha vencido.",
      net: "Algo salió mal. Inténtelo de nuevo más tarde.", nfTitle: "Aún no hay estado de pago disponible", nfP1: "Si eres un conductor nuevo, espera a que se publique tu primer estado de pago.", nfP2: "Si ya trabajaste durante el periodo de pago disponible pero no puedes ver tu estado de pago, comunícate con el soporte para conductores por WhatsApp.", latestPeriod: "Último periodo de pago disponible: ",
      verified: "Identidad verificada",
      hist: "Historial de pago semanal",
      histLede: "Seleccione un periodo de pago para ver los detalles.",
      keys: { current: "Semana actual", last: "Semana pasada", previous: "Semana anterior" },
      payDate: "Fecha de pago: ", eta: "Depósito estimado: ", etaNote: " (1–3 días hábiles después del procesamiento)",
      status: { in_progress: "En curso", pending: "Datos pendientes", available: "Disponible" },
      pendingMsg: "Aún no hay datos de pago.",
      progressMsg: "Esta semana todavía está en curso. Las cantidades aparecerán cuando se publique el periodo.",
      totalPay: "Pago total",
      orders: "Pedidos totales",
      delivery: "Pago por entregas",
      adj: "Ajustes",
      penalty: "Penalización",
      delivered: "Entregados",
      failed: "Fallidos",
      rate: "Tasa de entrega",
      days: "Días trabajados",
      foot: "Solo se muestran los tres periodos de pago más recientes.",
      out: "Cerrar sesión", unpub: "No publicado, solo vista previa", unpubBanner: "Inicio de vista previa: está viendo la factura de un conductor antes de publicarla. Los conductores no ven montos no publicados."
    },
    zh: {
      h1: "查询我的收入",
      s1: "请输入你在 DEL 登记的邮箱。我们会发一封带 6 位验证码的邮件，你只能看到自己的数据。",
      phl: "邮箱", regLabel: "登记邮箱", regPh: "请输入邮箱", latestLabel: "最新可查询账期", latestAfter: "{d}及之后的收入将在账单发布后开放查询。", cantView: "已在开放账期内工作，但无法查询工资？", contactWa: "联系司机客服",
      send: "发送验证码",
      sending: "正在发送…",
      bad: "请输入有效的邮箱地址。",
      h2: "输入验证码",
      s2: "如果该邮箱已登记，我们已发送 6 位验证码，10 分钟内有效，也请看一下垃圾邮件。",
      cb: "请到邮箱收件箱（和垃圾邮件）查看 DEL Driver Pay 发来的 6 位验证码。",
      cdl: "6 位验证码",
      verify: "验证并查看",
      verifying: "正在验证…",
      resend: "换一个邮箱",
      wrong: "验证码不对或已过期。",
      net: "出了点问题，请稍后再试。", nfTitle: "暂无工资账单", nfP1: "如果你是新司机，请等待你的第一份工资账单发布。", nfP2: "如果你在可查询的账期内已经跑过单，但仍然查不到账单，请通过 WhatsApp 联系司机客服。", latestPeriod: "目前可查询的最新账期：",
      verified: "身份已验证",
      hist: "每周收入记录",
      histLede: "选择一个计薪周期查看付款明细。",
      keys: { current: "本周", last: "上周", previous: "上上周" },
      payDate: "发薪日：", eta: "预计到账：", etaNote: "（发薪处理后 1–3 个工作日）",
      status: { in_progress: "进行中", pending: "数据待发布", available: "已发布" },
      pendingMsg: "暂无付款数据。",
      progressMsg: "本周尚未结束。等周期发布后才会显示金额。",
      totalPay: "应付合计",
      orders: "总单量",
      delivery: "派送费",
      adj: "调整",
      penalty: "罚款",
      delivered: "已送达",
      failed: "失败",
      rate: "妥投率",
      days: "出车天数",
      foot: "只显示最近三个计薪周期。",
      out: "退出", unpub: "未发布，仅预览", unpubBanner: "预览登录：你正在查看一位司机尚未发布的账单。司机看不到未发布的金额。"
    }
  };

  /* v4 backend (FAY weekly pay sheet): extra statuses and statement fields. Kept separate so UI-text edits above stay untouched. */
  var T4 = {
    en: {
      status: { not_available: "Not available yet", not_found: "Not found", review: "Contact support", load_error: "Error" },
      notAvailableMsg: "Statement Not Available Yet.", notFoundMsg: "No Pay Statement Found.",
      supportMsg: "Please Contact Driver Support.", loadErrorMsg: "Unable to Load Statement. Please Try Again Later.",
      netPay: "Net Pay", totalDelivered: "Total Delivered", secondStop: "Second Stop Delivered", payStatus: "Payment Status",
      processedNote: "\u201cProcessed\u201d means the payment has been processed. It does not mean the money has reached your bank account yet.",
      loading: "Loading your pay statement\u2026", retry: "Try again", expiredMsg: "Your session has expired. Please sign in again."
    },
    es: {
      status: { not_available: "Aún no disponible", not_found: "No encontrado", review: "Contacte soporte", load_error: "Error" },
      notAvailableMsg: "El estado de cuenta aún no está disponible.", notFoundMsg: "No se encontró su estado de pago.",
      supportMsg: "Comuníquese con el soporte para conductores.", loadErrorMsg: "No se pudo cargar el estado de cuenta. Inténtelo de nuevo más tarde.",
      netPay: "Pago neto", totalDelivered: "Total entregado", secondStop: "Entregas de segunda parada", payStatus: "Estado del pago",
      processedNote: "\u00abProcessed\u00bb significa que el pago fue procesado. No significa que el dinero ya llegó a su cuenta bancaria.",
      loading: "Cargando su estado de pago\u2026", retry: "Intentar de nuevo", expiredMsg: "Su sesi\u00f3n expir\u00f3. Inicie sesi\u00f3n de nuevo."
    },
    zh: {
      status: { not_available: "尚未生成", not_found: "无账单", review: "请联系支持", load_error: "加载失败" },
      notAvailableMsg: "账单尚未生成。", notFoundMsg: "没有找到你的工资账单。",
      supportMsg: "请联系司机支持。", loadErrorMsg: "暂时无法加载账单，请稍后再试。",
      netPay: "实发工资", totalDelivered: "总派送量", secondStop: "二次派送量（Second Stop）", payStatus: "付款状态",
      processedNote: "\u300cProcessed\u300d表示付款已处理，不代表钱已经到账。",
      loading: "正在加载你的工资账单…", retry: "重试", expiredMsg: "登录已过期，请重新登录。"
    }
  };
  Object.keys(T4).forEach(function (l) {
    Object.keys(T4[l]).forEach(function (k) {
      if (k === "status") Object.keys(T4[l].status).forEach(function (s) { T[l].status[s] = T4[l].status[s]; });
      else T[l][k] = T4[l][k];
    });
  });
  var STATUS_MSG = { not_available: "notAvailableMsg", not_found: "notFoundMsg", review: "supportMsg", load_error: "loadErrorMsg" };

  /* liveView: "" (show periods) | "loading" (re-fetching live data) | "load_error" | "support".
     Never persisted; recomputed on every mount so a live session can never render sample numbers. */
  var liveView = "";
  var loginMsg = "";
  var state = loadState();
  var lang = "en";
  var root = null;

  /* Stored demo sessions from the removed sample mode (mode/note "demo", periods without a token) are dropped: logged out. */
  function isStoredDemo(o) {
    return o.mode === "demo" || o.note === "demo" || (o.step === 3 && !o.token);
  }
  function loadState() {
    var s = { step: 1, email: "", token: "", mode: "", openKey: "previous", periods: null, note: "", exp: 0 };
    try {
      var raw = sessionStorage.getItem(STORE);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === "object" && !isStoredDemo(o)) {
          s.step = o.step || 1; s.email = o.email || ""; s.token = o.token || "";
          s.mode = o.mode || ""; s.openKey = o.openKey || "previous"; s.periods = o.periods || null; s.note = o.note || ""; s.exp = o.exp || 0;
        } else if (o && typeof o === "object") {
          try { sessionStorage.removeItem(STORE); } catch (e2) {}
        }
      }
    } catch (e) {}
    return s;
  }
  function saveState() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({
        step: state.step, email: state.email, token: state.token, mode: state.mode,
        openKey: state.openKey, periods: null, note: state.note, exp: state.exp
      }));
    } catch (e) {}
  }

  function etParts(date) {
    var parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
      weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    }).formatToParts(date).forEach(function (p) { parts[p.type] = p.value; });
    var wmap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { y: +parts.year, m: +parts.month, d: +parts.day, w: wmap[parts.weekday] };
  }
  function pad(n, w) { var s = String(n); while (s.length < w) s = "0" + s; return s; }
  function ymdFrom(p) { return pad(p.y, 4) + "-" + pad(p.m, 2) + "-" + pad(p.d, 2); }
  function addYmd(ymd, days) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
    var dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + days));
    return pad(dt.getUTCFullYear(), 4) + "-" + pad(dt.getUTCMonth() + 1, 2) + "-" + pad(dt.getUTCDate(), 2);
  }
  function allowedPeriods(now) {
    var p = etParts(now || new Date());
    var sinceSat = (p.w - 6 + 7) % 7;
    var start = addYmd(ymdFrom(p), -sinceSat);
    var keys = ["current", "last", "previous"];
    var out = [];
    for (var i = 0; i < 3; i++) {
      var ws = addYmd(start, -7 * i);
      var we = addYmd(ws, 6);
      out.push({ key: keys[i], weekStart: ws, weekEnd: we, payDate: addYmd(we, 7) });
    }
    return out;
  }

  /* Expected deposit = Pay Date + 1 business day .. Pay Date + 3 business days (Mon–Fri, Sat/Sun skipped).
     Calendar-date math on the NY pay-date string, so DST never shifts a day. */
  function dowOf(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
  }
  function addBusinessDays(ymd, n) {
    var cur = ymd, added = 0;
    while (added < n) {
      cur = addYmd(cur, 1);
      var w = dowOf(cur);
      if (w !== 0 && w !== 6) added++;
    }
    return cur;
  }
  function depositRange(payDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(payDate || ""))) return null;
    return { start: addBusinessDays(payDate, 1), end: addBusinessDays(payDate, 3) };
  }
  /* Year appears on the end date only when the range crosses into a later year than the pay date
     (e.g. pay date Jan 1, 2027 → Jan 4 – Jan 6, 2027; pay date Dec 31, 2027 → Jan 3 – Jan 5, 2028). */
  function fmtDepositRange(payDate, loc) {
    var r = depositRange(payDate);
    if (!r) return "";
    /* "Crosses into the next year" is measured from the pay period, which ends 7 days before the pay date
       (e.g. period Dec 19–25, 2026 → pay date Jan 1, 2027 → Jan 4 – Jan 6, 2027). */
    var periodEndYear = addYmd(payDate, -7).slice(0, 4);
    var crossYear = r.end.slice(0, 4) !== periodEndYear || r.start.slice(0, 4) !== periodEndYear;
    if (loc === "zh") {
      var a = (+r.start.slice(5, 7)) + "月" + (+r.start.slice(8, 10)) + "日";
      var b = (+r.end.slice(5, 7)) + "月" + (+r.end.slice(8, 10)) + "日";
      if (r.start.slice(0, 4) !== r.end.slice(0, 4)) a = r.start.slice(0, 4) + "年" + a;
      return a + "–" + (crossYear ? r.end.slice(0, 4) + "年" : "") + b;
    }
    return fmtDay(r.start, r.start.slice(0, 4) !== r.end.slice(0, 4), loc) + " – " + fmtDay(r.end, crossYear, loc);
  }
  function etaLine(p, t, loc) {
    var range = fmtDepositRange(p.payDate, loc);
    if (!range) return "";
    /* Keep the date range and the parenthetical each in one piece so a phone wraps between them, not mid-date. */
    var note = t.etaNote, lead = "", tail = "";
    var m = /^(\s*[（(])(.*)([）)])\s*$/.exec(note);
    if (m) { lead = m[1]; note = m[2]; tail = m[3]; }
    return '<div class="pl-eta">' + esc(t.eta) + '<span class="pl-nowrap">' + esc(range) + "</span>" +
      esc(lead) + '<span class="pl-nowrap">' + esc(note) + "</span>" + esc(tail) + "</div>";
  }

  var WA_GLYPH = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#fff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var WA_ARROW = '<svg class="wa-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  /* ---- Step 1 "latest available pay period" info box (Caker 23:00 ET). Data: backend action 'status' (v4.3). ---- */
  var latestStatus = null;      // {start, end} or null -> box hidden
  var statusRequested = false;
  function validPeriod(lp) {
    if (!lp || typeof lp !== "object") return null;
    var a = String(lp.start || ""), b = String(lp.end || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a) || !/^\d{4}-\d{2}-\d{2}$/.test(b) || addYmd(a, 6) !== b) return null;
    return { start: a, end: b };
  }
  function mdSlash(ymd) { return ymd.slice(5, 7) + "/" + ymd.slice(8, 10); }
  function nextDayText(end, loc) {
    var n = addYmd(end, 1);
    if (loc === "zh") return (end.slice(0, 4) !== n.slice(0, 4) ? n.slice(0, 4) + "年" : "") + (+n.slice(5, 7)) + "月" + (+n.slice(8, 10)) + "日";
    return fmtDay(n, end.slice(0, 4) !== n.slice(0, 4), loc);
  }
  function latestBoxHtml(t) {
    var lp = validPeriod(latestStatus);
    if (!lp) return "";
    var loc = lang === "zh" ? "zh" : (lang === "es" ? "es" : "en");
    var yr = lp.start.slice(0, 4) !== lp.end.slice(0, 4);
    return '<div class="pl-latest-box da-latest">' +
      '<div class="pl-lb-label">' + calIcon() + "<span>" + esc(t.latestLabel) + "</span></div>" +
      '<div class="pl-lb-dates">' + esc(fmtDay(lp.start, yr, loc) + " – " + fmtDay(lp.end, yr, loc)) + "</div>" +
      '<div class="pl-lb-note">' + esc(NEWDRV[lang] || NEWDRV.en) + "</div></div>";
  }
  function refreshLatestBox() {
    var card = root && root.querySelector(".pl-card");
    if (!card || state.step === 3) return;
    if (!card.querySelector(".da-tabs")) { if (auth && root.querySelector(".da-help")) auth.rerender(); return; }
    var old = card.querySelector(".pl-latest-box");
    var html = latestBoxHtml(T[lang] || T.en);
    if (old) { if (html) old.outerHTML = html; else old.remove(); return; }
    if (!html) return;
    var tabs = card.querySelector(".da-tabs");
    var h = card.querySelector(".da-h");
    if (h) h.insertAdjacentHTML("beforebegin", html);
  }
  function loadStatus() {
    if (statusRequested) return;
    statusRequested = true;
    api({ action: "status" }).then(function (r) {
      latestStatus = r && r.ok ? validPeriod(r.latestPeriod) : null;
      refreshLatestBox();
    }).catch(function () { latestStatus = null; refreshLatestBox(); });
  }
  var CHAT_ICON = '<svg class="pl-chat" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  /* Step 1 support button under the divider: full-width green, chat icon + label + arrow, same wa.me link as home. */
  function step1WaButton(t) {
    var wa = WA_URL;
    if (!wa) return "";
    return '<a class="pl-wa-btn" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' + CHAT_ICON +
      '<span>' + esc(t.contactWa) + '</span><span class="pl-wa-arrow" aria-hidden="true">→</span></a>';
  }

  /* Same WhatsApp driver-support button as the home page (same markup/classes, same link from DEL_CONFIG.support.whatsapp). */
  function waSupportButton() {
    var wa = WA_URL;
    if (!wa) return "";
    var t = {
      en: ["Contact Driver Support", "Chat with us on WhatsApp"],
      es: ["Contactar soporte para conductores", "Chatea con nosotros por WhatsApp"],
      zh: ["联系司机客服", "在 WhatsApp 上和我们聊天"]
    }[lang] || ["Contact Driver Support", "Chat with us on WhatsApp"];
    return '<a class="wa-full wa-support pl-nf-wa" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="wa-txt"><span class="wa-head"><span class="wa-ic">' + WA_GLYPH + '</span><b>' + esc(t[0]) + '</b>' + WA_ARROW + '</span>' +
      '<small>' + esc(t[1]) + '</small></span></a>';
  }

  /* notFound state (Caker 22:55 ET) + optional "latest available pay period" line from the backend (v4.2).
     The line is shown only when the backend sends a valid latestPeriod {start, end}. */
  function latestPeriodText(lp, t, loc) {
    if (!lp || typeof lp !== "object") return "";
    var a = String(lp.start || ""), b = String(lp.end || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a) || !/^\d{4}-\d{2}-\d{2}$/.test(b)) return "";
    if (addYmd(a, 6) !== b) return "";
    var range;
    if (loc === "zh") {
      range = (+a.slice(5, 7)) + "月" + (+a.slice(8, 10)) + "日–" +
        (a.slice(0, 4) !== b.slice(0, 4) ? b.slice(0, 4) + "年" : "") + (+b.slice(5, 7)) + "月" + (+b.slice(8, 10)) + "日";
    } else {
      range = fmtDay(a, a.slice(0, 4) !== b.slice(0, 4), loc) + " – " + fmtDay(b, a.slice(0, 4) !== b.slice(0, 4), loc);
    }
    return t.latestPeriod + range;
  }
  function showNotFound(err, t, lp) {
    var loc = lang === "zh" ? "zh" : (lang === "es" ? "es" : "en");
    var line = latestPeriodText(lp, t, loc);
    err.classList.add("is-nf");
    err.innerHTML = '<span class="pl-nf-title">' + esc(t.nfTitle) + "</span>" +
      '<span class="pl-nf-p">' + esc(t.nfP1) + "</span>" +
      '<span class="pl-nf-p">' + esc(t.nfP2) + "</span>" +
      (line ? '<span class="pl-latest">' + esc(line) + "</span>" : "") +
      waSupportButton();
  }

  function api(body) {
    if (typeof window.DEL_PAY_API === "function") return window.DEL_PAY_API(body);   /* preview mock only */
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function fmtDay(ymd, withYear, loc) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
    if (!m) return ymd;
    var dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12, 0, 0));
    if (loc === "zh") {
      return withYear ? (m[1] + "年" + (+m[2]) + "月" + (+m[3]) + "日") : ((+m[2]) + "月" + (+m[3]) + "日");
    }
    var opts = { month: "short", day: "numeric", timeZone: "UTC" };
    if (withYear) opts.year = "numeric";
    return new Intl.DateTimeFormat(loc === "es" ? "es" : "en-US", opts).format(dt);
  }
  function fmtRange(a, b, loc) {
    if (loc === "zh") {
      var ay = a.slice(0, 4), by = b.slice(0, 4), am = +a.slice(5, 7), bm = +b.slice(5, 7), ad = +a.slice(8, 10), bd = +b.slice(8, 10);
      if (ay === by && am === bm) return ay + "年" + am + "月" + ad + "–" + bd + "日";
      if (ay === by) return ay + "年" + am + "月" + ad + "日–" + bm + "月" + bd + "日";
      return ay + "年" + am + "月" + ad + "日–" + by + "年" + bm + "月" + bd + "日";
    }
    return fmtDay(a, false, loc) + " – " + fmtDay(b, true, loc);
  }

  function countText(v) {
    if (v == null || String(v).trim() === "") return "";
    var s = String(v).trim();
    if (/^\d+$/.test(s)) return Number(s).toLocaleString("en-US");
    return s;
  }
  function moneyText(v) {
    if (v == null || String(v).trim() === "") return "";
    var s = String(v).trim();
    if (/^-?\d[\d,]*(\.\d+)?$/.test(s)) {            // sheet shows plain numbers like 455.70
      var n = Number(s.replace(/,/g, ""));
      if (isFinite(n)) return (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return s;
  }
  function penaltyText(v) {
    var s = moneyText(v);
    if (!s) return "";
    if (/^\s*-/.test(s) || /^\s*\(.*\)\s*$/.test(s)) return s;
    var num = Number(s.replace(/[^0-9.]/g, ""));
    if (num === 0) return moneyText(s.replace(/^-/, ""));   // a zero penalty is $0.00, not -$0.00
    if (/^\$/.test(s)) return "-" + s;
    return "-" + s;
  }
  function isZeroMoney(s) {
    var t = String(s || "").replace(/[^0-9.]/g, "");
    return t !== "" && Number(t) === 0;
  }

  var currentUnpub = false;
  /* v4 statement: Net Pay is the sheet's Salary as-is; Payment Status is the sheet's raw value. */
  function billRowsV4(bill, t) {
    var rows = [];
    function add(label, shown) { if (shown) rows.push('<div class="pl-row"><span>' + esc(label) + "</span><b>" + esc(shown) + "</b></div>"); }
    add(t.totalDelivered, countText(bill.totalDelivered));
    add(t.secondStop, countText(bill.secondStop));
    add(t.penalty, bill.penalty == null ? "" : penaltyText(bill.penalty));
    add(t.payStatus, String(bill.paymentStatus || "").trim());
    var total = moneyText(bill.netPay);
    if (!total) return '<p class="pl-empty">' + esc(t.supportMsg) + "</p>";
    var note = /processed/i.test(String(bill.paymentStatus || "")) ? '<p class="pl-paynote">' + esc(t.processedNote) + "</p>" : "";
    return '<p class="pl-total-label">' + esc(t.netPay) + '</p><div class="pl-total">' + esc(total) + "</div>" +
      (rows.length ? '<div class="pl-rows">' + rows.join("") + "</div>" : "") + note;
  }

  function billRows(bill, t) {
    if (bill && bill.netPay != null) return billRowsV4(bill, t);
    if (!bill) return "";
    var rows = [];
    function add(label, val, asPenalty) {
      var shown = asPenalty === "count" ? String(val == null ? "" : val).trim() : (asPenalty ? penaltyText(val) : moneyText(val));
      if (!shown) return;
      rows.push('<div class="pl-row"><span>' + esc(label) + "</span><b>" + esc(shown) + "</b></div>");
    }
    add(t.orders, countText(bill.totalOrders), "count");
    add(t.delivered, countText(bill.delivered), "count");
    add(t.failed, countText(bill.failed), "count");
    add(t.delivery, bill.deliveryPay);
    add(t.adj, bill.adjustments);
    add(t.penalty, bill.penalty, true);
    add(t.rate, bill.rate);
    add(t.days, bill.days);
    var total = moneyText(bill.totalPayment);
    var totalHtml = total ? '<p class="pl-total-label">' + esc(t.totalPay) + '</p><div class="pl-total">' + esc(total) + "</div>" : "";
    if (!total && !rows.length) return '<p class="pl-empty">' + esc(t.pendingMsg) + "</p>";
    return totalHtml + (rows.length ? '<div class="pl-rows">' + rows.join("") + "</div>" : "");
  }

  function calIcon() {
    return '<svg class="pl-cal" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>';
  }
  function chev() {
    return '<svg class="pl-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  }

  function periodCard(p, t, loc) {
    var open = state.openKey === p.key;
    var body = "";
    currentUnpub = false;
    if (open) {
      if (p.status === "available") { currentUnpub = !!p.previewUnpublished; body = billRows(p.bill, t); }
      else if (p.status === "pending") body = '<p class="pl-empty">' + esc(t.pendingMsg) + "</p>";
      else if (STATUS_MSG[p.status]) body = '<p class="pl-empty">' + esc(t[STATUS_MSG[p.status]]) + "</p>";
      else body = '<p class="pl-empty">' + esc(t.progressMsg) + "</p>";
    }
    return '<button type="button" class="pl-period' + (open ? " is-open" : "") + '" data-period="' + esc(p.key) + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      '<div class="pl-top"><div><div class="pl-kicker">' + esc(t.keys[p.key] || p.key) + "</div>" +
      '<div class="pl-range">' + calIcon() + "<span>" + esc(fmtRange(p.weekStart, p.weekEnd, loc)) + "</span></div>" +
      '<div class="pl-paydate">' + esc(t.payDate + fmtDay(p.payDate, true, loc)) + "</div></div>" +
      '<div class="pl-right"><span class="pl-pill ' + (p.previewUnpublished ? "unpub" : esc(p.status)) + '">' + esc(p.previewUnpublished ? t.unpub : (t.status[p.status] || p.status)) + "</span>" + chev() + "</div></div>" +
      etaLine(p, t, loc) +
      (open ? '<div class="pl-body">' + body + "</div>" : "") +
      "</button>";
  }

  function historyView(t, loc) {
    var periods = state.periods || [];
    var note = "";
    if (state.mode === "live" && periods.some(function (p) { return p.previewUnpublished; })) note += '<div class="pl-demo-note" role="status">' + esc(t.unpubBanner) + "</div>";
    return note + '<div class="pl-card">' +
      '<div class="pl-idrow"><div class="pl-verified">' + esc(t.verified) + "</div></div>" +
      '<h2 class="pl-title">' + esc(t.hist) + "</h2>" +
      '<p class="pl-lede">' + esc(t.histLede) + "</p>" +
      '<div class="pl-periods">' + periods.map(function (p) { return periodCard(p, t, loc); }).join("") + "</div>" +
      '<p class="pl-foot">' + esc(t.foot) + "</p>" +
      '<button type="button" class="btn ghost" id="pl-out">' + esc(t.out) + "</button>" +
      "</div>";
  }


  /* ---------- v6 Wallet UI ---------- */
  var W = {
    en: { driverName: "Driver Name", verified: "Identity Verified", notYou: "Not your name? Sign out and contact Support.",
      weekly: "Weekly Earnings", weeklySub: "Your last 3 pay periods",
      keys: { current: "This Week", last: "Last Week", previous: "2 Weeks Ago", older: "3 Weeks Ago" },
      weeksAgo: "{n} weeks ago", thisWeekNote: "This week's statement ({r}) is not out yet.",
      noneTitle: "No pay statements yet", noneText: "There are no pay statements for you in the latest released pay periods. If you worked during these periods, please contact Payment Support.",
      st: { in_progress: "In Progress", available: "Released", not_available: "Pending", not_found: "No statement", review: "Contact support", load_error: "Unavailable" },
      payday: "Payday: {d}", net: "Net Payment", total: "Total Delivered", sum: "First Stop + Second Stop", first: "First Stop", second: "Second Stop",
      pen: "Penalties", calc: "Payment Calculation", fRate: "First Rate", sRate: "Second Rate", fPen: "Penalties", bonus: "Bonus", adjustment: "Adjustment",
      deposit: "Expected Bank Deposit", released: "Released on {d} (Friday payday)", wa: "WhatsApp", emailSubject: "[Payment Question] Payment question",
      ps: { paid: "Processed", bank_info: "Bank info needed", hold: "On hold", pending: "Pending" },
      bankTitle: "Bank info needed", bankText: "Please submit or update your bank information. Your payment can't be sent until your bank info is on file.",
      bankBtn: "Submit / update bank info", bankForm: "https://del-express.github.io/del-driver-payment-info/",
      invalid: "Delivery counts are under review. Your Net Payment above is the published amount.",
      progress: "This week is still in progress.", pendingMsg: "This statement has not been published yet.",
      notice: "Payments typically arrive within 1–3 business days after processing.",
      support: "Contact Payment Support", secure: "Secure & Private · DEL Driver Center", out: "Sign out" },
    es: { driverName: "Nombre del conductor", verified: "Identidad verificada", notYou: "¿No es tu nombre? Cierra sesión y contacta con soporte.",
      weekly: "Ganancias semanales", weeklySub: "Tus últimos 3 periodos de pago",
      keys: { current: "Esta semana", last: "Semana pasada", previous: "Hace 2 semanas", older: "Hace 3 semanas" },
      weeksAgo: "Hace {n} semanas", thisWeekNote: "El estado de pago de esta semana ({r}) aún no ha salido.",
      noneTitle: "Aún no hay estados de pago", noneText: "No hay estados de pago a tu nombre en los últimos periodos publicados. Si trabajaste durante estos periodos, comunícate con soporte de pagos.",
      st: { in_progress: "En curso", available: "Publicado", not_available: "Pendiente", not_found: "Sin recibo de pago", review: "Contacta con soporte", load_error: "No disponible" },
      payday: "Fecha de pago: {d}", net: "Pago neto", total: "Total de entregas", sum: "Primera entrega + Segunda entrega", first: "Primera entrega", second: "Segunda entrega",
      pen: "Deducciones", calc: "Cálculo del pago", fRate: "Tarifa de primera entrega", sRate: "Tarifa de segunda entrega", fPen: "Deducciones", bonus: "Bonificación", adjustment: "Ajuste",
      deposit: "Depósito bancario estimado", released: "Pagado el {d} (viernes de pago)", wa: "WhatsApp", emailSubject: "[Payment Question] Consulta sobre mi pago",
      ps: { paid: "Procesado", bank_info: "Falta información bancaria", hold: "Pago retenido", pending: "Pendiente" },
      bankTitle: "Falta información bancaria", bankText: "Envía o actualiza tu información bancaria. Tu pago no se puede enviar hasta que tengamos tus datos bancarios.",
      bankBtn: "Enviar / actualizar datos bancarios", bankForm: "https://del-express.github.io/del-driver-payment-info/?lang=es",
      invalid: "Las cantidades de entregas están en revisión. El pago neto de arriba es el monto publicado.",
      progress: "Esta semana todavía está en curso.", pendingMsg: "Este estado de pago aún no se ha publicado.",
      notice: "Los pagos suelen recibirse entre 1 y 3 días hábiles después de su procesamiento.",
      support: "Contactar con soporte de pagos", secure: "Seguro y privado · DEL Driver Center", out: "Cerrar sesión" },
    zh: { driverName: "司机姓名", verified: "身份已验证", notYou: "如果显示的不是您的姓名，请退出并联系客服。",
      weekly: "每周收入", weeklySub: "最近 3 个账期",
      keys: { current: "本周", last: "上周", previous: "两周前", older: "三周前" },
      weeksAgo: "{n} 周前", thisWeekNote: "本周 {r} 账单未出",
      noneTitle: "暂无工资账单", noneText: "最近已发布的账期里没有你的工资账单。如果你在这些账期内跑过单，请联系财务客服。",
      st: { in_progress: "进行中", available: "已发布", not_available: "待发布", not_found: "无账单", review: "请联系客服", load_error: "暂不可用" },
      payday: "发薪日：{d}", net: "实发工资", total: "总派送量", sum: "首派 + 二派（First Stop + Second Stop）", first: "首派 First Stop", second: "二派 Second Stop",
      pen: "罚款", calc: "工资计算方式", fRate: "首派单价", sRate: "二派单价", fPen: "罚款", bonus: "奖金", adjustment: "调整",
      deposit: "预计到账", released: "{d}（周五发薪日）发款", wa: "WhatsApp", emailSubject: "[Payment Question] 工资问题咨询",
      ps: { paid: "已处理", bank_info: "需要银行信息", hold: "暂停发放", pending: "待处理" },
      bankTitle: "需要银行信息", bankText: "请提交或更新您的银行信息。在银行信息登记之前，工资无法发放。",
      bankBtn: "提交 / 更新银行信息", bankForm: "https://del-express.github.io/del-driver-payment-info/",
      invalid: "派送件数正在核对中。上面的实发工资是财务已发布的金额。",
      progress: "本周尚未结束。", pendingMsg: "该账期账单尚未发布。",
      notice: "工资处理完成后，通常在1–3个工作日内到账。",
      support: "联系财务客服", secure: "安全加密 · DEL Driver Center", out: "退出" }
  };
  var PAY_MAILTO = "mailto:spxsupportteam@gmail.com";   /* Caker 12/13: finance support email */
  var driverName = "";
  var currentPeriod = null;       /* v6.4: running week from backend (currentPeriod), note only */            // from backend (Master Database Full Name); memory only, never stored
  function wt() { return W[lang] || W.en; }
  var SHIELD_OK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#22C55E" d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z"/><path d="m8.5 12 2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function numText(n) { return Number(n).toLocaleString("en-US"); }
  function amtNum(v) { var s = String(v == null ? "" : v).trim(); if (!/^-?\$?\s*-?[\d,]*\.?\d+$/.test(s)) return null; var n = Number(s.replace(/[$,\s]/g, "")); return isFinite(n) ? n : null; }
  function usd(n) { return (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function wDay(ymd, withYear, loc) { return fmtDay(ymd, withYear, loc); }
  function wRange(a, b, loc) {
    if (loc === "zh") return fmtRange(a, b, loc);
    return fmtDay(a, a.slice(0, 4) !== b.slice(0, 4), loc) + " – " + fmtDay(b, true, loc);
  }
  function wDepRange(dep, loc) {
    if (!dep || !/^\d{4}-\d{2}-\d{2}$/.test(dep.from || "") || !/^\d{4}-\d{2}-\d{2}$/.test(dep.to || "")) return "";
    var y = dep.from.slice(0, 4) !== dep.to.slice(0, 4);
    if (loc === "zh") return wDay(dep.from, y, loc) + "–" + wDay(dep.to, y, loc);
    return wDay(dep.from, y, loc) + " – " + wDay(dep.to, y, loc);
  }
  /* One grey line: (175 × First Rate) + (24 × Second Rate) − Penalties [+ Bonus] [± Adjustment]. Counts come from the backend. */
  function formulaText(bill, w) {
    var f = bill.formula;
    if (!f || !(f.first >= 0) || !(f.second >= 0)) return "";
    var s = "(" + numText(f.first) + " × " + w.fRate + ") + (" + numText(f.second) + " × " + w.sRate + ") − " + w.fPen;
    (f.adjustments || []).forEach(function (a) {
      var lbl = a.kind === "bonus" ? w.bonus : w.adjustment;
      s += (Number(a.amount) < 0 ? " − " : " + ") + lbl;
    });
    return s;
  }
  /* v6.2: 付款状态. Backend sends bill.payState; fall back to classifying the raw value the same way. */
  function payStateOf(b) {
    if (!b) return "";
    if (b.payState) return b.payState;
    var k = String(b.paymentStatus || "").trim().toLowerCase().replace(/[_\-]+/g, " ").replace(/\s+/g, " ");
    if (!k) return "";
    if (/^(processed|paid)$/.test(k)) return "paid";
    if (/bank/.test(k) && /(need|needed|missing|required|update)/.test(k)) return "bank_info";
    if (/^(hold|on hold|held)$/.test(k)) return "hold";
    if (/^(pending|unpaid|not paid|verify status)$/.test(k)) return "pending";
    return "other";
  }
  function payBadge(p, w) {
    if (p.status !== "available" || !p.bill) return "";
    var ps = payStateOf(p.bill);
    if (!ps) return "";
    var txt = ps === "other" ? String(p.bill.paymentStatus || "").trim() : (w.ps[ps] || ps);
    if (!txt) return "";
    return '<span class="pw-ps pw-ps-' + esc(ps) + '">' + esc(txt) + "</span>";
  }
  function bankNotice(w) {
    return '<div class="pw-bank" role="alert"><div class="pw-bank-h">⚠ ' + esc(w.bankTitle) + '</div><p>' + esc(w.bankText) + "</p>" +
      '<a class="pw-bank-btn" href="' + esc(w.bankForm) + '" target="_blank" rel="noopener noreferrer">' + esc(w.bankBtn) + " ›</a></div>";
  }
  function releasedDetail(p, w, loc, ps) {
    var b = p.bill || {};
    var net = amtNum(b.netPay);
    if (net == null) return '<p class="pw-msg">' + esc((T[lang] || T.en).supportMsg) + "</p>";
    var html = (ps === "bank_info" ? bankNotice(w) : "") + '<div class="pw-net"><div class="pw-cap">' + esc(w.net) + '</div><div class="pw-net-amt">' + esc(usd(net)) + "</div></div>";
    var tot = String(b.totalDelivered == null ? "" : b.totalDelivered).trim(), sec = String(b.secondStop == null ? "" : b.secondStop).trim();
    if (!b.countsInvalid && b.firstStop != null) {
      html += '<div class="pw-qty"><div class="pw-cap">' + esc(w.total) + '</div><div class="pw-total">' + esc(countText(tot)) + "</div>" +
        '<div class="pw-sub">' + esc(w.sum) + "</div>" +
        '<div class="pw-split"><div><div class="pw-cap">' + esc(w.first) + '</div><div class="pw-stop">' + esc(countText(b.firstStop)) + "</div></div>" +
        '<div><div class="pw-cap">' + esc(w.second) + '</div><div class="pw-stop">' + esc(countText(sec)) + "</div></div></div></div>";
    } else {
      /* Invalid counts: never show a computed First Stop; show raw values only if they look like numbers. */
      html += '<div class="pw-qty is-invalid"><div class="pw-cap">' + esc(w.total) + '</div><div class="pw-total">' + esc(/^\d[\d,]*$/.test(tot) ? countText(tot) : "—") + "</div>" +
        '<div class="pw-sub pw-warn">' + esc(w.invalid) + "</div></div>";
    }
    var pen = amtNum(b.penalty);
    html += '<div class="pw-line"><span>' + esc(w.pen) + "</span><b>" + esc(pen == null ? "$0.00" : usd(Math.abs(pen))) + "</b></div>";
    var ft = b.countsInvalid ? "" : formulaText(b, w);
    if (ft) html += '<div class="pw-calc"><div class="pw-calc-h">' + esc(w.calc) + '</div><div class="pw-formula">' + esc(ft) + "</div></div>";
    var dep = wDepRange(b.expectedDeposit, loc);
    var notPaid = ps === "bank_info" || ps === "hold" || ps === "pending";
    if (!notPaid && dep && /^\d{4}-\d{2}-\d{2}$/.test(b.releasedOn || "")) {
      html += '<div class="pw-dep">' + calIcon() + '<div><div class="pw-dep-h">' + esc(w.deposit) + '</div><div class="pw-dep-d">' + esc(dep) + "</div>" +
        '<div class="pw-dep-r">' + esc(w.released.replace("{d}", wDay(b.releasedOn, true, loc))) + "</div></div></div>";
    }
    return html;
  }
  function wPeriod(p, w, loc, latestKey) {
    var open = state.openKey === p.key;
    var st = p.status || "in_progress";
    var label = w.st[st] || st;
    var meta = "";
    if (labelWeeksAgo(p.weekEnd) === 1 && /^\d{4}-\d{2}-\d{2}$/.test(p.payDate || "")) meta = '<div class="pw-payday">' + esc(w.payday.replace("{d}", wDay(p.payDate, true, loc))) + "</div>";
    var body = "";
    var ps = st === "available" ? payStateOf(p.bill) : "";
    if (open) {
      if (st === "available") body = releasedDetail(p, w, loc, ps);
      else if (st === "in_progress") body = '<p class="pw-msg">' + esc(w.progress) + "</p>";
      else if (st === "not_available") body = '<p class="pw-msg">' + esc(w.pendingMsg) + "</p>";
      else body = '<p class="pw-msg">' + esc((T[lang] || T.en)[STATUS_MSG[st]] || w.pendingMsg) + "</p>";
    }
    return '<div class="pw-period' + (open ? " is-open" : "") + (p.key === latestKey ? " is-latest" : "") + '">' +
      '<button type="button" class="pw-head" data-period="' + esc(p.key) + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      '<div class="pw-hl"><div class="pw-key">' + esc(wKeyLabel(p, w)) + '</div><div class="pw-range">' + esc(wRange(p.weekStart, p.weekEnd, loc)) + "</div>" + meta + "</div>" +
      '<div class="pw-hr"><span class="pw-sts"><span class="pw-st pw-st-' + esc(st) + '">' + esc(label) + "</span>" + payBadge(p, w) + "</span>" + chev() + "</div></button>" +
      (open ? '<div class="pw-body">' + body + "</div>" : "") + "</div>";
  }
  /* v6.4b (Caker 12/13 18:54): relative labels by period END date (Friday F) and today's ET date.
     d = days from F to today; k = floor((d - 1) / 7): 0 = this week (note), 1 = Last Week, 2 = 2 weeks ago, n = n weeks ago.
     On Sun 12/13: 11/28-12/4 (F 12/4, d 9) = Last Week; 12/5-12/11 (F 12/11, d 2) = this week. */
  function todayEt() { return ymdFrom(etParts(new Date())); }
  function daysBetween(a, b) { return Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400000); }
  function labelWeeksAgo(weekEnd) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(weekEnd || "")) return -1;
    var d = daysBetween(weekEnd, todayEt());
    return d < 1 ? -1 : Math.floor((d - 1) / 7);
  }
  function notePeriod() {
    var today = todayEt(), dow = dowOf(today), back = (dow - 5 + 7) % 7;
    if (back === 0) back = 7;
    var end = addYmd(today, -back);
    return { weekStart: addYmd(end, -6), weekEnd: end };
  }
  function wKeyLabel(p, w) {
    var k = labelWeeksAgo(p.weekEnd);
    if (k === 0) return w.keys.current;
    if (k === 1) return w.keys.last;
    if (k === 2) return w.keys.previous;
    if (k === 3) return w.keys.older;
    if (k > 3) return w.weeksAgo.replace("{n}", k);
    return w.keys[p.key] || p.key;
  }
  function shortRange(a, b, loc) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a || "") || !/^\d{4}-\d{2}-\d{2}$/.test(b || "")) return "";
    if (loc === "zh") return (+a.slice(5, 7)) + "/" + (+a.slice(8, 10)) + "\u2013" + (+b.slice(5, 7)) + "/" + (+b.slice(8, 10));
    var M = { en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"] }[loc] || [];
    var f = function (x) { return loc === "es" ? (+x.slice(8, 10)) + " " + M[+x.slice(5, 7) - 1] : M[+x.slice(5, 7) - 1] + " " + (+x.slice(8, 10)); };
    if (loc === "en" && a.slice(5, 7) === b.slice(5, 7)) return f(a) + "\u2013" + (+b.slice(8, 10));
    return f(a) + "\u2013" + f(b);
  }
  function thisWeekNoteHtml(w, loc) {
    var cp = currentPeriod && currentPeriod.weekStart && labelWeeksAgo(currentPeriod.weekEnd) === 0 ? currentPeriod : notePeriod();
    if ((state.periods || []).some(function (p) { return p.weekStart === cp.weekStart && p.status === "available"; })) return "";   // that period is already released: no "not out yet" note
    return '<p class="pw-thisweek" role="note">' + esc(w.thisWeekNote.replace("{r}", shortRange(cp.weekStart, cp.weekEnd, loc))) + "</p>";
  }
  function latestReleasedKey(periods) {
    for (var i = 0; i < periods.length; i++) if (periods[i].status === "available") return periods[i].key;
    return "";
  }
  function walletView() {
    var w = wt(), loc = lang === "zh" ? "zh" : (lang === "es" ? "es" : "en");
    /* v6.4: the running week is never a card (note at the top instead); stacked list, no dropdown. */
    var periods = (state.periods || []).filter(function (p) { return p.key !== "current" && p.status !== "in_progress"; }), latest = latestReleasedKey(periods);
    var none = !periods.some(function (p) { return p.status === "available"; });
    var list = none
      ? '<div class="pw-none" role="status"><div class="pw-none-h">' + esc(w.noneTitle) + '</div><p>' + esc(w.noneText) + "</p></div>"
      : periods.map(function (p) { return wPeriod(p, w, loc, latest); }).join("");
    return '<div class="pw">' +
      '<div class="pw-id"><div class="pw-id-cap">' + esc(w.driverName) + '</div><div class="pw-id-name">' + esc(driverName) + "</div>" +
      '<div class="pw-id-ok">' + SHIELD_OK + "<span>" + esc(w.verified) + "</span></div>" +
      '<div class="pw-id-hint">' + esc(w.notYou) + "</div></div>" +
      thisWeekNoteHtml(w, loc) +
      '<div class="pw-card"><div class="pw-h"><h2>' + esc(w.weekly) + "</h2><p>" + esc(w.weeklySub) + "</p></div>" +
      list + "</div>" +
      '<p class="pw-notice">' + esc(w.notice) + "</p>" +
      '<div class="pw-sup"><a class="pw-support" href="' + esc(PAY_MAILTO + "?subject=" + encodeURIComponent(w.emailSubject)) + '"><span>' + esc(w.support) + "</span>" + chev() + "</a>" +
      (WA_URL ? '<a class="pw-wa" href="' + esc(WA_URL) + '" target="_blank" rel="noopener noreferrer">' + esc(w.wa) + "</a>" : "") + "</div>" +
      '<button type="button" class="pw-out" id="pl-out">' + esc(w.out) + "</button>" +
      '<p class="pw-secure">' + esc(w.secure) + "</p></div>";
  }
  /* Steps 1-2 are rendered by DEL_AUTH (separate module). This page only supplies the pay-specific pieces. */
  var auth = null;
  var NEWDRV = {
    en: "New drivers must wait until their first pay statement is published.",
    es: "Los conductores nuevos deben esperar a que se publique su primer estado de pago.",
    zh: "新司机需要等到第一份工资账单发布后才能查询。"
  };
  var HDR = { en: "My Earnings", es: "Mis ganancias", zh: "我的收入" };
  var FOOT = {
    en: ["Unable to access your pay statement?", "Contact Driver Support", "Chat on WhatsApp"],
    es: ["¿No puedes ver tu estado de pago?", "Contactar soporte para conductores", "Chatea por WhatsApp"],
    zh: ["无法查询工资账单？", "联系司机客服", "在 WhatsApp 上聊天"]
  };
  var SHIELD = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';
  function headerHtml() {
    return '<div class="da-head"><a class="da-back" href="index.html?lang=' + esc(lang) + '">' + BACK + "<span>" + esc(HDR[lang] || HDR.en) + "</span></a>" +
      '<span class="da-shield" aria-hidden="true">' + SHIELD + "</span></div>";
  }
  function footerHtml() {
    var f = FOOT[lang] || FOOT.en, wa = WA_URL;
    return '<div class="pl-divider" role="separator"></div><p class="pl-cant da-cant">' + esc(f[0]) + "</p>" +
      (wa ? '<a class="da-wa" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' + CHAT_ICON +
        '<span class="da-wa-txt"><b>' + esc(f[1]) + "</b><small>" + esc(f[2]) + '</small></span><span class="da-wa-arrow" aria-hidden="true">→</span></a>' : "");
  }
  function helpHtml() {
    var t = T[lang] || T.en, loc = lang === "zh" ? "zh" : (lang === "es" ? "es" : "en");
    var line = latestPeriodText(latestStatus, t, loc);
    return '<div class="pl-err is-nf da-nf"><span class="pl-nf-title">' + esc(t.nfTitle) + "</span>" +
      '<span class="pl-nf-p">' + esc(t.nfP1) + "</span>" +
      '<span class="pl-nf-p">' + esc(t.nfP2) + "</span>" +
      (line ? '<span class="pl-latest">' + esc(line) + "</span>" : "") + waSupportButton() + "</div>";
  }
  function getAuth() {
    if (auth || !window.DEL_AUTH) return auth;
    auth = window.DEL_AUTH.create({
      api: api, storeKey: STORE + "-auth",
      topHtml: function () { return latestBoxHtml(T[lang] || T.en); },
      footerHtml: footerHtml, headerHtml: headerHtml,
      helpHtml: helpHtml,
      onPublicInfo: function (r) { var lp = validPeriod(r.latestPeriod); if (lp) latestStatus = lp; },
      onToken: function (token, ttl) {
        state.token = token; state.exp = Date.now() + (ttl || 1800) * 1000; state.step = 3; state.mode = "live"; saveState();
        fetchLiveData();
      }
    });
    return auth;
  }
  function formView(t) { return '<div id="da-root"></div>'; }

  function render() {
    if (!root) return;
    var t = T[lang] || T.en;
    var loc = lang === "zh" ? "zh" : (lang === "es" ? "es" : "en");
    var html = '<section class="paylk" aria-label="' + esc(t.hist) + '">';
    if (state.step === 3 && (liveView || !(state.periods && state.periods.length))) html += liveStatusView(t);
    else if (state.step === 3) html += walletView();
    else html += formView(t);
    html += "</section>";
    root.innerHTML = html;
    var dr = root.querySelector("#da-root");
    if (dr && getAuth()) { auth.mount(dr, lang); }
    bind();
  }

  function liveStatusView(t) {
    if (liveView === "loading") {
      return '<div class="pl-card pl-live-status" role="status" aria-live="polite"><div class="pl-idrow"><div class="pl-verified">' + esc(t.verified) + "</div></div>" +
        '<p class="pl-loading"><span class="pl-spin" aria-hidden="true"></span>' + esc(t.loading) + "</p></div>";
    }
    var msg = liveView === "support" ? t.supportMsg : t.loadErrorMsg;
    return '<div class="pl-card pl-live-status" role="alert"><p class="pl-empty">' + esc(msg) + "</p>" +
      '<button type="button" class="btn" id="pl-retry">' + esc(t.retry) + "</button>" +
      '<button type="button" class="btn ghost" id="pl-out">' + esc(t.out) + "</button></div>";
  }

  function expiredText() { return (T[lang] || T.en).expiredMsg; }

  var keepOpen = false, expTimer = 0;
  function clearLiveSession(msg) {
    driverName = ""; currentPeriod = null; if (expTimer) { clearTimeout(expTimer); expTimer = 0; }
    state.step = 1; state.token = ""; state.periods = null; state.mode = ""; state.email = "";
    liveView = "";
    loginMsg = msg || "";
    saveState();
    if (getAuth()) auth.reset(loginMsg);
    render();
  }

  var liveSeq = 0;
  /* Re-fetch the live statement with the stored token. Never falls back to demo data. */
  function armExpiry() {
    if (expTimer) clearTimeout(expTimer);
    if (state.exp) expTimer = setTimeout(function () { clearLiveSession(expiredText()); }, Math.max(0, state.exp - Date.now()));
  }
  function fetchLiveData() {
    armExpiry();
    var seq = ++liveSeq;
    liveView = "loading";
    render();
    return api({ action: "data", token: state.token }).then(function (d) {
      if (seq !== liveSeq) return;
      applyLiveData(d);
    }).catch(function () {
      if (seq !== liveSeq) return;
      liveView = "load_error";
      render();
    });
  }

  function applyLiveData(d) {
    if (d && d.expired) { clearLiveSession(expiredText()); return; }
    if (d && d.ok && Array.isArray(d.periods) && d.periods.length && typeof d.driver === "string" && d.driver.trim()) {
      driverName = d.driver.trim();
      currentPeriod = d.currentPeriod && typeof d.currentPeriod === "object" ? d.currentPeriod : null;
      state.mode = "live";
      state.periods = d.periods;
      state.step = 3;
      liveView = "";
      if (!keepOpen) state.openKey = latestReleasedKey(d.periods);   /* default: newest released period open, others closed */
      keepOpen = false;
      saveState();
      render();
      return;
    }
    /* Live session without usable data (incl. identity conflict): show the load-error / support state, never sample numbers. */
    driverName = "";
    state.mode = "live";
    state.step = 3;
    state.periods = null;
    liveView = d && d.contactSupport ? "support" : "load_error";
    saveState();
    render();
  }

  function bind() {
    var t = T[lang] || T.en;
    var send = document.getElementById("pl-send");
    var verify = document.getElementById("pl-verify");
    var back = document.getElementById("pl-back");
    var out = document.getElementById("pl-out");
    var retry = document.getElementById("pl-retry");
    if (retry) retry.addEventListener("click", function () {
      if (state.token) fetchLiveData();
      else clearLiveSession(expiredText());
    });
    if (back) back.addEventListener("click", function () {
      state.step = 1; state.token = ""; saveState(); render();
    });
    if (out) out.addEventListener("click", function () {
      var tok = state.token;
      liveView = ""; driverName = ""; currentPeriod = null; if (expTimer) { clearTimeout(expTimer); expTimer = 0; }
      state.step = 1; state.token = ""; state.periods = null; state.mode = ""; state.email = ""; state.exp = 0;
      saveState();
      if (getAuth()) auth.reset("");
      render();
      if (tok) api({ action: "logout", token: tok }).catch(function () {});
    });
    if (send) send.addEventListener("click", function () {
      var emailEl = document.getElementById("pl-email");
      var err = document.getElementById("pl-e1");
      var d = (emailEl && emailEl.value || "").trim();
      err.textContent = ""; err.classList.remove("is-nf"); loginMsg = "";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d)) { err.textContent = t.bad; return; }
      send.disabled = true; send.textContent = t.sending;
      api({ action: "request", email: d }).then(function (r) {
        if (r && r.notFound) { showNotFound(err, t, r.latestPeriod); return; }
        if (r && r.contactSupport) { err.textContent = t.supportMsg; return; }
        if (r && r.loadError) { err.textContent = t.loadErrorMsg; return; }
        if (!r || !r.ok) { err.textContent = (r && r.error) || t.net; return; }
        state.email = d; state.step = 2; state.mode = "live"; saveState(); render();
      }).catch(function () { err.textContent = t.net; })
        .then(function () { send.disabled = false; send.textContent = t.send; });
    });
    if (verify) verify.addEventListener("click", function () {
      var codeEl = document.getElementById("pl-code");
      var err = document.getElementById("pl-e2");
      var code = (codeEl && codeEl.value || "").replace(/\D/g, "");
      err.textContent = "";
      if (code.length !== 6) { err.textContent = t.wrong; return; }
      verify.disabled = true; verify.textContent = t.verifying;
      api({ action: "verify", email: state.email, code: code }).then(function (r) {
        if (!r || !r.ok || !r.token) { err.textContent = (r && r.error) || t.wrong; return; }
        state.token = r.token;
        return api({ action: "data", token: r.token }).then(function (d) {
          applyLiveData(d);
        });
      }).catch(function () { err.textContent = t.net; })
        .then(function () { if (verify) { verify.disabled = false; verify.textContent = t.verify; } });
    });
    root.querySelectorAll("[data-period]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-period");
        state.openKey = state.openKey === key ? "" : key;
        saveState();
        render();
        /* v6: every period switch asks the backend again with the session token (server re-checks identity). */
        if (state.token) {
          var seq = ++liveSeq;
          api({ action: "data", token: state.token }).then(function (d) {
            if (seq !== liveSeq) return;
            keepOpen = true; applyLiveData(d);
          }).catch(function () {});
        }
      });
    });
  }

  function mount(el, nextLang) {
    root = el;
    lang = T[nextLang] ? nextLang : "en";
    /* Legacy "live-demo" sessions (old fallback that showed sample numbers after a real login) are re-fetched as live. */
    if (state.mode === "live-demo") state.mode = "live";
    loadStatus();
    if (state.step === 3 && state.exp && Date.now() > state.exp) { clearLiveSession(expiredText()); return; }
    if (state.step === 3) {
      if (state.token) { state.mode = "live"; fetchLiveData(); return; }
      /* No token (e.g. an old demo session): logged out. */
      clearLiveSession("");
      return;
    }
    render();
  }

  window.DEL_PAY_LOOKUP = { mount: mount, _formula: function (bill, l) { return formulaText(bill, W[l] || W.en); }, _periods: allowedPeriods, _depositRange: depositRange, _fmtDepositRange: fmtDepositRange };
})();

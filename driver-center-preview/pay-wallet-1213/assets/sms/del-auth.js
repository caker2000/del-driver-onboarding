/* DEL_AUTH — 6-digit code sign-in (SMS via Twilio Verify, or email).
   Separate module so it can later protect other Driver Center pages. Knows nothing about pay:
   the host page passes api(), the top/footer/help HTML and onToken(token).
   Backend contract (Apps Script v5, Auth.gs):
     request {channel:'sms'|'email', phone|email, lang} -> {ok:true, generic:true, to, codeTtlSec, resendAfterSec, latestPeriod?}
                                                        | {ok:false, code, retryAfterSec?}
     verify  {channel, phone|email, code} -> {ok:true, token, expiresInSec} | {ok:false, code, attemptsLeft?|retryAfterSec?} */
(function () {
  var T = {
    zh: {
      h1: "验证身份", s1: "使用你登记的手机号查询工资账单。", s1e: "使用你登记的邮箱查询工资账单。", lock: "你的工资信息受到保护。",
      tabSms: "手机（短信）", tabEmail: "邮箱", method: "接收验证码的方式",
      phoneLabel: "登记手机号", phonePh: "+1 (000) 000-0000", emailLabel: "登记邮箱", emailPh: "请输入邮箱",
      send: "发送验证码", sending: "正在发送…",
      badPhone: "请输入有效的美国手机号（10 位数字）。", badEmail: "请输入有效的邮箱地址。",
      h2: "输入验证码",
      sentSms: "如果 {to} 已在 DEL 登记，我们已发送 6 位验证码短信。",
      sentEmail: "如果 {to} 已在 DEL 登记，我们已发送 6 位验证码邮件（也请看一下垃圾邮件）。",
      expiresIn: "验证码 {t} 后过期", expired: "验证码已过期，请重新发送。",
      codeLabel: "6 位验证码", verify: "验证并查看", verifying: "正在验证…",
      resend: "重新发送验证码", resendIn: "重新发送（{s} 秒）", change: "换一个手机号或改用邮箱", changeEmail: "换一个邮箱或改用手机号",
      wrong: "验证码不对，还可以再试 {n} 次。", wrong6: "请输入 6 位数字验证码。",
      tooMany: "错误次数太多，请 {w}后再试。", rate: "请求太频繁，请 {w}后再试。",
      daily: "今天的验证码请求次数已用完，请 {w}后再试。", busy: "现在请求的人太多，请 {w}后再试，或改用另一种方式。",
      smsOff: "短信登录暂时不可用，请改用邮箱。", net: "出了点问题，请稍后再试。", support: "请联系司机客服。",
      help: "没收到验证码？", helpLead: "可能的原因：号码/邮箱不是你在 DEL 登记的。",
      noCodeHint: "没收到验证码？请查看垃圾邮件，或联系财务客服（{e}）。",   // v6.4
      min: "{n} 分钟", sec: "{n} 秒", hr: "{n} 小时"
    },
    en: {
      h1: "Verify Your Identity", s1: "Use your registered phone number to access your pay statements.", s1e: "Use your registered email to access your pay statements.", lock: "Your payment information is protected.",
      tabSms: "Phone (SMS)", tabEmail: "Email", method: "How to get your code",
      phoneLabel: "Registered Phone Number", phonePh: "+1 (000) 000-0000", emailLabel: "Registered Email", emailPh: "Enter your email",
      send: "Send Verification Code", sending: "Sending…",
      badPhone: "Enter a valid US mobile number (10 digits).", badEmail: "Enter a valid email address.",
      h2: "Enter your code",
      sentSms: "If {to} is registered with DEL, we sent a 6-digit code by text.",
      sentEmail: "If {to} is registered with DEL, we sent a 6-digit code by email (check spam too).",
      expiresIn: "Code expires in {t}", expired: "This code has expired. Please send a new one.",
      codeLabel: "6-digit code", verify: "Verify and view", verifying: "Verifying…",
      resend: "Resend code", resendIn: "Resend ({s}s)", change: "Use another number or email", changeEmail: "Use another email or phone",
      wrong: "That code is not correct. {n} tries left.", wrong6: "Enter the 6-digit code.",
      tooMany: "Too many wrong codes. Try again in {w}.", rate: "Too many requests. Try again in {w}.",
      daily: "You have used today's code requests. Try again in {w}.", busy: "Too many people are signing in right now. Try again in {w}, or use the other method.",
      smsOff: "Text message sign-in is not available right now. Please use email.", net: "Something went wrong. Try again later.", support: "Please Contact Driver Support.",
      help: "Didn't get a code?", helpLead: "The number or email may not be the one you gave DEL.",
      noCodeHint: "Didn't get a code? Check spam, or contact Payment Support ({e}).",   // v6.4
      min: "{n} min", sec: "{n} s", hr: "{n} h"
    },
    es: {
      h1: "Verifica tu identidad", s1: "Usa tu número de teléfono registrado para ver tus estados de pago.", s1e: "Usa tu correo registrado para ver tus estados de pago.", lock: "Tu información de pago está protegida.",
      tabSms: "Teléfono (SMS)", tabEmail: "Correo", method: "Cómo recibir su código",
      phoneLabel: "Número de teléfono registrado", phonePh: "+1 (000) 000-0000", emailLabel: "Correo registrado", emailPh: "Escribe tu correo",
      send: "Enviar código de verificación", sending: "Enviando…",
      badPhone: "Escriba un número de celular de EE. UU. válido (10 dígitos).", badEmail: "Escriba un correo electrónico válido.",
      h2: "Escriba su código",
      sentSms: "Si {to} está registrado con DEL, le enviamos un código de 6 dígitos por mensaje de texto.",
      sentEmail: "Si {to} está registrado con DEL, le enviamos un código de 6 dígitos por correo (revise también el spam).",
      expiresIn: "El código vence en {t}", expired: "Este código venció. Envíe uno nuevo.",
      codeLabel: "Código de 6 dígitos", verify: "Verificar y ver", verifying: "Verificando…",
      resend: "Reenviar código", resendIn: "Reenviar ({s} s)", change: "Usar otro número o correo", changeEmail: "Usar otro correo o teléfono",
      wrong: "El código no es correcto. Le quedan {n} intentos.", wrong6: "Escriba el código de 6 dígitos.",
      tooMany: "Demasiados códigos incorrectos. Inténtelo de nuevo en {w}.", rate: "Demasiadas solicitudes. Inténtelo de nuevo en {w}.",
      daily: "Ya usó las solicitudes de código de hoy. Inténtelo de nuevo en {w}.", busy: "Hay muchas personas entrando ahora. Inténtelo en {w} o use el otro método.",
      smsOff: "El inicio por mensaje de texto no está disponible ahora. Use el correo.", net: "Algo salió mal. Inténtelo de nuevo más tarde.", support: "Comuníquese con el soporte para conductores.",
      help: "¿No recibió el código?", helpLead: "Puede que el número o correo no sea el que dio a DEL.",
      noCodeHint: "¿No recibió el código? Revise el spam o comuníquese con soporte de pagos ({e}).",   // v6.4
      min: "{n} min", sec: "{n} s", hr: "{n} h"
    }
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function normPhone(raw) {
    var s = String(raw || "").trim();
    if (!s || s.length > 30 || /[^\d\s()+.\-]/.test(s)) return "";
    var d = s.replace(/\D/g, "");
    if (s.charAt(0) === "+" && d.charAt(0) !== "1") return "";
    if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1);
    return /^[2-9]\d{2}[2-9]\d{6}$/.test(d) ? "+1" + d : "";
  }
  function normEmail(raw) { var s = String(raw || "").trim().toLowerCase(); return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) ? s : ""; }
  function fmtPhoneTyping(v) {
    var d = String(v || "").replace(/\D/g, ""); if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1); d = d.slice(0, 10);
    if (!d) return "";
    if (d.length > 6) return "+1 (" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
    if (d.length > 3) return "+1 (" + d.slice(0, 3) + ") " + d.slice(3);
    return "+1 (" + d;
  }
  // "请 12 分钟后再试": minutes rounded up; under a minute -> seconds; 2 h+ -> hours.
  function waitText(sec, t) {
    sec = Math.max(1, Math.ceil(Number(sec) || 60));
    if (sec < 60) return t.sec.replace("{n}", sec);
    if (sec >= 7200) return t.hr.replace("{n}", Math.ceil(sec / 3600));
    return t.min.replace("{n}", Math.ceil(sec / 60));
  }
  function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function create(opts) {
    var st = { step: "choose", ch: "sms", raw: "", id: "", to: "", sentAt: 0, ttl: 600, gap: 60, msg: "", msgKind: "", busy: false, helpOpen: false, lockedUntil: 0 };
    var root = null, lang = "en", timer = null;
    function t() { return T[lang] || T.en; }
    function save() { if (opts.noStore) return; try { sessionStorage.setItem(opts.storeKey, JSON.stringify({ step: st.step, ch: st.ch, raw: st.raw, id: st.id, to: st.to, sentAt: st.sentAt, ttl: st.ttl, gap: st.gap })); } catch (e) {} }
    function load() {
      try { var o = JSON.parse(sessionStorage.getItem(opts.storeKey) || "null");
        if (o && o.step === "code" && o.sentAt && Date.now() - o.sentAt < (o.ttl || 600) * 1000 + 3600000) { for (var k in o) st[k] = o[k]; }
        else if (o && o.ch) { st.ch = o.ch === "email" ? "email" : "sms"; }
      } catch (e) {}
    }
    if (!opts.noStore) load();
    function expiresLeft() { return st.sentAt + st.ttl * 1000 - Date.now(); }
    function resendLeft() { return Math.max(st.sentAt + st.gap * 1000, st.lockedUntil) - Date.now(); }
    function setMsg(kind, text) { st.msgKind = kind; st.msg = text; }
    function errFor(r) {
      var x = t(), c = r && r.code;
      if (c === "rate_limited" || c === "too_frequent") return x.rate.replace("{w}", waitText(r.retryAfterSec, x));
      if (c === "daily_limit") return x.daily.replace("{w}", waitText(r.retryAfterSec, x));
      if (c === "busy") return x.busy.replace("{w}", waitText(r.retryAfterSec, x));
      if (c === "too_many_attempts") return x.tooMany.replace("{w}", waitText(r.retryAfterSec, x));
      if (c === "bad_code") return x.wrong.replace("{n}", r.attemptsLeft == null ? 4 : r.attemptsLeft);
      if (c === "sms_unavailable") return x.smsOff;
      if (c === "invalid_identifier") return st.ch === "sms" ? x.badPhone : x.badEmail;
      if (c === "not_eligible") return x.support;
      return x.net;
    }

    function validNow(v) { return st.ch === "sms" ? !!normPhone(v) : !!normEmail(v); }
    function chooseView() {
      var x = t(), sms = st.ch === "sms", can = validNow(st.raw) && !st.busy;
      return (opts.headerHtml ? opts.headerHtml() : "") + '<div class="pl-card da-card">' + (opts.topHtml ? opts.topHtml() : "") +
        '<h2 class="pl-title da-h">' + esc(x.h1) + "</h2>" +
        '<p class="pl-hint da-sub">' + esc(sms ? x.s1 : x.s1e) + "</p>" +
        '<div class="da-tabs" role="tablist" aria-label="' + esc(x.method) + '">' +
        '<button type="button" role="tab" class="da-tab' + (sms ? " is-on" : "") + '" aria-selected="' + sms + '" data-da-ch="sms">' + phoneIcon() + "<span>" + esc(x.tabSms) + "</span></button>" +
        '<button type="button" role="tab" class="da-tab' + (!sms ? " is-on" : "") + '" aria-selected="' + !sms + '" data-da-ch="email">' + mailIcon() + "<span>" + esc(x.tabEmail) + "</span></button></div>" +
        (sms
          ? '<label for="da-id">' + esc(x.phoneLabel) + '</label><input id="da-id" class="da-input" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + esc(x.phonePh) + '" value="' + esc(st.raw) + '">'
          : '<label for="da-id">' + esc(x.emailLabel) + '</label><input id="da-id" class="da-input" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="' + esc(x.emailPh) + '" value="' + esc(st.raw) + '">') +
        '<div class="pl-err da-msg' + (st.msgKind === "wait" ? " is-wait" : "") + '" id="da-e1" role="alert">' + (st.msg ? (st.msgKind === "wait" ? clockIcon() : "") + "<span>" + esc(st.msg) + "</span>" : "") + "</div>" +
        '<button type="button" class="btn da-send" id="da-send"' + (can ? "" : " disabled") + ">" + esc(st.busy ? x.sending : x.send) + "</button>" +
        '<p class="da-lock">' + lockIcon() + "<span>" + esc(x.lock) + "</span></p>" +
        (opts.footerHtml ? opts.footerHtml() : "") + "</div>";
    }
    function codeView() {
      var x = t(), left = expiresLeft(), expired = left <= 0, rl = resendLeft();
      var sent = (st.ch === "sms" ? x.sentSms : x.sentEmail).split("{to}");
      return (opts.headerHtml ? opts.headerHtml() : "") + '<div class="pl-card da-card"><h2 class="pl-title">' + esc(x.h2) + "</h2>" +
        '<div class="da-sent">' + (st.ch === "sms" ? phoneIcon() : mailIcon()) + "<p>" + esc(sent[0]) + "<b>" + esc(st.to) + "</b>" + esc(sent[1] || "") + "</p></div>" +
        '<p class="da-nocode">' + noCodeHintHtml(x) + "</p>" +
        '<label for="da-code">' + esc(x.codeLabel) + "</label>" +
        '<input id="da-code" class="da-code" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="••••••"' + (expired ? " disabled" : "") + ">" +
        '<p class="da-timer' + (expired ? " is-exp" : "") + '" id="da-timer">' + esc(expired ? x.expired : x.expiresIn.replace("{t}", mmss(left))) + "</p>" +
        '<div class="pl-err da-msg' + (st.msgKind === "wait" ? " is-wait" : "") + '" id="da-e2" role="alert">' + (st.msg ? (st.msgKind === "wait" ? clockIcon() : "") + "<span>" + esc(st.msg) + "</span>" : "") + "</div>" +
        '<button type="button" class="btn" id="da-verify"' + (expired || st.busy ? " disabled" : "") + ">" + esc(st.busy ? x.verifying : x.verify) + "</button>" +
        '<button type="button" class="btn ghost" id="da-resend"' + (rl > 0 ? " disabled" : "") + ">" + esc(rl > 0 ? x.resendIn.replace("{s}", Math.ceil(rl / 1000)) : x.resend) + "</button>" +
        '<button type="button" class="da-link" id="da-change">' + esc(st.ch === "sms" ? x.change : x.changeEmail) + "</button>" +
        '<details class="da-help" id="da-help"' + (st.helpOpen ? " open" : "") + "><summary>" + esc(x.help) + "</summary>" +
        '<p class="da-help-lead">' + esc(x.helpLead) + "</p>" + (opts.helpHtml ? opts.helpHtml() : "") + "</details></div>";
    }
    function render() {
      if (!root) return;
      var keepCode = document.getElementById("da-code"), keepId = document.getElementById("da-id");
      var kc = keepCode ? keepCode.value : "", ki = keepId ? keepId.value : null;
      root.innerHTML = st.step === "code" ? codeView() : chooseView();
      var nc = document.getElementById("da-code"); if (nc && kc && !nc.disabled) nc.value = kc;
      var ni = document.getElementById("da-id"); if (ni && ki != null && !ni.value) ni.value = ki;
      bind(); tick();
    }
    function tick() {
      clearInterval(timer);
      if (st.step !== "code") return;
      timer = setInterval(function () {
        if (!root || !document.body.contains(root)) { clearInterval(timer); return; }
        var x = t(), el = document.getElementById("da-timer"), left = expiresLeft(), rb = document.getElementById("da-resend"), rl = resendLeft();
        if (el) {
          if (left <= 0) { if (!el.classList.contains("is-exp")) render(); }
          else el.textContent = x.expiresIn.replace("{t}", mmss(left));
        }
        if (rb) { rb.disabled = rl > 0; rb.textContent = rl > 0 ? x.resendIn.replace("{s}", Math.ceil(rl / 1000)) : x.resend; }
      }, 1000);
    }
    function body(extra) {
      var b = { channel: st.ch, lang: lang };
      if (st.ch === "sms") b.phone = st.id; else b.email = st.id;
      for (var k in extra) b[k] = extra[k];
      return b;
    }
    function doRequest() {
      var x = t();
      st.busy = true; setMsg("", ""); render();
      return opts.api(body({ action: "request" })).then(function (r) {
        st.busy = false;
        if (r && r.ok) {
          st.step = "code"; st.to = r.to || st.to; st.sentAt = Date.now(); st.ttl = r.codeTtlSec || 600; st.gap = r.resendAfterSec || 60; st.lockedUntil = 0;
          if (opts.onPublicInfo) opts.onPublicInfo(r);
          save(); render(); return;
        }
        var wait = r && r.retryAfterSec && /rate_limited|too_frequent|daily_limit|busy/.test(r.code);
        setMsg(wait ? "wait" : "err", errFor(r));
        if (wait && st.step === "code") st.lockedUntil = Date.now() + r.retryAfterSec * 1000;
        render();
      }).catch(function () { st.busy = false; setMsg("err", x.net); render(); });
    }
    function bind() {
      var x = t();
      root.querySelectorAll("[data-da-ch]").forEach(function (b) {
        b.addEventListener("click", function () { var c = b.getAttribute("data-da-ch"); if (c !== st.ch) { st.ch = c; st.raw = ""; setMsg("", ""); save(); render(); var i = document.getElementById("da-id"); if (i) i.focus(); } });
      });
      var idEl = document.getElementById("da-id");
      var send = document.getElementById("da-send");
      if (idEl) idEl.addEventListener("input", function () {
        if (st.ch === "sms") {
          var p = idEl.value.trim(), d = p.replace(/\D/g, "");
          if (!/^\+(?!1)/.test(p)) {
            if (/^\+1/.test(p) || (d.length === 11 && d.charAt(0) === "1")) d = d.slice(1);
            var f = fmtPhoneTyping(d); if (f !== idEl.value) idEl.value = f;
          }
        }
        st.raw = idEl.value;
        if (send) send.disabled = !validNow(st.raw) || st.busy;
      });
      if (send) send.addEventListener("click", function () {
        st.raw = (idEl && idEl.value || "").trim();
        st.id = st.ch === "sms" ? normPhone(st.raw) : normEmail(st.raw);
        if (!st.id) { setMsg("err", st.ch === "sms" ? x.badPhone : x.badEmail); render(); return; }
        doRequest();
      });
      var verify = document.getElementById("da-verify"), codeEl = document.getElementById("da-code");
      if (codeEl) codeEl.addEventListener("input", function () { codeEl.value = codeEl.value.replace(/\D/g, "").slice(0, 6); });
      if (verify) verify.addEventListener("click", function () {
        var code = (codeEl && codeEl.value || "").replace(/\D/g, "");
        if (expiresLeft() <= 0) { render(); return; }
        if (code.length !== 6) { setMsg("err", x.wrong6); render(); return; }
        st.busy = true; setMsg("", ""); render();
        opts.api(body({ action: "verify", code: code })).then(function (r) {
          st.busy = false;
          if (r && r.ok && r.token) { clearInterval(timer); st.step = "choose"; st.sentAt = 0; save(); opts.onToken(r.token, r.expiresInSec || 1800); return; }
          setMsg(r && r.code === "too_many_attempts" ? "wait" : "err", errFor(r));
          if (r && r.code === "too_many_attempts") { st.sentAt = Date.now() - st.ttl * 1000; }   // code burned: show resend
          render();
        }).catch(function () { st.busy = false; setMsg("err", x.net); render(); });
      });
      var resend = document.getElementById("da-resend");
      if (resend) resend.addEventListener("click", function () { if (resendLeft() > 0) return; doRequest(); });
      var change = document.getElementById("da-change");
      if (change) change.addEventListener("click", function () { clearInterval(timer); st.step = "choose"; st.sentAt = 0; setMsg("", ""); save(); render(); });
      var help = document.getElementById("da-help");
      if (help) help.addEventListener("toggle", function () { st.helpOpen = help.open; });
    }
    // v6.4: small hint under the "code sent" message; the support address is a mailto link.
    function noCodeHintHtml(x) {
      var parts = String(x.noCodeHint || "").split("{e}"), mail = "spxsupportteam@gmail.com";
      return esc(parts[0]) + '<a href="mailto:' + mail + '">' + mail + "</a>" + esc(parts[1] || "");
    }
    function phoneIcon() { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>'; }
    function mailIcon() { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'; }
    function lockIcon() { return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; }
    function clockIcon() { return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'; }

    return {
      mount: function (el, nextLang, preset) {
        root = el; lang = T[nextLang] ? nextLang : "en";
        if (preset) { for (var k in preset) st[k] = preset[k]; }
        render();
      },
      reset: function (msg) { st.step = "choose"; st.sentAt = 0; setMsg(msg ? "err" : "", msg || ""); save(); render(); },
      rerender: render,
      state: st
    };
  }
  window.DEL_AUTH = { create: create, normPhone: normPhone, normEmail: normEmail, waitText: function (s, l) { return waitText(s, T[l] || T.en); }, T: T };
})();

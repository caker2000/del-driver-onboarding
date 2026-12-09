/* PREVIEW ONLY: mocked backend for payment-sms.html. No network. Sends no SMS or email. Every amount is made up.
   ?state= choose | choose-email | code | code-wrong | code-expired | rate | generic | pay   (&lang=zh|en|es)
   Demo code in the interactive flow: 123456. */
(function () {
  var q = /(?:^|[?&])state=([a-z-]+)/.exec(location.search), name = q ? q[1] : "";
  var lq = /(?:^|[?&])lang=(en|es|zh)/.exec(location.search), lang = lq ? lq[1] : "en";
  var tries = 5;
  function periods() { return window.DEL_PAY_LOOKUP._periods(new Date()); }
  function latest() { var p = periods()[2]; return { start: p.weekStart, end: p.weekEnd }; }
  function mask(ch, id) { if (ch === "sms") return "+1 (" + id.slice(2, 5) + ") •••-" + id.slice(-4); var at = id.indexOf("@"); return id.charAt(0) + "•••" + id.slice(at); }
  function idOf(b) {
    var ch = b.channel === "email" || (!b.channel && b.email != null) ? "email" : "sms";
    return { ch: ch, id: ch === "sms" ? window.DEL_AUTH.normPhone(b.phone) : window.DEL_AUTH.normEmail(b.email) };
  }
  function handle(b) {
    switch (b.action) {
      case "status": return { ok: true, latestPeriod: latest() };
      case "request": {
        var w = idOf(b);
        if (!w.id) return { ok: false, code: "invalid_identifier" };
        if (name === "rate") return { ok: false, code: "rate_limited", retryAfterSec: 720 };
        tries = 5;
        return { ok: true, generic: true, channel: w.ch, to: mask(w.ch, w.id), codeTtlSec: 600, resendAfterSec: 60, latestPeriod: latest() };
      }
      case "verify": {
        if (String(b.code) === "123456") return { ok: true, token: "preview-demo-" + Math.random().toString(36).slice(2) + "-" + Date.now().toString(36) + "-not-a-real-session-token", expiresInSec: 1800 };
        tries--;
        if (tries <= 0) return { ok: false, code: "too_many_attempts", retryAfterSec: 900 };
        return { ok: false, code: "bad_code", attemptsLeft: tries };
      }
      case "data": {
        if (!/^preview-demo-/.test(String(b.token || ""))) return { ok: false, expired: true };
        var P = periods();
        return { ok: true, previewDemo: true, driver: "Demo D.", periods: [
          { key: P[0].key, weekStart: P[0].weekStart, weekEnd: P[0].weekEnd, payDate: P[0].payDate, status: "in_progress" },
          { key: P[1].key, weekStart: P[1].weekStart, weekEnd: P[1].weekEnd, payDate: P[1].payDate, status: "not_available" },
          { key: P[2].key, weekStart: P[2].weekStart, weekEnd: P[2].weekEnd, payDate: P[2].payDate, status: "available",
            bill: { totalDelivered: "1234", secondStop: "56", penalty: "10", netPay: "999.99", paymentStatus: "Processed" } }
        ] };
      }
      case "logout": return { ok: true };
    }
    return { ok: false, error: "Bad request." };
  }
  window.DEL_PAY_API = function (body) {
    var b = JSON.parse(JSON.stringify(body || {}));
    return new Promise(function (res) { setTimeout(function () { res(handle(b)); }, b.action === "status" ? 150 : 700); });
  };

  var T = function () { return window.DEL_AUTH.T[lang] || window.DEL_AUTH.T.en; };
  var now = Date.now();
  var phone = { ch: "sms", raw: "+1 (910) 555-0101", id: "+19105550101", to: "+1 (910) •••-0101" };
  function code(extra) { var o = { step: "code", ttl: 600, gap: 60, sentAt: now - 48000 }; for (var k in phone) o[k] = phone[k]; for (var j in extra || {}) o[j] = extra[j]; return o; }
  var presets = {
    "choose": function () { return { auth: { step: "choose", ch: "sms", raw: "" } }; },
    "choose-email": function () { return { auth: { step: "choose", ch: "email", raw: "" } }; },
    "code": function () { return { auth: code() }; },
    "code-wrong": function () { return { auth: code({ msgKind: "err", msg: T().wrong.replace("{n}", 3) }) }; },
    "code-expired": function () { return { auth: code({ sentAt: now - 601000 }) }; },
    "rate": function () { return { auth: { step: "choose", ch: "sms", raw: phone.raw, msgKind: "wait", msg: T().rate.replace("{w}", window.DEL_AUTH.waitText(720, lang)) } }; },
    "generic": function () { return { auth: code({ raw: "+1 (910) 555-0177", id: "+19105550177", to: "+1 (910) •••-0177", sentAt: now - 75000, helpOpen: true }) }; },
    "pay": function () { return { pay: { token: "preview-demo-preset-not-a-real-session-token-000000000000" } }; }
  };
  window.DEL_PAY_MOCK_NOTE = {
    zh: "预览：模拟后端。不会发送真实短信或邮件，也不读取真实工资。演示验证码：123456",
    en: "Preview: mocked backend. No real text or email is sent and no real pay is read. Demo code: 123456",
    es: "Vista previa: servidor simulado. No se envía ningún mensaje ni correo real y no se lee ningún pago real. Código de demostración: 123456"
  };
  document.addEventListener("DOMContentLoaded", function () {
    if (presets[name]) window.DEL_PREVIEW_PRESET = presets[name]();
  }, { capture: true });
  if (presets[name] && document.readyState !== "loading") window.DEL_PREVIEW_PRESET = presets[name]();
})();

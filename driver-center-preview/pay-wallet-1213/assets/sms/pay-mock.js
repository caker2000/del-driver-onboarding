/* PREVIEW ONLY — mock backend for the Wallet UI preview. No network, no SMS/email, no real driver data.
   Every name, amount, count and date below is made up. ?scenario= main | nodate | bonus | invalid | conflict | signedout  (&lang=en|es|zh)
   Demo sign-in code: 123456. */
(function () {
  var q = new URLSearchParams(location.search);
  var SC = q.get("scenario") || "main";
  var LANG = q.get("lang") || "en";
  var STORE = "del-pay-sms-v1";
  window.__mock = { dataCalls: 0, lastBody: null, sc: SC };
  function tok() { return "preview-demo-" + Math.random().toString(36).slice(2) + "-not-a-real-session-token-0000000000"; }
  // start signed in (except "signedout")
  try {
    sessionStorage.removeItem(STORE + "-auth");
    if (SC === "signedout") sessionStorage.removeItem(STORE);
    else sessionStorage.setItem(STORE, JSON.stringify({ step: 3, token: tok(), mode: "live", openKey: "", periods: null, exp: Date.now() + 30 * 60000 }));
  } catch (e) {}
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function periods() { return window.DEL_PAY_LOOKUP._periods(new Date()); }
  function data() {
    if (SC === "conflict") return { ok: false, contactSupport: true, error: "Please Contact Driver Support." };
    var P = periods();
    var prevBill = { totalDelivered: "199", secondStop: "24", penalty: "0", netPay: "304.70", paymentStatus: "Processed", firstStop: "175", formula: { first: 175, second: 24, adjustments: [] } };
    if (SC === "main" || SC === "bonus") { prevBill.releasedOn = "2026-12-11"; prevBill.expectedDeposit = { from: "2026-12-14", to: "2026-12-16" }; }
    if (SC === "bonus") { prevBill.netPay = "329.70"; prevBill.formula.adjustments = [{ kind: "bonus", amount: 25 }]; prevBill.adjustments = prevBill.formula.adjustments; }
    if (SC === "invalid") prevBill = { totalDelivered: "20", secondStop: "24", penalty: "0", netPay: "30.00", paymentStatus: "", countsInvalid: true };
    return { ok: true, verified: true, driver: "Sandra Vargas", periods: [
      { key: "current", weekStart: P[0].weekStart, weekEnd: P[0].weekEnd, status: "in_progress" },
      { key: "last", weekStart: P[1].weekStart, weekEnd: P[1].weekEnd, payDate: P[1].payDate, status: "not_available" },
      { key: "previous", weekStart: P[2].weekStart, weekEnd: P[2].weekEnd, status: "available", bill: prevBill }
    ] };
  }
  function handle(b) {
    switch (b.action) {
      case "status": { var p = periods()[2]; return { ok: true, latestPeriod: { start: p.weekStart, end: p.weekEnd } }; }
      case "request": return { ok: true, generic: true, channel: b.channel || "sms", to: "+1 (910) •••-0000", codeTtlSec: 600, resendAfterSec: 60 };
      case "verify": return String(b.code) === "123456" ? (SC === "signedout" && (SC = "main"), { ok: true, token: tok(), expiresInSec: 1800 }) : { ok: false, code: "bad_code", attemptsLeft: 4 };
      case "data":
        window.__mock.dataCalls++; window.__mock.lastBody = b;
        if (!/^preview-demo-/.test(String(b.token || ""))) return { ok: false, expired: true };
        return data();
      case "logout": return { ok: true };
    }
    return { ok: false, error: "Bad request." };
  }
  window.DEL_PAY_API = function (body) {
    var b = JSON.parse(JSON.stringify(body || {}));
    return new Promise(function (res) { setTimeout(function () { res(handle(b)); }, b.action === "data" ? 250 : 400); });
  };
  var NOTE = { zh: "预览演示：模拟数据，不连真实后台，不发短信。演示验证码 123456", en: "Preview: mock data, no real backend, no SMS. Demo code 123456", es: "Vista previa: datos simulados, sin servidor real ni SMS. Código 123456" };
  var LBL = {
    zh: { main: "已发布 + 已发款（有到账日期）", nodate: "已发布，但没有实际发款日期", bonus: "有 Bonus 加项", invalid: "件数异常（二派 > 总数）", conflict: "身份冲突：不返回工资", signedout: "已退出（登录页）" },
    en: { main: "Released + paid (deposit dates)", nodate: "Released, no actual payment date", bonus: "With a Bonus", invalid: "Invalid counts (Second > Total)", conflict: "Identity conflict: no pay data", signedout: "Signed out (login)" },
    es: { main: "Publicado + pagado (fechas de depósito)", nodate: "Publicado, sin fecha real de pago", bonus: "Con bono", invalid: "Cantidades inválidas (2ª > total)", conflict: "Conflicto de identidad: sin datos", signedout: "Sesión cerrada (inicio)" }
  };
  document.addEventListener("DOMContentLoaded", function () {
    var l = LBL[LANG] ? LANG : "en";
    var bar = document.createElement("div");
    bar.className = "pw-demo";
    bar.setAttribute("style", "background:#FFF7E0;border-bottom:1px solid #F0D68A;color:#7A5B00;font:12px/1.4 system-ui,sans-serif;padding:8px 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:100%");
    var opts = Object.keys(LBL[l]).map(function (k) { return '<option value="' + k + '"' + (k === SC ? " selected" : "") + ">" + LBL[l][k] + "</option>"; }).join("");
    bar.innerHTML = "<span>" + NOTE[l] + '</span><select id="pw-sc" aria-label="scenario" style="max-width:100%;font-size:13px;padding:4px">' + opts + "</select>";
    document.body.insertBefore(bar, document.body.firstChild);
    bar.querySelector("select").addEventListener("change", function (e) {
      var u = new URL(location.href); u.searchParams.set("scenario", e.target.value);
      u.searchParams.set("lang", (document.documentElement.lang || "en").slice(0, 2)); location.href = u.toString();
    });
  });
})();

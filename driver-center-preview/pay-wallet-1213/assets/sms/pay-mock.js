/* PREVIEW ONLY — mock backend for the Wallet UI preview. No network, no SMS/email, no real driver data.
   Every name, amount, count and date below is made up. ?scenario= main | noperiods | lastunreleased | lastpaid | bonus | invalid | conflict | signedout | noid | bankinfo | hold | pending | unknown | blank  (&lang=en|es|zh)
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
  function addD(ymd, n) { var d = new Date(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10) + n)); return d.toISOString().slice(0, 10); }
  function hol(y) {
    var out = {}, p2 = function (n) { return (n < 10 ? "0" : "") + n; }, Y = function (mo, dd) { return y + "-" + p2(mo) + "-" + p2(dd); };
    var dow = function (s) { return new Date(s + "T12:00:00Z").getUTCDay(); };
    var nth = function (mo, dw, n) { var d = Y(mo, 1); while (dow(d) !== dw) d = addD(d, 1); return addD(d, 7 * (n - 1)); };
    var last = function (mo, dw) { var d = mo === 12 ? y + "-12-31" : addD(Y(mo + 1, 1), -1); while (dow(d) !== dw) d = addD(d, -1); return d; };
    var fixed = function (mo, dd) { var d = Y(mo, dd), w = dow(d); if (w === 0) out[addD(d, 1)] = 1; else if (w !== 6) out[d] = 1; };
    fixed(1, 1); out[nth(1, 1, 3)] = 1; out[nth(2, 1, 3)] = 1; out[last(5, 1)] = 1; fixed(6, 19); fixed(7, 4); out[nth(9, 1, 1)] = 1; out[nth(10, 1, 2)] = 1; fixed(11, 11); out[nth(11, 4, 4)] = 1; fixed(12, 25);
    return out; }
  function bd(ymd, n) { var d = ymd, l = n; while (l > 0) { d = addD(d, 1); var w = new Date(d + "T12:00:00Z").getUTCDay(); if (w !== 0 && w !== 6 && !hol(+d.slice(0, 4))[d]) l--; } return d; }
  function depAfter(fri) { return { from: bd(fri, 1), to: bd(fri, 3) }; }
  // v6.4: the running week is returned as currentPeriod (one-line note). periods = the 3 most recent RELEASED periods.
  // Real sheet on 12/13: weekly tabs 1128-1204 and 1121-1127 exist, there is no 1205-1211 tab, so the 3 released
  // periods shown are 11/28-12/4, 11/21-11/27 and 11/14-11/20 (the last one only if it is released).
  // "lastpaid" = 12/5-12/11 has been released, so the list is 12/5, 11/28, 11/21.
  function per(key, ws) { return { key: key, weekStart: ws, weekEnd: addD(ws, 6) }; }
  function bill(total, second, net, fri, status) {
    var b = { totalDelivered: String(total), secondStop: String(second), penalty: "0", netPay: net, paymentStatus: status || "", firstStop: String(total - second), formula: { first: total - second, second: second, adjustments: [] } };
    if (status === "Processed") b.payState = "paid";
    b.releasedOn = fri; b.expectedDeposit = depAfter(fri);
    return b;
  }
  function prevBillFor(P) {
    var prevBill = { totalDelivered: "199", secondStop: "24", penalty: "0", netPay: "304.70", paymentStatus: "Processed", payState: "paid", firstStop: "175", formula: { first: 175, second: 24, adjustments: [] } };
    prevBill.releasedOn = P[2].payDate; prevBill.expectedDeposit = depAfter(P[2].payDate);
    if (SC === "bonus") { prevBill.netPay = "329.70"; prevBill.formula.adjustments = [{ kind: "bonus", amount: 25 }]; prevBill.adjustments = prevBill.formula.adjustments; }
    var PS = { bankinfo: ["NEED Bank Info", "bank_info"], hold: ["HOLD", "hold"], pending: ["Pending", "pending"], unknown: ["Check with finance", "other"], blank: ["", ""] }[SC];
    if (PS) {
      prevBill.paymentStatus = PS[0];
      if (PS[1]) prevBill.payState = PS[1]; else delete prevBill.payState;
      if (PS[1] === "bank_info" || PS[1] === "hold" || PS[1] === "pending") { delete prevBill.releasedOn; delete prevBill.expectedDeposit; }
    }
    if (SC === "invalid") prevBill = { totalDelivered: "20", secondStop: "24", penalty: "0", netPay: "30.00", paymentStatus: "", countsInvalid: true };
    return prevBill;
  }
  function data() {
    if (SC === "conflict") return { ok: false, contactSupport: true, error: "Please Contact Driver Support." };
    var P = periods();
    var cur = { weekStart: P[0].weekStart, weekEnd: P[0].weekEnd, status: "in_progress" };
    var w3 = addD(P[2].weekStart, -7), w4 = addD(P[2].weekStart, -14);        // 11/21 and 11/14
    var name = SC === "noid" ? "Demo NoId Driver" : "Sandra Vargas";
    if (SC === "noperiods") {   // Feng Gu-like: roster driver whose only statement is older than the released periods shown
      name = "SH-Demo  Old".replace(/^SH-\s*/, "").replace(/\s+/g, " ");
      return { ok: true, verified: true, driver: name, currentPeriod: cur, periods: [
        Object.assign(per("previous", P[2].weekStart), { status: "not_found" }),
        Object.assign(per("older", w3), { status: "not_found" }),
        Object.assign(per("p" + w4, w4), { status: "not_found" })
      ] };
    }
    var pb = prevBillFor(P);
    if (SC === "lastpaid") {
      return { ok: true, verified: true, driver: name, currentPeriod: cur, periods: [
        { key: "last", weekStart: P[1].weekStart, weekEnd: P[1].weekEnd, payDate: P[1].payDate, status: "available",
          bill: { totalDelivered: "250", secondStop: "40", penalty: "10.00", netPay: "380.50", paymentStatus: "", firstStop: "210", formula: { first: 210, second: 40, adjustments: [] }, releasedOn: P[1].payDate, expectedDeposit: depAfter(P[1].payDate) } },
        Object.assign(per("previous", P[2].weekStart), { status: "available", bill: pb, payDate: P[2].payDate }),
        Object.assign(per("older", w3), { status: "available", bill: bill(160, 20, "255.00", addD(w3, 13), "Processed") })
      ] };
    }
    return { ok: true, verified: true, driver: name, currentPeriod: cur, periods: [
      Object.assign(per("previous", P[2].weekStart), { status: "available", bill: pb, payDate: P[2].payDate }),
      Object.assign(per("older", w3), { status: "available", bill: bill(160, 20, "255.00", addD(w3, 13), "Processed") }),
      Object.assign(per("p" + w4, w4), { status: "available", bill: bill(140, 10, "231.00", addD(w4, 13), "Processed") })
    ] };
  }
  function handle(b) {
    switch (b.action) {
      case "status": { var p = periods()[2]; return { ok: true, latestPeriod: { start: p.weekStart, end: p.weekEnd } }; }
      case "request": return { ok: true, generic: true, channel: b.channel || "sms", to: b.channel === "email" ? "d•••@example.com" : "+1 (910) •••-0000", codeTtlSec: 600, resendAfterSec: 60 };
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
    zh: { main: "已发布 + 已发款（有到账日期）", noperiods: "花名册司机，最近已发布账期没有账单（暂无工资账单）", lastpaid: "上周 12/5–12/11 已发布（周五 12月18日 发薪）", bonus: "有 Bonus 加项", invalid: "件数异常（二派 > 总数）", conflict: "身份冲突：不返回工资", signedout: "已退出（登录页）", noid: "没有 DEL ID 的司机", bankinfo: "状态：需要银行信息 NEED Bank Info", hold: "状态：HOLD 暂停发放", pending: "状态：Pending 待处理", unknown: "状态：未知值（原样显示）", blank: "状态：空白（不显示标签）" },
    en: { main: "Released + paid (deposit dates)", noperiods: "Roster driver with no statement in the released periods (No pay statements yet)", lastpaid: "Last Week 12/5–12/11 released (Friday Dec 18)", bonus: "With a Bonus", invalid: "Invalid counts (Second > Total)", conflict: "Identity conflict: no pay data", signedout: "Signed out (login)", noid: "Driver without a DEL ID", bankinfo: "Status: NEED Bank Info", hold: "Status: HOLD", pending: "Status: Pending", unknown: "Status: unknown value (shown as-is)", blank: "Status: blank (no badge)" },
    es: { main: "Publicado + pagado (fechas de depósito)", noperiods: "Conductor registrado sin recibos en los periodos publicados (Aún no hay estados de pago)", lastpaid: "Semana pasada 12/5–12/11 publicada (viernes 18 dic)", bonus: "Con bono", invalid: "Cantidades inválidas (2ª > total)", conflict: "Conflicto de identidad: sin datos", signedout: "Sesión cerrada (inicio)", noid: "Conductor sin DEL ID", bankinfo: "Estado: NEED Bank Info", hold: "Estado: HOLD", pending: "Estado: Pending", unknown: "Estado: valor desconocido (tal cual)", blank: "Estado: vacío (sin etiqueta)" }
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

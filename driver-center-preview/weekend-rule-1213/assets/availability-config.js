/* PREVIEW ONLY. Weekend-rule preview of the Weekly Schedule page.
   Nothing here talks to Google: the Apps Script address below is a placeholder, and every request to it is answered
   inside the browser by this file (a dry run). The page itself is the real new page code. */
window.DEL_AVAILABILITY_CONFIG = {
  execUrl: "https://script.google.com/macros/s/PREVIEW-DRY-RUN/exec",
  EXTERNAL_WEEKS: {}
};
(function () {
  var EXEC = window.DEL_AVAILABILITY_CONFIG.execUrl;
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  var MSG = {
    en: "You must be available to work at least one day on the weekend (Saturday or Sunday).",
    es: "Debes estar disponible para trabajar al menos un d\u00eda del fin de semana (s\u00e1bado o domingo).",
    zh: "\u60a8\u5fc5\u987b\u9009\u62e9\u5468\u516d\u6216\u5468\u65e5\u81f3\u5c11\u4e00\u5929\u51fa\u52e4\u3002"
  };
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function etParts(d) {
    var o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(d).forEach(function (p) { o[p.type] = p.value; });
    return o;
  }
  function weeks() {
    // "next week" = the Monday after today (ET); its submission window closes on the Sunday before it (today if today is Sunday)
    var p = etParts(new Date()), wd = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday);
    var base = Date.UTC(+p.year, +p.month - 1, +p.day, 12);
    var mon = base + (7 - wd) * 86400000, sunClose = mon - 86400000;
    function ymd(ms) { var d = new Date(ms); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); }
    var keys = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    var dates = keys.map(function (k, i) { var d = new Date(mon + i * 86400000); return { key: k, iso: ymd(mon + i * 86400000), md: pad(d.getUTCMonth() + 1) + "/" + pad(d.getUTCDate()), day: k }; });
    var f = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
    var label = f.format(new Date(mon)) + " \u2013 " + f.format(new Date(mon + 6 * 86400000));
    var next = { weekId: ymd(mon), label: label, dates: dates, open: true, reason: "open", opensAt: ymd(mon - 4 * 86400000) + "T00:00:00-05:00", closesAt: ymd(sunClose) + "T23:59:59-05:00", nextOpensAt: "" };
    var prevMon = mon - 7 * 86400000;
    var thisW = { weekId: ymd(prevMon), label: "", dates: [], open: false, reason: "no_future_days", opensAt: "", closesAt: "", editableDays: [], lockedDays: [], firstSubmitOnly: true };
    return { next: next, thisW: thisW };
  }
  function json(o, status) { return new Response(JSON.stringify(o), { status: status || 200, headers: { "content-type": "application/json" } }); }
  window.fetch = function (url, opts) {
    var u = String(url && url.url ? url.url : url);
    if (u.indexOf(EXEC) !== 0) return realFetch ? realFetch(url, opts) : Promise.reject(new Error("offline"));
    var w = weeks();
    if (!opts || !opts.method || String(opts.method).toUpperCase() === "GET") {
      var g = { ok: true, service: "PREVIEW dry run", options: ["0", "100+", "150+", "200+"], pin: "off", backupFormUrl: "", thisWeek: w.thisW, nextWeek: w.next };
      for (var k in w.next) g[k] = w.next[k];
      return Promise.resolve(json(g));
    }
    var b = {}; try { b = JSON.parse(opts.body || "{}"); } catch (e) {}
    var d = b.days || {};
    if (d.sat === "0" && d.sun === "0") {
      // same answer the real backend gives (tested separately in tests/test-weekend.js)
      return Promise.resolve(json({ ok: false, code: "weekend", field: "sat", error: MSG.en, messages: MSG }));
    }
    var keys = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], wd = keys.filter(function (k) { return d[k] && d[k] !== "0"; }).length;
    return Promise.resolve(json({ ok: true, confirmationId: "PREVIEW-NOT-SENT", weekId: w.next.weekId, label: w.next.label, dates: w.next.dates, submittedAt: new Date().toISOString(), days: d, workingDays: wd, replaced: false, source: "preview-dry-run" }));
  };
  // never read or write the shared schedule cache (other previews on this site use the same key)
  try {
    var gi = Storage.prototype.getItem, si = Storage.prototype.setItem;
    Storage.prototype.getItem = function (k) { return k === "del.avail.v1" ? null : gi.apply(this, arguments); };
    Storage.prototype.setItem = function (k, v) { if (k === "del.avail.v1") return; return si.apply(this, arguments); };
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div");
    bar.setAttribute("style", "background:#FEF3C7;color:#92400E;font:600 12px/1.35 system-ui,sans-serif;text-align:center;padding:6px 10px;border-bottom:1px solid #FDE68A");
    bar.textContent = "PREVIEW \u00b7 test copy: nothing you tap here is sent or saved \u00b7 \u9884\u89c8\u7248\uff0c\u4e0d\u4f1a\u63d0\u4ea4\u4efb\u4f55\u6570\u636e";
    document.body.insertBefore(bar, document.body.firstChild);
  });
})();

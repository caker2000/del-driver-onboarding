// Minimal in-memory Apps Script shim (SpreadsheetApp / Utilities / LockService / CacheService /
// Session / PropertiesService). Used by the node tests AND by the GitHub Pages preview.
(function (G) {
  function Sheet(name) { this.name = name; this.rows = []; this.writes = 0; }
  Sheet.prototype.getName = function () { return this.name; };
  Sheet.prototype.getLastRow = function () { for (var i = this.rows.length; i > 0; i--) if (this.rows[i - 1] && this.rows[i - 1].some(function (x) { return x !== '' && x != null; })) return i; return 0; };
  Sheet.prototype.setFrozenRows = function () {};
  Sheet.prototype.hideColumns = function (c) { (this.hidden = this.hidden || []).push(c); };
  Sheet.prototype.getProtections = function () { return this.prot || []; };
  Sheet.prototype.protect = function () { var sh = this, p = { warn: false, setDescription: function () { return p; }, setWarningOnly: function (b) { p.warn = b; return p; } }; sh.prot = [p]; return p; };

  Sheet.prototype.getRange = function (r, c, nr, nc) {
    var sh = this; nr = nr || 1; nc = nc || 1;
    var rng = {
      getValues: function () { var out = []; for (var i = 0; i < nr; i++) { var row = sh.rows[r - 1 + i] || []; var o = []; for (var j = 0; j < nc; j++) o.push(row[c - 1 + j] == null ? '' : row[c - 1 + j]); out.push(o); } return out; },
      getDisplayValues: function () { return rng.getValues().map(function (r) { return r.map(String); }); },
      setValues: function (v) { if (G.__shimFailWrites) throw new Error('Service unavailable'); sh.writes++; for (var i = 0; i < nr; i++) { while (sh.rows.length < r + i) sh.rows.push([]); var row = sh.rows[r - 1 + i]; for (var j = 0; j < nc; j++) row[c - 1 + j] = v[i][j]; } return rng; },
      setNumberFormat: function () { return rng; }
    };
    return rng;
  };
  function SS() { this.sheets = {}; this.order = []; }
  SS.prototype.getSheetByName = function (n) { return this.sheets[n] || null; };
  SS.prototype.insertSheet = function (n) { var s = new Sheet(n); this.sheets[n] = s; this.order.push(n); return s; };
  G.__pt = 1;
  SS.prototype.getSheets = function () { var me = this; return this.order.map(function (n) { return me.sheets[n]; }); };
  var active = new SS();
  G.SpreadsheetApp = { getActive: function () { return active; }, flush: function () {}, __reset: function () { active = new SS(); return active; }, __new: function () { return new SS(); }, ProtectionType: { SHEET: 'SHEET', RANGE: 'RANGE' } };

  function parts(d, tz) {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    var o = {}; f.formatToParts(d).forEach(function (p) { o[p.type] = p.value; }); if (o.hour === '24') o.hour = '00'; return o;
  }
  var uuidN = 0;
  G.Utilities = {
    formatDate: function (d, tz, pat) { var p = parts(d, tz); return pat.replace('yyyy', p.year).replace('yy', p.year.slice(2)).replace('MM', p.month).replace('dd', p.day).replace('HH', p.hour).replace('mm', p.minute).replace('ss', p.second); },
    getUuid: function () { uuidN++; var s = (Math.random().toString(16).slice(2) + '00000000').slice(0, 8); return s + ('0000' + uuidN.toString(16)).slice(-4) + '-0000-4000-8000-000000000000'; }
  };
  // Script lock: a single global flag. G.__lockHeld simulates another execution holding it.
  var held = false;
  G.LockService = { getScriptLock: function () { var mine = false; return {
    tryLock: function () { if (held || G.__lockBusy) return false; held = mine = true; G.__lockAcquired = (G.__lockAcquired || 0) + 1; return true; },
    releaseLock: function () { if (mine) { held = false; mine = false; } } }; }, __isHeld: function () { return held; } };
  var cache = {};
  G.CacheService = { getScriptCache: function () { return { get: function (k) { return cache[k] || null; }, put: function (k, v) { cache[k] = v; }, remove: function (k) { delete cache[k]; } }; }, getDocumentCache: function () { return G.CacheService.getScriptCache(); } };
  G.__props = {};
  G.PropertiesService = { getScriptProperties: function () { return { getProperties: function () { var o = {}; for (var k in G.__props) o[k] = G.__props[k]; return o; }, getProperty: function (k) { return G.__props[k] == null ? null : G.__props[k]; } }; } };
  G.__email = '';
  G.Session = { getActiveUser: function () { return { getEmail: function () { return G.__email; } }; } };
})(typeof globalThis !== 'undefined' ? globalThis : window);

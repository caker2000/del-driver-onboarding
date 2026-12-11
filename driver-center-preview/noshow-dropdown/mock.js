// Preview-only mock backend: runs the REAL NoShowCore.gs/NoShow.gs logic on an in-memory sheet.
(function () {
  var OFFSET = 0, NET_DOWN = false, DAY = 86400000;
  var _nsNow = nsNow_;
  nsNow_ = function (ctx) { return (ctx && ctx.now) ? ctx.now : new Date(Date.now() + OFFSET); };
  __props = {};

  function seed() {
    SpreadsheetApp.__reset();
    var ss = SpreadsheetApp.getActive(), base = Date.now();
    var M = { user: 'lisa.manager@example.com', role: 'manager' }, T = {};
    function at(daysAgo, hh, who, name, st) {
      var d = new Date(base - daysAgo * DAY); var c = { user: who.user, role: who.role, now: d };
      var r = nsSafe_(function () { return nsCoreSubmit_(ss, c, name, st, { confirmBan: true, confirmSimilar: true }); }); if (!r.ok) console.warn(r);
    }
    at(21, 0, M, 'Derek Vaughn', 'No-show');
    at(12, 0, T, 'Derek Vaughn', 'Route Refusal');
    at(11, 0, M, 'Derek Vaughn', 'Banned');
    at(9, 0, M, 'Carlos Martinez', 'No-show');
    at(6, 0, T, 'Carlos Martinez', 'Late Cancellation');
    at(4, 0, M, 'Brianna Ortiz', 'Late Cancellation');
    at(40, 0, M, 'Kevin Brooks', 'No-show');      // older than 30 days → not counted
    at(3, 0, T, 'Shawn Peterson', 'Banned');
    at(0, 0, M, 'Tanya Wells', 'No-show');
    at(0, 0, T, 'Luis Romero', 'Route Refusal');
  }
  seed();

  // Fake data (shape = live getDispatchData output), incl. the search index and driver status.
  var ST = { 'Carlos Martinez': 'Active Driver', 'Brianna Ortiz': 'Working – Missing Bank Info', 'Marcus Hill': 'Active Driver', 'Tanya Wells': 'Review Required',
    'Derek Vaughn': 'Active Driver', 'Jasmine Reed': 'Active Driver', 'Andre Coleman': 'Inactive', 'Kevin Brooks': 'Active Driver', 'Ruth Delgado': 'Active Driver',
    'Shawn Peterson': 'Active Driver', 'Nadia Flores': 'Working – Missing Bank Info', 'Owen Price': 'Active Driver', 'Bessy Escoto': 'Active Driver', 'Luis Romero': 'Active Driver',
    'Grace Kim': 'Review Required', 'Bruno Silva': 'Active Driver', 'Alice Moreno': 'Working – Missing Bank Info', 'Nora Nobody': 'Inactive', 'Bessie Nolan': 'Active Driver',
    'Bertha Stone': 'Active Driver', 'Genesis Y Escoto': 'Active Driver' };
  var AVAIL = [['Carlos Martinez', 180], ['Brianna Ortiz', 150], ['Marcus Hill', 200], ['Tanya Wells', 150], ['Derek Vaughn', 200], ['Jasmine Reed', 150],
    ['Andre Coleman', 100], ['Kevin Brooks', 150], ['Ruth Delgado', 200], ['Shawn Peterson', 150], ['Nadia Flores', 100], ['Owen Price', 150]];
  var LEFT = [{ route: '15C', name: 'Bessy Escoto' }, { route: '1A', name: 'Luis Romero' }, { route: '1B', name: 'Grace Kim' }, { route: '2A', name: 'Shawn Peterson' },
    { route: '3B', name: 'Bruno Silva' }, { route: '4A', name: 'Alice Moreno' }, { route: '4B', name: 'alice moreno' }];
  var SUBMITTED = ['Bruno Silva', 'Alice Moreno', 'Luis Romero'].concat(AVAIL.map(a => a[0]));
  var ROSTER = SUBMITTED.concat(['Bessy Escoto', 'Grace Kim', 'Nora Nobody', 'Bessie Nolan', 'Bertha Stone', 'Genesis Y Escoto']);
  var SEARCH = { assigned: [], notSubmitted: [] };
  (function () {
    LEFT.forEach(function (l) { var k = l.name.toLowerCase(); var x = SEARCH.assigned.filter(a => a.name.toLowerCase() === k)[0];
      if (x) x.routes.push(l.route); else { var nm = l.name.replace(/\b\w/g, c => c.toUpperCase()); SEARCH.assigned.push({ name: nm, routes: [l.route], submitted: SUBMITTED.some(n => n.toLowerCase() === k), dstatus: ST[nm] || '' }); } });
    ROSTER.forEach(function (n) { var k = n.toLowerCase(); if (SUBMITTED.some(x => x.toLowerCase() === k) || LEFT.some(l => l.name.toLowerCase() === k)) return; SEARCH.notSubmitted.push({ name: n, dstatus: ST[n] || '' }); });
    SEARCH.notSubmitted.sort((a, b) => a.name.localeCompare(b.name));
  })();
  function getDispatchData() {
    var iso = nsTodayIso_({}), list = AVAIL.map(function (a) { return { name: a[0], vol: a[1], dstatus: ST[a[0]] || '' }; });
    var out = { syncedAt: nsFmt_(nsNow_({}), 'HH:mm:ss'), engine: 'preview', sheet: '工作表1', leftDate: iso, date: iso, mismatch: false,
      dates: [iso], duplicates: [], duplicateCount: 0, verify: [], state: 'ok', assignmentsApply: true,
      stats: { available: 15, expectedVolume: 2230, unassigned: list.length, assigned: 3, progress: 3 / 15, duplicates: 0, pendingCount: 0, pendingVolume: 0 },
      list: list.filter(function (r) { return !LEFT.some(function (l) { return l.name.toLowerCase() === r.name.toLowerCase(); }); }), tempDrivers: [], unparsed: [], pending: [], admin: false };
    out.list.sort(function (a, b) { return b.vol - a.vol; });
    out.stats.unassigned = out.list.length;
    nsDecorateDispatch_(out, LEFT);
    out.search = SEARCH;
    return out;
  }
  function nsGetRosterPreview() {
    var sum = null; try { var r = nsCall_('summary', []); if (r && r.ok) sum = r.data; } catch (e) {}
    var B = (sum && sum.banned) || {};
    return { drivers: ROSTER.slice().sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1).map(function (n, i) {
      return { name: n, id: 'DEL-FAY-' + String(10 + ROSTER.indexOf(n)).padStart(4, '0'), phone: '910555' + String(1000 + ROSTER.indexOf(n)), status: ST[n] || '', banned: !!B[n.toLowerCase()] }; }) };
  }
  var API = { nsGetState: nsGetState, nsSubmit: nsSubmit, nsHistory: nsHistory, nsEdit: nsEdit, nsRevoke: nsRevoke,
    nsUnban: nsUnban, nsClearDriver: nsClearDriver, nsClearAllPreview: nsClearAllPreview, nsClearAll: nsClearAll, nsGetRoster: function () { return nsSafe_(nsGetRosterPreview); },
    getDispatchData: getDispatchData, getRosterNames: function () { return []; } };
  window.NS_RUN = function () {
    var ok = function () {}, fail = function () {}, r = {
      withSuccessHandler: function (f) { ok = f; return r; }, withFailureHandler: function (f) { fail = f; return r; } };
    Object.keys(API).forEach(function (m) {
      r[m] = function () {
        var args = Array.prototype.slice.call(arguments);
        setTimeout(function () {
          if (NET_DOWN) return fail(new Error('NetworkError'));
          var res; try { res = JSON.parse(JSON.stringify(API[m].apply(null, args))); } catch (e) { return fail(e); }
          ok(res);
        }, 250 + Math.random() * 250);
      };
    });
    return r;
  };
  function inject(html) { return html.replace('<head>', '<head><script>window.MOCK_RUN=function(){return parent.NS_RUN();};<\/script>'); }
  var SRC = { fNs: 'NoShowSidebar.html', fAd: 'Sidebar.html' }, CACHE = {};
  function load(id) {
    var f = document.getElementById(id);
    (CACHE[id] ? Promise.resolve(CACHE[id]) : fetch(SRC[id]).then(function (r) { return r.text(); })).then(function (h) { CACHE[id] = h; f.srcdoc = inject(h); });
  }
  function loadAll() { ['fNs', 'fAd'].forEach(load); }
  document.getElementById('reset').onclick = function () { OFFSET = 0; seed(); try { CacheService.getScriptCache().remove('ns_sum'); } catch (e) {} document.getElementById('tomorrow').textContent = '跳到明天（跨天）'; loadAll(); };
  document.getElementById('other').onclick = function () {
    var r = nsSafe_(function () { return nsCoreSubmit_(SpreadsheetApp.getActive(), {}, 'Marcus Hill', 'No-show', { confirmSimilar: true }); });
    this.textContent = r.ok ? '已模拟：Manager B 登记了 Marcus Hill（No-show）' : '模拟结果：' + r.error;
  };
  loadAll();
})();

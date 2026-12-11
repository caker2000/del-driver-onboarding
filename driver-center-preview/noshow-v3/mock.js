// Preview-only mock backend: runs the REAL NoShowCore.gs/NoShow.gs logic on an in-memory sheet.
(function () {
  var OFFSET = 0, NET_DOWN = false, DAY = 86400000;
  var _nsNow = nsNow_;
  nsNow_ = function (ctx) { return (ctx && ctx.now) ? ctx.now : new Date(Date.now() + OFFSET); };
  __props = { NOSHOW_ADMIN_EMAILS: 'caker218@gmail.com', NOSHOW_SAME_NAME: 'John Smith' };
  __email = 'lisa.manager@example.com';

  function seed() {
    SpreadsheetApp.__reset();
    var ss = SpreadsheetApp.getActive(), base = Date.now();
    var M = { user: 'lisa.manager@example.com', role: 'manager' }, T = { user: 'tom.manager@example.com', role: 'manager' };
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

  // Fake Available Drivers data for "today" (shape = live getDispatchData output).
  var AVAIL = [['Carlos Martinez', 180], ['Brianna Ortiz', 150], ['Marcus Hill', 200], ['Tanya Wells', 150], ['Derek Vaughn', 200], ['Jasmine Reed', 150],
    ['Andre Coleman', 100], ['Kevin Brooks', 150], ['Ruth Delgado', 200], ['Shawn Peterson', 150], ['Nadia Flores', 100], ['Owen Price', 150]];
  var LEFT = [{ route: '1A', name: 'Luis Romero' }, { route: '1B', name: 'Grace Kim' }, { route: '2A', name: 'Shawn Peterson' }, { route: '2C', name: 'Hector Ruiz' }];
  function getDispatchData() {
    var iso = nsTodayIso_({}), list = AVAIL.map(function (a) { return { name: a[0], vol: a[1] }; });
    var vol = list.reduce(function (s, r) { return s + r.vol; }, 0) + 2 * 150;
    var out = { syncedAt: nsFmt_(nsNow_({}), 'HH:mm:ss'), engine: 'preview', sheet: '工作表1', leftDate: iso, date: iso, mismatch: false,
      dates: [iso], duplicates: [], duplicateCount: 0, verify: [], state: 'ok', assignmentsApply: true,
      stats: { available: list.length + 3, expectedVolume: vol + 150, unassigned: list.length, assigned: 3, progress: 3 / (list.length + 3), duplicates: 0, pendingCount: 0, pendingVolume: 0 },
      list: list.filter(function (r) { return !LEFT.some(function (l) { return l.name === r.name; }); }), tempDrivers: [], unparsed: [], pending: [], admin: false };
    out.list.sort(function (a, b) { return b.vol - a.vol; });
    out.stats.unassigned = out.list.length;
    nsDecorateDispatch_(out, LEFT);
    return out;
  }
  var API = { nsGetState: nsGetState, nsSubmit: nsSubmit, nsAdminData: nsAdminData, nsAdminEdit: nsAdminEdit, nsAdminRevoke: nsAdminRevoke,
    nsAdminUnban: nsAdminUnban, nsAdminClearDriver: nsAdminClearDriver, nsAdminClearAllPreview: nsAdminClearAllPreview, nsAdminClearAll: nsAdminClearAll,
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
  var SRC = { fNs: 'NoShowSidebar.html', fAd: 'Sidebar.html', fAdm: 'NoShowAdmin.html' }, CACHE = {};
  function load(id) {
    var f = document.getElementById(id);
    (CACHE[id] ? Promise.resolve(CACHE[id]) : fetch(SRC[id]).then(function (r) { return r.text(); })).then(function (h) { CACHE[id] = h; f.srcdoc = inject(h); });
  }
  function loadAll() { ['fNs', 'fAd', 'fAdm'].forEach(load); }
  function renderBackend() {
    var sh = SpreadsheetApp.getActive().getSheetByName(NS_TAB), t = document.getElementById('bk');
    if (!sh) { t.innerHTML = ''; return; }
    var hid = sh.hidden || [], rows = sh.rows, iA = NS_HEAD.indexOf('Active'), iT = 0;
    t.innerHTML = '<tr><th>#</th>' + NS_HEAD.map(function (h, i) { return '<th class="' + (hid.indexOf(i + 1) >= 0 ? 'hid' : '') + '">' + h + (hid.indexOf(i + 1) >= 0 ? ' (隐藏)' : '') + '</th>'; }).join('') + '</tr>' +
      rows.slice(1).map(function (r, k) {
        var off = (r[iT] === 'INCIDENT' || r[iT] === 'BAN') && String(r[iA]).toUpperCase() !== 'TRUE';
        return '<tr class="t-' + r[iT] + (off ? ' off' : '') + '"><td>' + (k + 2) + '</td>' + NS_HEAD.map(function (h, i) { return '<td class="' + (hid.indexOf(i + 1) >= 0 ? 'hid' : '') + '">' + String(r[i] == null ? '' : r[i]).replace(/</g, '&lt;') + '</td>'; }).join('') + '</tr>';
      }).join('');
  }
  setInterval(renderBackend, 1000);
  document.getElementById('who').onchange = function () { __email = this.value; loadAll(); };
  document.getElementById('net').onclick = function () { NET_DOWN = !NET_DOWN; this.textContent = '模拟断网：' + (NET_DOWN ? '开' : '关'); this.className = NET_DOWN ? 'on' : ''; };
  document.getElementById('tomorrow').onclick = function () { OFFSET += DAY; try { CacheService.getScriptCache().remove('ns_sum'); } catch (e) {} this.textContent = '跳到明天（已前进 ' + Math.round(OFFSET / DAY) + ' 天）'; };
  document.getElementById('reset').onclick = function () { OFFSET = 0; seed(); try { CacheService.getScriptCache().remove('ns_sum'); } catch (e) {} document.getElementById('tomorrow').textContent = '跳到明天（跨天）'; loadAll(); };
  document.getElementById('other').onclick = function () {
    var r = nsSafe_(function () { return nsCoreSubmit_(SpreadsheetApp.getActive(), { user: 'tom.manager@example.com', role: 'manager' }, 'Marcus Hill', 'No-show', { confirmSimilar: true }); });
    this.textContent = r.ok ? '已模拟：Manager B 登记了 Marcus Hill（No-show）' : '模拟结果：' + r.error;
  };
  loadAll();
})();

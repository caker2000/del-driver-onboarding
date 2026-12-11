// ===================================================================
// DEL No-Show List Add-on V3.0 — sheet-bound part (Assignment Sheet project).
// Needs NoShowCore.gs and NoShowSidebar.html in the same project.
// Menu items are added by addDispatchMenu_() (Dispatch code). No onOpen here.
// No Admin, no roles, no identity: anyone who can open the sheet can report, undo,
// edit, ban, unban and clear. No script properties are required.
// Storage: one tab 「🔴 No-Show Log」 inside the Assignment Sheet (option 3.A).
// ===================================================================

function nsOpenSidebar() {
  SpreadsheetApp.getUi().showSidebar(HtmlService.createHtmlOutputFromFile('NoShowSidebar').setTitle('No-Show List'));
}
function nsCall_(action, args) {
  var ctx = {};
  return nsSafe_(function () { return nsDispatch_(SpreadsheetApp.getActive(), ctx, action, args); });
}

// ---- called from NoShowSidebar.html ----
function nsGetState() { return nsCall_('state', []); }
function nsSubmit(name, status, opts) { return nsCall_('submit', [name, status, opts || {}]); }
function nsHistory(q) { return nsCall_('history', [q || {}]); }
function nsEdit(id, status, version) { return nsCall_('edit', [id, status, version]); }
function nsRevoke(id, version) { return nsCall_('revoke', [id, version]); }
function nsUnban(id, version) { return nsCall_('unban', [id, version]); }
function nsClearDriver(name) { return nsCall_('clearDriver', [name]); }
function nsClearAllPreview() { return nsCall_('clearAllPreview', []); }
function nsClearAll(typed, sig) { return nsCall_('clearAll', [typed, sig]); }

// One-time setup (optional, from the editor): create the empty backend tab with header,
// warning-only protection and hidden technical columns. Writes no records.
function nsSetupBackend() {
  var sh = nsSheet_(SpreadsheetApp.getActive(), true);
  try { nsProtectTab_(sh); } catch (e) {}
  try { nsHideTechCols_(sh); } catch (e) {}
  return sh.getName();
}

// ---- Available Drivers integration (called inside getDispatchData) ----
// Cached 15 s per script; any write invalidates. Failure never breaks the Available Drivers sidebar.
function nsDecorateDispatch_(out, assignments) {
  try {
    var c = CacheService.getScriptCache(), hit = c.get('ns_sum'), sum;
    if (hit) sum = JSON.parse(hit);
    else {
      var r = nsCall_('summary', []);
      if (!r || !r.ok) { out.noShowError = (r && r.error) || 'No-Show data unavailable'; return out; }
      sum = r.data;
      try { c.put('ns_sum', JSON.stringify(sum), 15); } catch (e) {}
    }
    return nsDecorate_(out, sum, assignments);
  } catch (e) { out.noShowError = 'No-Show data unavailable'; return out; }
}

// ---- Roster dropdown for the No-Show sidebar (Caker 12/11) ----
// Same roster source as the Available Drivers sidebar: the Drivers tab (readRoster_ in Dispatch.gs). Read-only.
function nsGetRoster() {
  return nsSafe_(function () {
    var ss = SpreadsheetApp.getActive();
    var roster = (typeof readRoster_ === 'function') ? readRoster_(ss) : { rows: [], error: 'roster reader missing' };
    if (roster.error) throw nsErr_('ROSTER', roster.error);
    var sum = null;
    try { var r = nsCall_('summary', []); if (r && r.ok) sum = r.data; } catch (e) {}
    var B = (sum && sum.banned) || {}, seen = {}, out = [];
    roster.rows.forEach(function (x) {
      var name = String(x.name || '').replace(/\s+/g, ' ').trim(); if (!name) return;
      var id = String(x.id || '').trim(), k = id || name.toLowerCase(); if (seen[k]) return; seen[k] = 1;
      out.push({ name: name, id: id, phone: String(x.phone || '').trim(), status: String(x.status || '').trim(), banned: !!B[nsNorm(name)] });
    });
    out.sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    return { drivers: out };
  });
}

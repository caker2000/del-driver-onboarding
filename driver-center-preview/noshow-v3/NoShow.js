// ===================================================================
// DEL No-Show List Add-on V3.0 — sheet-bound part (Assignment Sheet project).
// Needs NoShowCore.gs, NoShowSidebar.html, NoShowAdmin.html in the same project.
// Menu items are added by addDispatchMenu_() (Dispatch code). No onOpen here.
//
// Script Properties:
//   NOSHOW_ADMIN_EMAILS    Admin emails. Caker's decision: caker218@gmail.com only. Empty → nobody is Admin (no fallback).
//   NOSHOW_MANAGER_EMAILS  optional; if set only these (and the Admin) may submit. Empty = any signed-in user of the sheet.
//   NOSHOW_SAME_NAME       optional; names shared by 2+ drivers, separated by |  → submit refused, admin verifies.
// Storage: option 3.A — one tab 「🔴 No-Show Log」 inside the Assignment Sheet (no separate web app).
// ===================================================================

function nsOpenSidebar() {
  SpreadsheetApp.getUi().showSidebar(HtmlService.createHtmlOutputFromFile('NoShowSidebar').setTitle('No-Show List'));
}
function nsOpenAdmin() {
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutputFromFile('NoShowAdmin').setWidth(980).setHeight(640), 'No-Show Admin');
}
function nsProps_() { return PropertiesService.getScriptProperties().getProperties(); }
// Identity: Session.getActiveUser() of the person who clicked (the sidebar runs as them).
// '' when Google won't say → treated as unverified (no writes, never Admin, never "script owner").
function nsLocalCtx_() {
  var props = nsProps_(), me = '';
  try { me = String(Session.getActiveUser().getEmail() || '').toLowerCase(); } catch (e) {}
  return { user: me, role: nsRoleFor_(me, props), props: props };
}
function nsCall_(action, args) {
  var ctx = nsLocalCtx_();
  return nsSafe_(function () { return nsDispatch_(SpreadsheetApp.getActive(), ctx, action, args); });
}

// ---- called from NoShowSidebar.html ----
function nsGetState() { return nsCall_('state', []); }
function nsSubmit(name, status, opts) { return nsCall_('submit', [name, status, opts || {}]); }
// ---- called from NoShowAdmin.html (every one re-checks Admin on the server) ----
function nsAdminData(q) { return nsCall_('adminData', [q || {}]); }
function nsAdminEdit(id, status, version) { return nsCall_('edit', [id, status, version]); }
function nsAdminRevoke(id, version) { return nsCall_('revoke', [id, version]); }
function nsAdminUnban(id, version) { return nsCall_('unban', [id, version]); }
function nsAdminClearDriver(name) { return nsCall_('clearDriver', [name]); }
function nsAdminClearAllPreview() { return nsCall_('clearAllPreview', []); }
function nsAdminClearAll(typed, sig) { return nsCall_('clearAll', [typed, sig]); }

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

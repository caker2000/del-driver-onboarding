// ===================================================================
// DEL No-Show List Add-on V3.0 — sheet-bound part (Assignment Sheet project).
// Needs NoShowCore.gs, NoShowSidebar.html, NoShowAdmin.html in the same project.
// Menu items are added by addDispatchMenu_() (Dispatch code). No onOpen here.
//
// Script Properties:
//   NOSHOW_ADMIN_EMAILS    comma-separated Admin emails (falls back to ADMIN_EMAILS). Never empty → nobody is Admin.
//   NOSHOW_MANAGER_EMAILS  optional; if set only these (and admins) may submit. Empty = any signed-in user of the sheet.
//   NOSHOW_SAME_NAME       optional; names shared by 2+ drivers, separated by |  → submit refused, admin verifies.
//   NOSHOW_API_URL         optional (recommended for go-live): /exec URL of the "DEL No-Show API" web app.
//                          When set, every read/write goes through that web app (runs as the data owner,
//                          verifies the caller's Google identity) and the backend tabs can be locked.
// ===================================================================

function nsOpenSidebar() {
  SpreadsheetApp.getUi().showSidebar(HtmlService.createHtmlOutputFromFile('NoShowSidebar').setTitle('No-Show List'));
}
function nsOpenAdmin() {
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutputFromFile('NoShowAdmin').setWidth(980).setHeight(640), 'No-Show Admin');
}
function nsProps_() { var p = PropertiesService.getScriptProperties().getProperties(); if (!p.NOSHOW_ADMIN_EMAILS) p.NOSHOW_ADMIN_EMAILS = p.ADMIN_EMAILS || ''; return p; }
// Identity: Session.getActiveUser() of the person who clicked (the sidebar runs as them).
// '' when Google won't say → treated as unverified (no writes, never Admin, never "script owner").
function nsLocalCtx_() {
  var props = nsProps_(), me = '';
  try { me = String(Session.getActiveUser().getEmail() || '').toLowerCase(); } catch (e) {}
  return { user: me, role: nsRoleFor_(me, props), props: props };
}
function nsCall_(action, args) {
  var url = PropertiesService.getScriptProperties().getProperty('NOSHOW_API_URL');
  if (!url) { var ctx = nsLocalCtx_(); return nsSafe_(function () { return nsDispatch_(SpreadsheetApp.getActive(), ctx, action, args); }); }
  try {
    var resp = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, followRedirects: true,
      payload: JSON.stringify({ action: action, args: args || [], token: ScriptApp.getOAuthToken() }) });
    if (resp.getResponseCode() !== 200) return { ok: false, code: 'NETWORK', error: 'No-Show server error ' + resp.getResponseCode() + '. Try again.' };
    return JSON.parse(resp.getContentText());
  } catch (e) { return { ok: false, code: 'NETWORK', error: 'Could not reach the No-Show server. Try again.' }; }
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

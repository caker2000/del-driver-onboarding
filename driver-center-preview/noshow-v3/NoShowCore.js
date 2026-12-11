// ===================================================================
// DEL No-Show List Add-on V3.0 — CORE (shared by the sheet-bound project
// and the optional "DEL No-Show API" web app). Pure Apps Script, no AI.
// All names start with ns / NS_ to avoid clashing with existing code.
//
// Data lives in three tabs (created on first use, header row 1):
//   🔴 No-Show Log · ⛔ Banned Drivers · 🛡️ No-Show Audit Log
// Nothing is ever physically deleted: revoke / clear / unban = Active FALSE.
// Every write: permission → ScriptLock → re-read → dup/version check →
// write → audit → flush → release (finally) → return fresh state.
// ===================================================================

var NS_VERSION = '2026-12-11.1';
var NS_TZ = 'America/New_York';
var NS_TAB_LOG = '🔴 No-Show Log';
var NS_TAB_BAN = '⛔ Banned Drivers';
var NS_TAB_AUDIT = '🛡️ No-Show Audit Log';
var NS_HEAD_LOG = ['Record ID', 'Date', 'Driver Name', 'Normalized Name', 'Status', 'Reported At', 'Reported By', 'Active',
  'Last Updated At', 'Last Updated By', 'Cleared At', 'Cleared By', 'Version'];
var NS_HEAD_BAN = ['Record ID', 'Driver Name', 'Normalized Name', 'Banned At', 'Banned By', 'Active', 'Unbanned At', 'Unbanned By', 'Version'];
var NS_HEAD_AUDIT = ['Timestamp', 'Action', 'Driver Name', 'Record ID', 'Previous Value', 'New Value', 'Operated By', 'Result'];
var NS_INCIDENT = ['No-show', 'Route Refusal', 'Late Cancellation'];
var NS_BANNED = 'Banned';
var NS_LOCK_MS = 10000;
var NS_WINDOW_DAYS = 30;          // today + previous 29 calendar days
var NS_TAIL_CHUNK = 500;

// ---- small helpers ---------------------------------------------------------
function nsClean(s) { return String(s == null ? '' : s).replace(/[\s\u00a0]+/g, ' ').trim(); }
function nsNorm(s) { return nsClean(s).toLowerCase(); }                 // trim + collapse spaces + ignore case
function nsNow_(ctx) { return (ctx && ctx.now) ? ctx.now : new Date(); }
function nsFmt_(d, pat) { return Utilities.formatDate(d, NS_TZ, pat); }
function nsStamp_(d) { return nsFmt_(d, 'yyyy-MM-dd HH:mm:ss'); }
function nsTodayIso_(ctx) { return nsFmt_(nsNow_(ctx), 'yyyy-MM-dd'); }
function nsAddDays_(iso, n) {                                            // calendar arithmetic, DST-safe
  var p = iso.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
  return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
}
function nsWindowStart_(todayIso) { return nsAddDays_(todayIso, -(NS_WINDOW_DAYS - 1)); }
function nsBool_(v) { return v === true || String(v).toUpperCase() === 'TRUE'; }
function nsErr_(code, msg, extra) { var e = new Error(msg); e.nsCode = code; e.nsExtra = extra || null; return e; }
function nsNewId_(prefix, d) { return prefix + '-' + nsFmt_(d, 'yyMMdd-HHmmss') + '-' + Utilities.getUuid().replace(/-/g, '').slice(0, 5).toUpperCase(); }
function nsLev_(a, b) {
  if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
  var prev = [], i, j; for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) { var cur = [i]; for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[b.length];
}

// ---- roles -----------------------------------------------------------------
// ctx.user = verified email ('' when Google would not tell us). Never defaults to Admin.
function nsList_(s) { return String(s || '').toLowerCase().split(/[\s,;]+/).filter(String); }
function nsRoleFor_(email, props) {
  email = String(email || '').toLowerCase().trim();
  if (!email) return 'none';
  var admins = nsList_(props.NOSHOW_ADMIN_EMAILS), managers = nsList_(props.NOSHOW_MANAGER_EMAILS);
  if (admins.indexOf(email) >= 0) return 'admin';
  if (!managers.length || managers.indexOf(email) >= 0) return 'manager';   // empty list = any signed-in editor of the sheet
  return 'none';
}
function nsNeed_(ctx, role) {
  if (!ctx.user) throw nsErr_('NO_IDENTITY', 'Could not verify your Google account. Close and reopen the sheet signed in with your own account, then try again.');
  if (role === 'admin' && ctx.role !== 'admin') throw nsErr_('NOT_ADMIN', 'Admin only. ' + ctx.user + ' is not a No-Show admin.');
  if (ctx.role !== 'admin' && ctx.role !== 'manager') throw nsErr_('NOT_MANAGER', ctx.user + ' is not allowed to submit No-Show records.');
}

// ---- storage ---------------------------------------------------------------
// Read paths never create tabs (a missing tab reads as empty); only writes create them.
function nsSheet_(ss, name, head, create) {
  var sh = ss.getSheetByName(name);
  if (!sh && !create) return { getLastRow: function () { return 0; }, nsVirtual: true };
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    try { sh.setFrozenRows(1); } catch (e) {}
  }
  return sh;
}
function nsRowObj_(head, r, rowNum) { var o = { _row: rowNum }; head.forEach(function (h, i) { o[h] = r[i] == null ? '' : r[i]; }); o.Active = nsBool_(o.Active); o.Version = Number(o.Version) || 1; return o; }
function nsReadAll_(sh, head) {
  var last = sh.getLastRow(); if (last < 2) return [];
  var v = sh.getRange(2, 1, last - 1, head.length).getValues();
  return v.map(function (r, i) { return nsRowObj_(head, r, i + 2); }).filter(function (o) { return o[head[0]] !== ''; });
}
// Log rows are appended in time order and Date never changes, so reading from the bottom
// until a row older than minIso is enough for "today" and "last 30 days".
function nsReadLogSince_(sh, minIso) {
  var last = sh.getLastRow(), out = [], end = last;
  if (last <= 5001) return nsReadAll_(sh, NS_HEAD_LOG).filter(function (o) { return String(o.Date) >= minIso; });   // small log: one batch read, order-independent
  while (end >= 2) {
    var start = Math.max(2, end - NS_TAIL_CHUNK + 1);
    var v = sh.getRange(start, 1, end - start + 1, NS_HEAD_LOG.length).getValues(), stop = false;
    for (var i = v.length - 1; i >= 0; i--) {
      if (v[i][0] === '') continue;
      var o = nsRowObj_(NS_HEAD_LOG, v[i], start + i);
      if (String(o.Date) < minIso) { stop = true; break; }
      out.push(o);
    }
    if (stop) break;
    end = start - 1;
  }
  return out.reverse();
}
function nsWriteRow_(sh, head, o) {
  var row = head.map(function (h) { var x = o[h]; if (h === 'Active') return x ? 'TRUE' : 'FALSE'; return x == null ? '' : String(x); });
  sh.getRange(o._row, 1, 1, head.length).setNumberFormat('@').setValues([row]);
}
function nsAppend_(sh, head, o) { o._row = sh.getLastRow() + 1; nsWriteRow_(sh, head, o); return o; }
function nsAudit_(ss, ctx, action, name, id, prev, next, result) {
  var sh = nsSheet_(ss, NS_TAB_AUDIT, NS_HEAD_AUDIT, true);
  nsAppend_(sh, NS_HEAD_AUDIT, { Timestamp: nsStamp_(nsNow_(ctx)), Action: action, 'Driver Name': name || '', 'Record ID': id || '',
    'Previous Value': prev || '', 'New Value': next || '', 'Operated By': ctx.user || '(unverified)', Result: result || 'OK' });
}
function nsWithLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(NS_LOCK_MS)) throw nsErr_('BUSY', 'Another manager is saving right now. Please press Submit again.');
  try { return fn(); } finally { lock.releaseLock(); }
}
function nsInvalidate_() { try { CacheService.getScriptCache().remove('ns_sum'); } catch (e) {} }

// ---- read models -----------------------------------------------------------
function nsActiveBans_(ss) { return nsReadAll_(nsSheet_(ss, NS_TAB_BAN, NS_HEAD_BAN), NS_HEAD_BAN).filter(function (b) { return b.Active; }); }
// Script property NOSHOW_SAME_NAME = names shared by 2+ drivers, separated by |  (e.g. "John Smith|Maria Lopez").
function nsAmbiguous_(props) { return String(props.NOSHOW_SAME_NAME || '').split('|').map(nsNorm).filter(String); }

// State for the No-Show sidebar (Manager view).
function nsCoreState_(ss, ctx) {
  var today = nsTodayIso_(ctx), win = nsWindowStart_(today);
  var rows = nsReadLogSince_(nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), win);
  var bans = nsActiveBans_(ss);
  var todays = rows.filter(function (r) { return r.Active && r.Date === today; })
    .sort(function (a, b) { return a['Reported At'] < b['Reported At'] ? 1 : -1; })
    .map(function (r) { return { id: r['Record ID'], name: r['Driver Name'], status: r.Status, time: String(r['Reported At']).slice(11, 16), by: r['Reported By'] }; });
  var seen = {}, names = [];
  rows.concat(bans).forEach(function (r) { var n = r['Normalized Name']; if (n && !seen[n]) { seen[n] = 1; names.push(r['Driver Name']); } });
  return {
    today: today, todayCount: todays.length, bannedCount: bans.length, todayList: todays,
    banned: bans.sort(function (a, b) { return a['Banned At'] < b['Banned At'] ? 1 : -1; })
      .map(function (b) { return { id: b['Record ID'], name: b['Driver Name'], date: String(b['Banned At']).slice(0, 10) }; }),
    names: names.sort(), user: ctx.user || '', role: ctx.role, syncedAt: nsFmt_(nsNow_(ctx), 'HH:mm:ss'), version: NS_VERSION
  };
}

// Similar-name hint (never merges anything). Candidates come from known incident/ban names.
function nsSimilar_(norm, knownNorms) {
  var out = [];
  knownNorms.forEach(function (k) {
    if (k.n === norm) return;
    var d = nsLev_(norm, k.n), a = norm.split(' '), b = k.n.split(' ');
    var sub = a.length !== b.length && (a.every(function (t) { return b.indexOf(t) >= 0; }) || b.every(function (t) { return a.indexOf(t) >= 0; }));
    if ((d > 0 && d <= 2 && Math.min(norm.length, k.n.length) >= 5) || sub) out.push(k.name);
  });
  return out.slice(0, 3);
}

// ---- Manager: submit -------------------------------------------------------
// opts: { confirmBan: bool, confirmSimilar: bool }
function nsCoreSubmit_(ss, ctx, name, status, opts) {
  opts = opts || {};
  nsNeed_(ctx, 'manager');
  var clean = nsClean(name), norm = nsNorm(name);
  if (!clean) throw nsErr_('NO_NAME', 'Enter the driver\'s full name.');
  if (clean.length > 80) throw nsErr_('BAD_NAME', 'Name is too long (max 80 characters).');
  if (!/[a-zA-Z\u00c0-\u024f\u4e00-\u9fff]/.test(clean)) throw nsErr_('BAD_NAME', 'That does not look like a name.');
  if (NS_INCIDENT.indexOf(status) < 0 && status !== NS_BANNED) throw nsErr_('BAD_STATUS', 'Pick a status.');
  if (status === NS_BANNED && !opts.confirmBan) throw nsErr_('NEED_CONFIRM', 'Are you sure you want to ban ' + clean + ' from future assignments?');
  if ((ctx.props && nsAmbiguous_(ctx.props).indexOf(norm) >= 0))
    throw nsErr_('SAME_NAME', 'More than one driver is named "' + clean + '". Ask an admin to verify who it is before recording.');
  var res = nsWithLock_(function () {
    var today = nsTodayIso_(ctx), now = nsNow_(ctx);
    var logSh = nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG, true), banSh = nsSheet_(ss, NS_TAB_BAN, NS_HEAD_BAN, true);
    var rows = nsReadLogSince_(logSh, nsWindowStart_(today));      // fresh read under the lock
    var bans = nsReadAll_(banSh, NS_HEAD_BAN).filter(function (b) { return b.Active; });
    if (!opts.confirmSimilar) {
      var known = {}, list = [];
      rows.concat(bans).forEach(function (r) { var n = r['Normalized Name']; if (n && !known[n]) { known[n] = 1; list.push({ n: n, name: r['Driver Name'] }); } });
      if (!known[norm]) { var sim = nsSimilar_(norm, list); if (sim.length) throw nsErr_('SIMILAR', 'Similar name already on record: ' + sim.join(', ') + '. Is this the same driver?', { candidates: sim }); }
    }
    if (status === NS_BANNED) {
      if (bans.some(function (b) { return b['Normalized Name'] === norm; })) throw nsErr_('ALREADY_BANNED', 'This driver is already banned.');
      var b = nsAppend_(banSh, NS_HEAD_BAN, { 'Record ID': nsNewId_('BAN', now), 'Driver Name': clean, 'Normalized Name': norm, 'Banned At': nsStamp_(now),
        'Banned By': ctx.user, Active: true, 'Unbanned At': '', 'Unbanned By': '', Version: 1 });
      nsAudit_(ss, ctx, 'BAN', clean, b['Record ID'], '', 'BANNED', 'OK');
      return { message: clean + ' is banned.' };
    }
    var dup = rows.filter(function (r) { return r.Active && r.Date === today && r['Normalized Name'] === norm; })[0];
    if (dup) throw nsErr_('DUPLICATE', 'This driver has already been reported today. (' + dup.Status + ' at ' + String(dup['Reported At']).slice(11, 16) + (dup['Reported By'] ? ' by ' + dup['Reported By'] : '') + ')', { status: dup.Status, time: dup['Reported At'] });
    var o = nsAppend_(logSh, NS_HEAD_LOG, { 'Record ID': nsNewId_('NS', now), Date: today, 'Driver Name': clean, 'Normalized Name': norm, Status: status,
      'Reported At': nsStamp_(now), 'Reported By': ctx.user, Active: true, 'Last Updated At': nsStamp_(now), 'Last Updated By': ctx.user,
      'Cleared At': '', 'Cleared By': '', Version: 1 });
    nsAudit_(ss, ctx, 'ADD', clean, o['Record ID'], '', status, 'OK');
    return { message: 'Submitted successfully' };
  });
  SpreadsheetApp.flush(); nsInvalidate_();
  res.ok = true; res.state = nsCoreState_(ss, ctx);
  return res;
}

// ---- Admin -----------------------------------------------------------------
function nsAdminGuard_(ss, ctx, action, name) {
  try { nsNeed_(ctx, 'admin'); }
  catch (e) { if (ctx.user) { try { nsWithLock_(function () { nsAudit_(ss, ctx, action, name || '', '', '', '', 'DENIED: not admin'); }); } catch (x) {} } throw e; }
}
function nsCoreAdminData_(ss, ctx, q) {
  nsAdminGuard_(ss, ctx, 'VIEW');
  q = q || {};
  var logs = nsReadAll_(nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), NS_HEAD_LOG);
  var bans = nsReadAll_(nsSheet_(ss, NS_TAB_BAN, NS_HEAD_BAN), NS_HEAD_BAN);
  var audit = nsReadAll_(nsSheet_(ss, NS_TAB_AUDIT, NS_HEAD_AUDIT), NS_HEAD_AUDIT);
  var f = nsNorm(q.name || '');
  var hit = function (r) { return !f || r['Normalized Name'].indexOf(f) >= 0 || nsNorm(r['Driver Name']).indexOf(f) >= 0; };
  var page = Math.max(0, Number(q.page) || 0), per = 50;
  var L = logs.filter(function (r) { return hit(r) && (q.showInactive || r.Active); }).sort(function (a, b) { return a['Reported At'] < b['Reported At'] ? 1 : a['Reported At'] > b['Reported At'] ? -1 : b._row - a._row; });
  var pack = function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); return o; };
  return {
    user: ctx.user, today: nsTodayIso_(ctx), activeIncidents: logs.filter(function (r) { return r.Active; }).length,
    activeBans: bans.filter(function (b) { return b.Active; }).length,
    logs: L.slice(page * per, page * per + per).map(pack), logTotal: L.length, page: page, per: per,
    bans: bans.filter(function (b) { return hit(b) && (q.showInactive || b.Active); }).reverse().map(pack),
    audit: audit.filter(function (a) { return !f || nsNorm(a['Driver Name']).indexOf(f) >= 0; }).reverse().slice(0, 200).map(pack)
  };
}
function nsFindById_(rows, id) { for (var i = 0; i < rows.length; i++) if (rows[i]['Record ID'] === id) return rows[i]; return null; }
function nsAdminWrite_(ss, ctx, action, name, fn) {
  nsAdminGuard_(ss, ctx, action, name);
  var r = nsWithLock_(fn);
  SpreadsheetApp.flush(); nsInvalidate_();
  r.ok = true; return r;
}
// Edit status of an active normal incident. version = the version the admin saw.
function nsCoreEdit_(ss, ctx, id, newStatus, version) {
  return nsAdminWrite_(ss, ctx, 'EDIT', '', function () {
    if (NS_INCIDENT.indexOf(newStatus) < 0) throw nsErr_('BAD_STATUS', 'Status must be No-show, Route Refusal or Late Cancellation. Use Ban for bans.');
    var sh = nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), r = nsFindById_(nsReadAll_(sh, NS_HEAD_LOG), id), now = nsNow_(ctx);
    if (!r) throw nsErr_('NOT_FOUND', 'Record not found.');
    if (!r.Active) throw nsErr_('STALE', 'This record was already revoked or cleared. Reload.');
    if (Number(version) !== r.Version) throw nsErr_('STALE', 'Someone changed this record a moment ago. Reload and try again.');
    if (r.Status === newStatus) throw nsErr_('NO_CHANGE', 'Status is already ' + newStatus + '.');
    var prev = r.Status;
    r.Status = newStatus; r['Last Updated At'] = nsStamp_(now); r['Last Updated By'] = ctx.user; r.Version++;
    nsWriteRow_(sh, NS_HEAD_LOG, r);
    nsAudit_(ss, ctx, 'EDIT', r['Driver Name'], id, prev, newStatus, 'OK');
    return { message: 'Updated ' + r['Driver Name'] + ': ' + prev + ' → ' + newStatus };
  });
}
// Revoke a wrong submission (soft delete).
function nsCoreRevoke_(ss, ctx, id, version) {
  return nsAdminWrite_(ss, ctx, 'DELETE', '', function () {
    var sh = nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), r = nsFindById_(nsReadAll_(sh, NS_HEAD_LOG), id), now = nsNow_(ctx);
    if (!r) throw nsErr_('NOT_FOUND', 'Record not found.');
    if (!r.Active) throw nsErr_('STALE', 'This record is already revoked or cleared.');
    if (Number(version) !== r.Version) throw nsErr_('STALE', 'Someone changed this record a moment ago. Reload and try again.');
    r.Active = false; r['Cleared At'] = nsStamp_(now); r['Cleared By'] = ctx.user; r['Last Updated At'] = nsStamp_(now); r['Last Updated By'] = ctx.user; r.Version++;
    nsWriteRow_(sh, NS_HEAD_LOG, r);
    nsAudit_(ss, ctx, 'DELETE', r['Driver Name'], id, r.Status + ' (active)', 'revoked', 'OK');
    return { message: 'Revoked ' + r['Driver Name'] + ' · ' + r.Status + ' · ' + r.Date };
  });
}
function nsCoreUnban_(ss, ctx, id, version) {
  return nsAdminWrite_(ss, ctx, 'UNBAN', '', function () {
    var sh = nsSheet_(ss, NS_TAB_BAN, NS_HEAD_BAN), b = nsFindById_(nsReadAll_(sh, NS_HEAD_BAN), id), now = nsNow_(ctx);
    if (!b) throw nsErr_('NOT_FOUND', 'Ban record not found.');
    if (!b.Active) throw nsErr_('STALE', 'This driver is already unbanned.');
    if (Number(version) !== b.Version) throw nsErr_('STALE', 'Someone changed this ban a moment ago. Reload and try again.');
    b.Active = false; b['Unbanned At'] = nsStamp_(now); b['Unbanned By'] = ctx.user; b.Version++;
    nsWriteRow_(sh, NS_HEAD_BAN, b);
    nsAudit_(ss, ctx, 'UNBAN', b['Driver Name'], id, 'BANNED', 'unbanned', 'OK');
    return { message: b['Driver Name'] + ' is unbanned. Incident history kept.' };
  });
}
// Clear ALL normal incidents of one driver (any date). Bans untouched.
function nsCoreClearDriver_(ss, ctx, name) {
  var norm = nsNorm(name);
  return nsAdminWrite_(ss, ctx, 'CLEAR_HISTORY', name, function () {
    if (!norm) throw nsErr_('NO_NAME', 'Enter the driver name.');
    var sh = nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), now = nsNow_(ctx);
    var hit = nsReadAll_(sh, NS_HEAD_LOG).filter(function (r) { return r.Active && r['Normalized Name'] === norm; });
    if (!hit.length) throw nsErr_('NOT_FOUND', 'No active incidents for "' + nsClean(name) + '" (exact name, case/space-insensitive).');
    hit.forEach(function (r) { r.Active = false; r['Cleared At'] = nsStamp_(now); r['Cleared By'] = ctx.user; r['Last Updated At'] = nsStamp_(now); r['Last Updated By'] = ctx.user; r.Version++; nsWriteRow_(sh, NS_HEAD_LOG, r); });
    nsAudit_(ss, ctx, 'CLEAR_HISTORY', hit[0]['Driver Name'], hit.map(function (r) { return r['Record ID']; }).join(','), hit.length + ' active', '0 active', 'OK');
    return { message: 'Cleared ' + hit.length + ' incident(s) for ' + hit[0]['Driver Name'] + '. Ban status unchanged.', cleared: hit.length };
  });
}
// Clear All History — step 1: preview count + signature.
function nsClearAllSig_(active) { return active.length + ':' + active.map(function (r) { return r['Record ID'] + '.' + r.Version; }).join('|').length + ':' + (active.length ? active[active.length - 1]['Record ID'] : ''); }
function nsCoreClearAllPreview_(ss, ctx) {
  nsAdminGuard_(ss, ctx, 'CLEAR_ALL_HISTORY');
  var active = nsReadAll_(nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), NS_HEAD_LOG).filter(function (r) { return r.Active; });
  return { count: active.length, sig: nsClearAllSig_(active) };
}
// Step 2: typed must be CLEAR; signature must still match (else reconfirm with the new count).
function nsCoreClearAll_(ss, ctx, typed, sig) {
  return nsAdminWrite_(ss, ctx, 'CLEAR_ALL_HISTORY', '', function () {
    if (String(typed) !== 'CLEAR') throw nsErr_('NEED_CLEAR', 'Type CLEAR (capital letters) to confirm.');
    var sh = nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), now = nsNow_(ctx);
    var active = nsReadAll_(sh, NS_HEAD_LOG).filter(function (r) { return r.Active; });
    var cur = nsClearAllSig_(active);
    if (cur !== sig) throw nsErr_('RECONFIRM', 'Records changed while you were confirming. Now ' + active.length + ' active record(s) will be cleared. Confirm again.', { count: active.length, sig: cur });
    if (!active.length) throw nsErr_('NOT_FOUND', 'Nothing to clear.');
    var last = sh.getLastRow(), v = sh.getRange(2, 1, last - 1, NS_HEAD_LOG.length).getValues();
    var iA = NS_HEAD_LOG.indexOf('Active'), stamp = nsStamp_(now);
    v.forEach(function (r) {
      if (r[0] === '' || !nsBool_(r[iA])) return;
      r[iA] = 'FALSE'; r[NS_HEAD_LOG.indexOf('Cleared At')] = stamp; r[NS_HEAD_LOG.indexOf('Cleared By')] = ctx.user;
      r[NS_HEAD_LOG.indexOf('Last Updated At')] = stamp; r[NS_HEAD_LOG.indexOf('Last Updated By')] = ctx.user;
      r[NS_HEAD_LOG.indexOf('Version')] = String((Number(r[NS_HEAD_LOG.indexOf('Version')]) || 1) + 1);
    });
    sh.getRange(2, 1, v.length, NS_HEAD_LOG.length).setNumberFormat('@').setValues(v.map(function (r) { return r.map(String); }));   // one batch write
    nsAudit_(ss, ctx, 'CLEAR_ALL_HISTORY', '(all drivers)', '', active.length + ' active', '0 active', 'OK');
    return { message: 'Cleared ' + active.length + ' incident(s). All bans kept.', cleared: active.length };
  });
}

// ---- Available Drivers summary (read-only) ---------------------------------
// { incidents: { norm: [{date,status}] (last 30 days, active) }, banned: { norm: {name, at} } }
function nsCoreSummary_(ss, ctx) {
  var today = nsTodayIso_(ctx), win = nsWindowStart_(today), inc = {}, ban = {};
  nsReadLogSince_(nsSheet_(ss, NS_TAB_LOG, NS_HEAD_LOG), win).forEach(function (r) {
    if (!r.Active || r.Date < win || r.Date > today) return;
    (inc[r['Normalized Name']] = inc[r['Normalized Name']] || []).push({ date: r.Date, status: r.Status });
  });
  Object.keys(inc).forEach(function (k) { inc[k].sort(function (a, b) { return a.date < b.date ? 1 : -1; }); });
  nsActiveBans_(ss).forEach(function (b) { ban[b['Normalized Name']] = { name: b['Driver Name'], at: String(b['Banned At']).slice(0, 10) }; });
  return { today: today, incidents: inc, banned: ban };
}

// Decorate the Available Drivers payload (never throws into the caller's flow).
// list rows get .incidents (count), .incidentDetail, .banned; banned rows move to the bottom
// and leave Available / Unassigned / Expected Volume; banned names typed on the left sheet → warning.
function nsDecorate_(out, sum, assignments) {
  if (!out || !sum) return out;
  var B = sum.banned || {}, I = sum.incidents || {};
  out.noShowOk = true;
  out.bannedAssigned = (assignments || []).filter(function (a) { return B[nsNorm(a.name)]; })
    .map(function (a) { return { name: a.name, route: a.route }; });
  if (out.state !== 'ok' || !out.list) return out;
  var normal = [], banned = [], bVol = 0;
  out.list.forEach(function (r) {
    var n = nsNorm(r.name), inc = I[n] || [];
    r.incidents = inc.length; r.incidentDetail = inc.slice(0, 30);
    if (B[n]) { r.banned = true; r.bannedAt = B[n].at; banned.push(r); bVol += Number(r.vol) || 0; } else normal.push(r);
  });
  out.list = normal.concat(banned);
  out.bannedInList = banned.length;
  if (out.stats && banned.length) {
    var s = out.stats;
    s.available = Math.max(0, s.available - banned.length);
    s.expectedVolume = Math.max(0, s.expectedVolume - bVol);
    if (s.unassigned != null) s.unassigned = Math.max(0, s.unassigned - banned.length);
    if (s.assigned != null) s.progress = s.available ? Math.min(1, s.assigned / s.available) : 0;
  }
  return out;
}

// ---- action router (used by the bound project and by the API web app) -----
function nsDispatch_(ss, ctx, action, a) {
  a = a || [];
  switch (action) {
    case 'state': nsNeed_(ctx, 'manager'); return nsCoreState_(ss, ctx);
    case 'submit': return nsCoreSubmit_(ss, ctx, a[0], a[1], a[2]);
    case 'summary': nsNeed_(ctx, 'manager'); return nsCoreSummary_(ss, ctx);
    case 'adminData': return nsCoreAdminData_(ss, ctx, a[0]);
    case 'edit': return nsCoreEdit_(ss, ctx, a[0], a[1], a[2]);
    case 'revoke': return nsCoreRevoke_(ss, ctx, a[0], a[1]);
    case 'unban': return nsCoreUnban_(ss, ctx, a[0], a[1]);
    case 'clearDriver': return nsCoreClearDriver_(ss, ctx, a[0]);
    case 'clearAllPreview': return nsCoreClearAllPreview_(ss, ctx);
    case 'clearAll': return nsCoreClearAll_(ss, ctx, a[0], a[1]);
  }
  throw nsErr_('BAD_ACTION', 'Unknown action.');
}
// Errors come back as data ({ok:false, code, error}) so the sidebar can keep the user's input.
function nsSafe_(fn) {
  try { var r = fn(); if (r && typeof r === 'object' && r.ok === undefined) r = { ok: true, data: r }; return r; }
  catch (e) { return { ok: false, code: e.nsCode || 'ERROR', error: String(e && e.message || e), extra: e.nsExtra || null }; }
}

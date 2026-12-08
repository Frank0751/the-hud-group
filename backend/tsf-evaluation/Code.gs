/**
 * TSF 2026 evaluation: standalone Apps Script web app for evaluate.html.
 *
 * Own project, own spreadsheet ("TSF  Evaluation 2026", id in EVAL.SHEET_ID), separate from the
 * application form. Deploy as: Execute as Me (engage@), Who has access: Anyone. Paste the /exec URL into
 * CONFIG.endpoint in evaluate.html. The script runs as engage@, so engage@ must be an Editor on the sheet.
 *
 * evaluate.html posts (as text/plain JSON):
 *   { kind: 'evalLookup', name }   -> the person's own participation counts, so they can confirm them
 *   { kind: 'evaluation', ... }    -> one completed evaluation
 *
 * Tabs in the sheet: Evaluation Responses (one row per submission, one column per question, columns added
 * automatically), Evaluation Records (one row per fellow: DBS reflections and attendance entries), and
 * Evaluation Summary (live counts by role). Answers are named on purpose; keep the sheet to the TSF team.
 */

function doPost(e) {
  return evalDoPost_(e);
}

function doGet() {
  return ContentService.createTextOutput('TSF evaluation is running.');
}

function evalDoPost_(e) {
  var out;
  try {
    var m = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (m.kind !== 'evaluation' && m.kind !== 'evalLookup') { out = { ok: false, error: 'Unknown request.' }; }
    else { out = handleEvaluation_(m); }
  } catch (err) {
    out = { ok: false, error: 'Something went wrong. Please try again.' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function evClean_(v) {
  return String(v === undefined || v === null ? '' : v).replace(/\r\n/g, '\n').trim();
}

function evPad_(n, width) {
  var s = String(n);
  while (s.length < width) { s = '0' + s; }
  return s;
}

function evSafe_(v) {
  var t = v === undefined || v === null ? '' : String(v);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

var EVAL = {
  // Own spreadsheet "TSF  Evaluation 2026" (kept apart from the applications sheet). Share it with engage@ as Editor.
  SHEET_ID: '1oJdnrhW_vvhB0BGg_BixkdcHUTQlNn6xeQs0qoMnnuQ',
  TAB: 'Evaluation Responses',
  RECORDS: 'Evaluation Records',
  SUMMARY: 'Evaluation Summary',
  REF_PREFIX: 'EV26-',
  // No submission is accepted after this moment, whatever the page shows.
  CLOSES_AT: '2026-12-18T23:59:59Z',
  ROLES: ['Fellow', 'TSFx mentee', 'TSF 2025 mentor', 'Facilitator', 'Associate', 'Coordinator', 'Fellow who left early'],
  MAX_ANSWERS: 90,
  MAX_ANSWER_LENGTH: 4000,
  MAX_LABEL_LENGTH: 160,
  MIN_SECONDS: 20,
  PER_EMAIL_PER_HOUR: 12,
  LOOKUPS_PER_HOUR: 400
};
var EVAL_BASE_COLS = ['Timestamp', 'Reference', 'Role', 'Name', 'Email', 'Based in', 'Repeat submission'];

function evalBook_() {
  return SpreadsheetApp.openById(EVAL.SHEET_ID);
}

function evalClosed_() {
  return !!(EVAL.CLOSES_AT && new Date() > new Date(EVAL.CLOSES_AT));
}

function handleEvaluation_(m) {
  if (m.kind === 'evalLookup') { return evalLookup_(m); }
  return evalSubmit_(m);
}

/* ------------------------------------------------------------------ */
/* Lookup                                                              */
/* ------------------------------------------------------------------ */

function evalTokens_(s) {
  return String(s || '').toLowerCase().replace(/[^a-z\s'-]/g, ' ').replace(/['-]/g, ' ').split(/\s+/).filter(function (t) { return t.length > 1; });
}

/** True when every word of the shorter name appears in the longer one, and at least two words match. */
function evalNameMatch_(a, b) {
  var ta = evalTokens_(a), tb = evalTokens_(b);
  if (ta.length < 2 || tb.length < 2) { return false; }
  var small = ta.length <= tb.length ? ta : tb, big = ta.length <= tb.length ? tb : ta;
  return small.every(function (t) { return big.indexOf(t) !== -1; });
}

function evalLookup_(m) {
  var cache = CacheService.getScriptCache();
  var key = 'evl-' + new Date().toISOString().slice(0, 13);
  var n = Number(cache.get(key) || 0);
  if (n >= EVAL.LOOKUPS_PER_HOUR) { return { ok: true, found: false }; }
  cache.put(key, String(n + 1), 3600);

  var name = evClean_(m.name).slice(0, 80);
  if (evalTokens_(name).length < 2) { return { ok: true, found: false }; }
  var sheet = evalBook_().getSheetByName(EVAL.RECORDS);
  if (!sheet || sheet.getLastRow() < 2) { return { ok: true, found: false }; }
  var head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, head.length).getValues();
  var iName = head.indexOf('Name'), iAlias = head.indexOf('Also written as');
  var hits = rows.filter(function (r) {
    if (evalNameMatch_(name, r[iName])) { return true; }
    return String(r[iAlias] || '').split(';').some(function (a) { return a.trim() && evalNameMatch_(name, a); });
  });
  if (hits.length !== 1) { return { ok: true, found: false }; }
  var r = hits[0];
  function num(col) { var v = Number(r[head.indexOf(col)]); return isFinite(v) ? v : 0; }
  return {
    ok: true, found: true,
    dbsWeeks: num('DBS weeks with a reflection'), dbsTotal: num('DBS weeks counted'),
    present: num('Attendance marked present'), recorded: num('Attendance entries recorded'),
    recordedFrom: String(r[head.indexOf('Attendance recorded for')] || '')
  };
}

/* ------------------------------------------------------------------ */
/* Submit                                                              */
/* ------------------------------------------------------------------ */

function evalSubmit_(m) {
  if (m.website) { return { ok: true, ref: EVAL.REF_PREFIX + '000' }; } // honeypot
  if (evalClosed_()) {
    return { ok: false, closed: true, error: 'The TSF 2026 evaluation closed on 18 December 2026. Thank you for your interest.' };
  }
  var errors = [];
  var role = evClean_(m.role);
  if (EVAL.ROLES.indexOf(role) === -1) { errors.push('Please choose your role.'); }
  var name = evClean_(m.name).slice(0, 100);
  if (name.length < 2) { errors.push('Please enter your full name.'); }
  var email = evClean_(m.email).toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errors.push('Please enter a valid email address.'); }
  var where = evClean_(m.basedIn).slice(0, 80);
  if (typeof m.elapsedMs === 'number' && m.elapsedMs < EVAL.MIN_SECONDS * 1000) {
    errors.push('That was a little quick. Please read each question and submit again.');
  }
  var answers = Array.isArray(m.answers) ? m.answers : [];
  if (!answers.length || answers.length > EVAL.MAX_ANSWERS) { errors.push('Please answer the questions before submitting.'); }
  if (errors.length) { return { ok: false, error: errors[0], errors: errors }; }

  var cache = CacheService.getScriptCache();
  var ek = 'evs-' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email)).slice(0, 24) + new Date().toISOString().slice(0, 13);
  var count = Number(cache.get(ek) || 0);
  if (count >= EVAL.PER_EMAIL_PER_HOUR) { return { ok: false, error: 'Too many submissions from this email. Please try again later.' }; }
  cache.put(ek, String(count + 1), 3600);

  var clean = [];
  var seen = {};
  answers.forEach(function (a) {
    if (!a || typeof a !== 'object') { return; }
    var label = evClean_(a.q).replace(/\s+/g, ' ').slice(0, EVAL.MAX_LABEL_LENGTH);
    var val = Array.isArray(a.a) ? a.a.map(evClean_).join('; ') : evClean_(a.a);
    if (!label || val === '') { return; }
    label = '[' + role + '] ' + label;
    if (seen[label]) { label += ' (' + (seen[label] + 1) + ')'; seen[label] = (seen[label] || 1) + 1; } else { seen[label] = 1; }
    clean.push({ label: label, value: val.slice(0, EVAL.MAX_ANSWER_LENGTH) });
  });

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var ref;
  try {
    var ss = evalBook_();
    var sheet = ss.getSheetByName(EVAL.TAB) || ss.insertSheet(EVAL.TAB);
    if (sheet.getLastRow() === 0) {
      var h = sheet.getRange(1, 1, 1, EVAL_BASE_COLS.length);
      h.setValues([EVAL_BASE_COLS]);
      h.setFontWeight('bold').setBackground('#541854').setFontColor('#ffffff').setWrap(true).setVerticalAlignment('middle');
      sheet.setFrozenRows(1);
      sheet.setFrozenColumns(4);
    }
    var head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    var fresh = clean.filter(function (c) { return head.indexOf(c.label) === -1; }).map(function (c) { return c.label; });
    if (fresh.length) {
      // A sheet starts with 26 columns and writing past the edge fails, so widen it first.
      var missing = head.length + fresh.length - sheet.getMaxColumns();
      if (missing > 0) { sheet.insertColumnsAfter(sheet.getMaxColumns(), missing); }
      var hr = sheet.getRange(1, head.length + 1, 1, fresh.length);
      hr.setValues([fresh]).setFontWeight('bold').setBackground('#7a297a').setFontColor('#ffffff').setWrap(true).setVerticalAlignment('middle');
      head = head.concat(fresh);
    }
    var repeat = false;
    var last = sheet.getLastRow();
    if (last > 1) {
      var emails = sheet.getRange(2, 5, last - 1, 1).getValues();
      var roles = sheet.getRange(2, 3, last - 1, 1).getValues();
      for (var i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).toLowerCase() === email && String(roles[i][0]) === role) { repeat = true; break; }
      }
    }
    ref = EVAL.REF_PREFIX + evPad_(last, 3);
    var row = head.map(function () { return ''; });
    var base = [new Date(), ref, role, name, email, where, repeat ? 'Yes' : ''];
    base.forEach(function (v, i) { row[i] = i === 0 ? v : evSafe_(v); });
    clean.forEach(function (c) { row[head.indexOf(c.label)] = evSafe_(c.value); });
    var target = last + 1;
    var range = sheet.getRange(target, 1, 1, head.length);
    range.setNumberFormats([head.map(function (c, i) { return i === 0 ? 'yyyy-mm-dd hh:mm' : '@'; })]);
    range.setValues([row]);
    range.setVerticalAlignment('top');
  } finally {
    lock.releaseLock();
  }
  return { ok: true, ref: ref };
}

if (typeof module !== 'undefined') {
  module.exports = { handleEvaluation_: handleEvaluation_, evalNameMatch_: evalNameMatch_, EVAL: EVAL };
}

/**
 * REGISTER YOUR INTEREST → Google Sheet
 *
 * Paste this into the Apps Script editor of the spreadsheet that should hold
 * the submissions (Extensions → Apps Script), then deploy it as a web app and
 * put the /exec URL in VITE_REGISTER_INTEREST_ENDPOINT. Full steps are in the
 * README under "Register Interest → Google Sheets".
 *
 * The landing page POSTs one JSON object per submission with a text/plain
 * content type — deliberately, so the browser skips the CORS preflight that a
 * web app cannot answer. See src/utils/registerInterestSubmit.js.
 */

/* The tab rows are appended to. Created on the first submission if missing. */
var SHEET_NAME = 'Responses';

/* Column order, and the header row written once at the top of a fresh sheet.
   Keys match what registerInterestSubmit.js sends; adding a field means adding
   it in both places. Reordering here reorders the columns — but only on a new
   sheet: an existing sheet keeps the headers it already has, and values are
   matched to them by name, so a column you move by hand keeps working. */
var COLUMNS = [
  ['submittedAt', 'Submitted at'],
  ['role', 'Role'],
  ['name', 'Name'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['postcode', 'Postcode'],
  ['services', 'Services'],
  ['work', 'How they work'],
  ['source', 'Source'],
  ['page', 'Page'],
];

function doPost(e) {
  try {
    var body = e && e.postData ? e.postData.contents : '';
    var data = body ? JSON.parse(body) : {};

    /* Two submissions landing together would otherwise both read the same
       last row and one would overwrite the other. 30s is far longer than an
       append needs, and a caller that times out simply retries. */
    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      appendRow_(data);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true });
  } catch (error) {
    /* Answered as 200 + ok:false, not as a thrown error: Apps Script renders a
       thrown error as an HTML page the browser cannot read cross-origin, so
       the page would see an opaque failure instead of this message. The client
       checks the ok field for exactly this reason. */
    return json_({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

/* A GET is only ever a human checking the deployment is alive. */
function doGet() {
  return json_({ ok: true, service: 'pawfront-register-interest' });
}

function appendRow_(data) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
  }

  /* Header row: written on a first-ever submission, then trusted. */
  if (sheet.getLastRow() === 0) {
    var headers = COLUMNS.map(function (column) {
      return column[1];
    });
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  /* Values are placed under the headers the sheet actually has rather than by
     position, so hand-reordered or hand-renamed columns don't silently shift
     every later row. An unrecognised header just stays empty. */
  var width = Math.max(sheet.getLastColumn(), COLUMNS.length);
  var present = sheet.getRange(1, 1, 1, width).getValues()[0];
  var byHeader = {};
  COLUMNS.forEach(function (column) {
    byHeader[column[1]] = column[0];
  });

  var row = present.map(function (header) {
    var key = byHeader[String(header).trim()];
    if (!key) return '';
    var value = data[key];
    if (value === undefined || value === null) return '';
    /* A leading ' keeps the sheet from reading a value as a formula, and keeps
       a postcode or phone number from being helpfully reformatted as a number
       or a date. Timestamps are left alone so they sort. */
    var text = String(value);
    if (key !== 'submittedAt' && /^[=+\-@]/.test(text)) return "'" + text;
    return text;
  });

  sheet.appendRow(row);
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Ambrosia booking form backend (Google Apps Script, bound to a Google Sheet).
 *
 * Each submission from the website is
 *   1. appended as a row to the "Bookings" sheet (kept permanently), and
 *   2. emailed to BOOKING_EMAIL with the subject "[Duy] Booking DUY-YYMMDD-XXXX · Name".
 *
 * Setup: see README.md in this folder.
 */

const BOOKING_EMAIL = 'booking@ambrosia.vn';
const SUBJECT_TAG = '[Duy]';
const SHEET_NAME = 'Bookings';
const TIMEZONE = 'Asia/Ho_Chi_Minh';
const HEADERS = ['Thời gian', 'Mã booking', 'Tên', 'Số điện thoại', 'Email', 'Yêu cầu', 'Trang gửi', 'Email đã gửi'];
const ID_PATTERN = /^DUY-\d{6}-[A-Z0-9]{4}$/;

/** Run once from the editor to create the sheet header and grant permissions. */
function setup() {
  getSheet_();
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p._gotcha) return json_({ ok: true }); // honeypot: bots fill this hidden field

  const name = clean_(p.preferred_name, 120);
  const phone = clean_(p.phone, 40);
  const email = clean_(p.email, 120);
  const request = clean_(p.request, 4000);
  const page = clean_(p.page, 300);
  if (!name || (!phone && !email)) return json_({ ok: false, error: 'missing_fields' });

  const id = ID_PATTERN.test(p.booking_id || '') ? p.booking_id : makeId_();
  const subject = `${SUBJECT_TAG} Booking ${id} · ${name}`;
  const now = new Date();

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let row;
  try {
    const sheet = getSheet_();
    sheet.appendRow([now, id, name, phone, email, request, page, '']);
    row = sheet.getLastRow();
  } finally {
    lock.releaseLock();
  }

  const body = [
    `Mã booking: ${id}`,
    `Thời gian: ${Utilities.formatDate(now, TIMEZONE, 'dd/MM/yyyy HH:mm')}`,
    `Tên: ${name}`,
    `Số điện thoại: ${phone || '(không có)'}`,
    `Email: ${email || '(không có)'}`,
    '',
    'Yêu cầu:',
    request || '(không ghi)',
    '',
    `Gửi từ: ${page || 'drduydangpham.com'}`,
  ].join('\n');

  let mailed = 'OK';
  try {
    const options = { to: BOOKING_EMAIL, subject, body, name: 'Website drduydangpham.com' };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) options.replyTo = email;
    MailApp.sendEmail(options);
  } catch (err) {
    // The row is already saved, so the booking is not lost even if email fails (e.g. daily quota).
    mailed = 'LỖI: ' + err;
  }
  getSheet_().getRange(row, HEADERS.length).setValue(mailed);

  return json_({ ok: true, id });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function makeId_() {
  const ymd = Utilities.formatDate(new Date(), TIMEZONE, 'yyMMdd');
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (let i = 0; i < 4; i++) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `DUY-${ymd}-${tail}`;
}

function clean_(value, max) {
  let s = String(value || '').trim().slice(0, max);
  // Stop spreadsheet formula injection when the sheet is opened.
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

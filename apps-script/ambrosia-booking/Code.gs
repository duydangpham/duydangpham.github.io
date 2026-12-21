/**
 * Ambrosia booking form backend (Google Apps Script, bound to a Google Sheet).
 *
 * Each submission from the website is
 *   1. appended as a row to the "Bookings" sheet (kept permanently), and
 *   2. emailed to BOOKING_EMAIL with the subject "[Duy] Booking DUY-YYMMDD-XXXX · Name".
 *
 * Anti-spam (see doPost): honeypot field, minimum fill time, required + validated fields,
 * too many links, one booking per phone number per 10 minutes, and an hourly cap on emails.
 * Spam that trips the silent checks gets a normal "ok" reply so bots do not learn to adapt.
 *
 * Setup: see README.md in this folder.
 */

const BOOKING_EMAIL = 'booking@ambrosia.vn';
const SUBJECT_TAG = '[Duy]';
const SHEET_NAME = 'Bookings';
const TIMEZONE = 'Asia/Ho_Chi_Minh';
const HEADERS = ['Thời gian', 'Mã booking', 'Tên', 'Số điện thoại', 'Email', 'Yêu cầu', 'Trang gửi', 'Email đã gửi'];
const ID_PATTERN = /^DUY-\d{6}-[A-Z0-9]{4}$/;
const MIN_FILL_MS = 3000; // people need more than 3 seconds to fill the form
const PHONE_COOLDOWN_S = 10 * 60; // same phone number: one booking per 10 minutes
const MAX_PER_HOUR = 20; // all bookings: at most 20 per hour (protects the daily email quota)
const MAX_LINKS = 2;

/** Run once from the editor to create the sheet header and grant permissions. */
function setup() {
  getSheet_();
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  const id = ID_PATTERN.test(p.booking_id || '') ? p.booking_id : makeId_();
  const silentOk = json_({ ok: true, id });

  // 1. Honeypot: a hidden field that only bots fill in.
  if (p._gotcha) return silentOk;
  // 2. Too fast: bots submit instantly. Missing "elapsed" also means the request did not come from the form.
  const elapsed = Number(p.elapsed);
  if (!(elapsed >= MIN_FILL_MS)) return silentOk;

  const name = clean_(p.preferred_name, 120);
  const phone = clean_(p.phone, 40);
  const email = clean_(p.email, 120);
  const request = clean_(p.request, 4000);
  const page = clean_(p.page, 300);
  // 3. Required fields: name, a valid phone number and a request of at least 10 characters.
  if (!name || !phoneOk_(phone) || request.length < 10) return json_({ ok: false, error: 'missing_fields' });
  // 4. Link spam.
  if ((request.match(/https?:\/\/|www\./gi) || []).length > MAX_LINKS) return silentOk;

  // 5. Same phone number again within 10 minutes: treat as a duplicate.
  const cache = CacheService.getScriptCache();
  const phoneKey = 'phone:' + phone.replace(/\D/g, '');
  if (cache.get(phoneKey)) return silentOk;

  const subject = `${SUBJECT_TAG} Booking ${id} · ${name}`;
  const now = new Date();

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let row;
  try {
    // 6. Hourly cap on all bookings, so a flood cannot use up the email quota.
    const hourKey = 'hour:' + Utilities.formatDate(now, TIMEZONE, 'yyyyMMddHH');
    const count = Number(cache.get(hourKey) || 0);
    if (count >= MAX_PER_HOUR) return json_({ ok: false, error: 'rate_limited' });
    cache.put(hourKey, String(count + 1), 3600);
    cache.put(phoneKey, '1', PHONE_COOLDOWN_S);

    const sheet = getSheet_();
    // Leading ' keeps the phone as text, so Sheets does not drop the leading 0.
    sheet.appendRow([now, id, name, phone.startsWith("'") ? phone : "'" + phone, email, request, page, '']);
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

function phoneOk_(value) {
  const d = String(value || '').replace(/[\s.\-()]/g, '');
  return /^'?0\d{9,10}$/.test(d) || /^'?\+\d{8,15}$/.test(d);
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

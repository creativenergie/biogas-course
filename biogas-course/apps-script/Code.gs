/**
 * CREATIVenergie Biogas Course — Registration & Code Validator
 *
 * HOW TO DEPLOY
 * ─────────────
 * 1. Open Google Sheets → create/open "Biogas Course Registrations".
 *    Paste the Spreadsheet ID into SPREADSHEET_ID below.
 *
 * 2. Extensions → Apps Script → paste this file → Save.
 *
 * 3. Deploy → New deployment
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Authorise and copy the Web app URL → paste into _config.env as APPS_SCRIPT_URL.
 *
 * ACTIONS
 * ───────
 *   GET ?action=register&name=...&email=...&country=...
 *     → generates a unique BG-XXXX code, emails it to the learner, stores in sheet
 *     → {"success": true, "message": "Code sent to email@example.com"}
 *
 *   GET ?action=validate&code=BG-XXXX
 *     → {"valid": true} or {"valid": false}
 *
 *   GET ?action=score&code=BG-XXXX&name=...&session=...&score=...
 *     → records a quiz score against the learner's row
 *     → {"success": true}
 *
 *   GET ?action=gamescore&player=...&n=...&score=...&vill=...&badges=...&weeks=...&end=...
 *     → records one finished game of Bio-Gaz in the "GameScores" sheet and returns the leaderboards
 *       player = random id the game keeps in the browser (not personal data)
 *       n      = 0–99,999: the player's generated name (e.g. "Brave Sunrise Hornbill"); the name is
 *                built here from the word lists below, so nobody can post their own text
 *
 *   GET ?action=leaderboard&player=...
 *     → {"success": true, "month": [...top 10], "ever": [...top 10], "monthRank": 3, "everRank": 12, ...}
 *       Each player appears once, with their best score. Playing again only moves you up if you beat it.
 */

const SPREADSHEET_ID = '1phaxmLTgFGGhI2A24Lzt5H9UmszFu0RHmp7hjZbEPeo';
const SHEET_NAME     = 'Registrations';

const EMAIL_SUBJECT  = 'Your CREATIVenergie Biogas Course Access Code';
const COURSE_URL     = 'https://learn.creativenergie.co.uk';
const FROM_NAME      = 'CREATIVenergie';

// ── Entry point ────────────────────────────────────────────────────────────

function doGet(e) {
  const action  = (e.parameter.action  || 'validate').toLowerCase();
  const code    = (e.parameter.code    || '').trim().toUpperCase();
  const name    = (e.parameter.name    || '').trim();
  const email   = (e.parameter.email   || '').trim().toLowerCase();
  const country = (e.parameter.country || '').trim();
  const session = (e.parameter.session || '').trim();
  const score   = (e.parameter.score   || '').trim();
  const honey   = (e.parameter.honey   || '').trim();

  // Honeypot: if the hidden field has a value, silently fake success
  if (honey) {
    return respond({ success: true, message: 'ok' });
  }

  try {
    const sheet = getOrCreateSheet();

    if (action === 'register') {
      if (!name || !email) {
        return respond({ success: false, error: 'Name and email are required.' });
      }
      return handleRegister(sheet, name, email, country);

    } else if (action === 'gamescore') {
      return handleGameScore(e.parameter);

    } else if (action === 'gameplay') {
      return handleGamePlay(e.parameter);

    } else if (action === 'pricelists') {
      return respond(priceLists(sheet, code));

    } else if (action === 'pricesave') {
      return handlePriceSave(sheet, code, e.parameter);

    } else if (action === 'leaderboard') {
      return respond(leaderboard(String(e.parameter.player || '')));

    } else if (action === 'score') {
      if (!code) return respond({ success: false, error: 'No code provided.' });
      return handleScore(sheet, code, session, score);

    } else {
      if (!code) return respond({ valid: false, error: 'No code provided.' });
      return handleValidate(sheet, code);
    }

  } catch (err) {
    return respond({ success: false, valid: false, error: err.message });
  }
}

// ── Handlers ───────────────────────────────────────────────────────────────

function handleRegister(sheet, name, email, country) {
  // Check if this email already has a code — resend if so
  const existing = getRowByEmail(sheet, email);
  if (existing) {
    const existingCode = existing[0];
    try { sendCodeEmail(email, name, existingCode); } catch(e) {}
    return respond({ success: true, message: 'Code resent to ' + email });
  }

  // Generate a unique code
  const code = generateUniqueCode(sheet);

  // Store in sheet first — registration succeeds even if email fails
  sheet.appendRow([
    code,
    name,
    email,
    country,
    new Date().toISOString(),
    '', '', '', '', '', // score columns (sessions 1–8 + total)
    '', '', ''
  ]);

  // Email the code (non-fatal — code is already saved)
  var emailOk = true;
  try {
    sendCodeEmail(email, name, code);
  } catch(e) {
    emailOk = false;
    Logger.log('Email failed for ' + email + ': ' + e.message);
  }

  if (!emailOk) {
    return respond({ success: true, message: 'Registered. Email delivery failed — contact info@creativenergie.co.uk with your name and we will send your code manually. Your code: ' + code });
  }
  return respond({ success: true, message: 'Code sent to ' + email });
}

function handleValidate(sheet, code) {
  const codes = getAllCodes(sheet);
  return respond({ valid: codes.includes(code) });
}

function handleScore(sheet, code, session, score) {
  const data   = sheet.getDataRange().getValues();
  const colMap = { '1':6,'2':7,'3':8,'4':9,'5':10,'6':11,'7':12,'8':13 };
  const col    = colMap[session];

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim().toUpperCase() === code) {
      if (col) sheet.getRange(i + 1, col).setValue(score);
      return respond({ success: true });
    }
  }
  return respond({ success: false, error: 'Code not found.' });
}

// ── Bio-Gaz game leaderboard ───────────────────────────────────────────────
// These word lists MUST match LB_ADJ / LB_MID / LB_ANI in sessions/game-biogaz.md.
// 50 × 40 × 50 = 100,000 names.
const LB_ADJ=["Brave", "Bright", "Clever", "Cheerful", "Gentle", "Mighty", "Swift", "Wise", "Happy", "Lucky", "Bold", "Calm", "Kind", "Proud", "Quick", "Smart", "Steady", "Sunny", "Jolly", "Noble", "Busy", "Daring", "Eager", "Fearless", "Friendly", "Golden", "Grand", "Hardy", "Honest", "Humble", "Keen", "Lively", "Loyal", "Merry", "Nimble", "Patient", "Plucky", "Quiet", "Radiant", "Royal", "Shiny", "Speedy", "Sparkly", "Strong", "Super", "Tidy", "Trusty", "Witty", "Zesty", "Mellow"];
const LB_MID=["Sunrise", "Sunset", "Baobab", "Acacia", "Mango", "Maize", "River", "Rain", "Thunder", "Valley", "Savanna", "Mountain", "Lake", "Forest", "Meadow", "Harvest", "Ember", "Flame", "Spark", "Breeze", "Desert", "Coffee", "Banana", "Cassava", "Millet", "Bean", "Lantern", "Comet", "Star", "Moon", "Cloud", "Rainbow", "Pebble", "Clay", "Bamboo", "Coral", "Jasmine", "Hibiscus", "Ginger", "Honey"];
const LB_ANI=["Antelope", "Baboon", "Buffalo", "Bushbaby", "Caracal", "Chameleon", "Cheetah", "Crane", "Crocodile", "Dikdik", "Eagle", "Egret", "Eland", "Elephant", "Flamingo", "Gazelle", "Gecko", "Giraffe", "Gorilla", "Guineafowl", "Hippo", "Hornbill", "Hyena", "Ibis", "Impala", "Jackal", "Kingfisher", "Kudu", "Leopard", "Lion", "Meerkat", "Mongoose", "Okapi", "Oryx", "Ostrich", "Pangolin", "Parrot", "Pelican", "Porcupine", "Rhino", "Serval", "Starling", "Stork", "Sunbird", "Tortoise", "Turaco", "Warthog", "Weaver", "Wildebeest", "Zebra"];
const GAME_SHEET = 'GameScores';
const MAX_GAME_SCORE = 10000;

function lbName(n) {
  n = Math.max(0, Math.min(99999, Math.floor(n)));
  return LB_ADJ[n % 50] + ' ' + LB_MID[Math.floor(n / 50) % 40] + ' ' + LB_ANI[Math.floor(n / 2000) % 50];
}

function monthKey(d) {
  return Utilities.formatDate(d || new Date(), 'Etc/UTC', 'yyyy-MM');
}

function getGameSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(GAME_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(GAME_SHEET);
    sheet.appendRow(['Time', 'Month', 'Player', 'Name no.', 'Name', 'Score', 'Villages done', 'Badges', 'Weeks', 'Ending']);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 10).setFontWeight('bold').setBackground('#fff8e1');
  }
  return sheet;
}

function handleGameScore(p) {
  const player = String(p.player || '');
  const n      = parseInt(p.n, 10);
  const score  = parseInt(p.score, 10);
  if (!/^[a-z0-9]{8,24}$/.test(player)) return respond({ success: false, error: 'Bad player id.' });
  if (!(n >= 0 && n <= 99999))          return respond({ success: false, error: 'Bad name.' });
  if (!(score >= 0 && score <= MAX_GAME_SCORE)) return respond({ success: false, error: 'Bad score.' });
  const vill   = Math.max(0, Math.min(3, parseInt(p.vill, 10) || 0));
  const badges = Math.max(0, Math.min(8, parseInt(p.badges, 10) || 0));
  const weeks  = Math.max(0, Math.min(99, parseInt(p.weeks, 10) || 0));
  const end    = String(p.end || '').replace(/[^a-z]/g, '').slice(0, 12);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const before = leaderboard(player);
    const now = new Date();
    getGameSheet().appendRow([now.toISOString(), monthKey(now), player, n, lbName(n), score, vill, badges, weeks, end]);
    const after = leaderboard(player);
    after.prevBest = before.myBest;
    after.prevMonthBest = before.myMonthBest;
    return respond(after);
  } finally {
    lock.releaseLock();
  }
}

// ── Price lists for the Digester Designer ──────────────────────────────────
// People save local prices from the designer's 💲 Prices tab. Each list is kept
// with the email address behind the course code, so people see their own lists
// again even with a new code. Nobody else sees a list until CREATIVenergie ticks
// "Approved" in the PriceLists sheet. Emails are never sent back to the page.
const PRICE_SHEET = 'PriceLists';
const PRICE_COLS  = ['ID', 'Email', 'Name', 'Currency', 'Per USD', 'Prices from', 'Items (JSON)', 'Approved', 'Created', 'Updated'];

function getPriceSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(PRICE_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(PRICE_SHEET);
    sheet.appendRow(PRICE_COLS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, PRICE_COLS.length).setFontWeight('bold').setBackground('#e8f5e9');
    sheet.getRange('H2:H').insertCheckboxes();
  }
  return sheet;
}

function emailForCode(regSheet, code) {
  if (!/^BG-[A-Z2-9]{4}$/.test(code)) return '';
  const data = regSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim().toUpperCase() === code) return String(data[i][2]).trim().toLowerCase();
  }
  return '';
}

function priceRowToList(r) {
  let items = {};
  try { items = JSON.parse(r[6] || '{}'); } catch (e) {}
  return { id: String(r[0]), name: String(r[2]), currency: String(r[3]), per_usd: Number(r[4]) || '', date: String(r[5] || ''), items: items, approved: r[7] === true };
}

function priceLists(regSheet, code) {
  const email = emailForCode(regSheet, code);
  const rows = getPriceSheet().getDataRange().getValues().slice(1);
  return {
    success: true,
    approved: rows.filter(function (r) { return r[7] === true; }).map(priceRowToList),
    mine: email ? rows.filter(function (r) { return String(r[1]).toLowerCase() === email; }).map(priceRowToList) : []
  };
}

function handlePriceSave(regSheet, code, p) {
  const email = emailForCode(regSheet, code);
  if (!email) return respond({ success: false, error: 'We couldn\'t find that course code. Please check it.' });
  const name = String(p.name || '').trim().slice(0, 60);
  const currency = String(p.currency || '').trim().slice(0, 10);
  const perUsd = parseFloat(p.per_usd);
  const date = String(p.date || '').trim().slice(0, 30);
  if (!name || !currency || !(perUsd > 0)) return respond({ success: false, error: 'Please fill in the place, the currency and the exchange rate.' });
  let items;
  try { items = JSON.parse(p.items || '{}'); } catch (e) { return respond({ success: false, error: 'Bad price list.' }); }
  const clean = {};
  Object.keys(items).slice(0, 80).forEach(function (k) {
    const v = Number(items[k]);
    if (/^[a-z0-9]{1,20}$/.test(k) && v >= 0 && v < 1e9) clean[k] = v;
  });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getPriceSheet(), now = new Date().toISOString();
    const data = sheet.getDataRange().getValues();
    const id = String(p.id || '');
    for (let i = 1; i < data.length; i++) {
      // update your own list; a change needs approving again
      if (id && String(data[i][0]) === id && String(data[i][1]).toLowerCase() === email) {
        sheet.getRange(i + 1, 3, 1, 8).setValues([[name, currency, perUsd, date, JSON.stringify(clean), false, data[i][8], now]]);
        return respond({ success: true, id: id });
      }
    }
    const newId = Utilities.getUuid().slice(0, 8);
    sheet.appendRow([newId, email, name, currency, perUsd, date, JSON.stringify(clean), false, now, now]);
    return respond({ success: true, id: newId });
  } finally {
    lock.releaseLock();
  }
}

// ── Game plays ─────────────────────────────────────────────────────────────
// One row each time someone starts the Bio-Gaz game. No personal details: just the game's random
// player id, and whether they came from the course or from the public game link.
// The "Game stats" sheet adds up the totals.
const PLAY_SHEET  = 'GamePlays';
const STATS_SHEET = 'Game stats';

function getPlaySheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(PLAY_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(PLAY_SHEET);
    sheet.appendRow(['Time', 'Month', 'Player', 'From', 'Device']);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#e8f5e9');
  }
  if (!ss.getSheetByName(STATS_SHEET)) {
    const st = ss.insertSheet(STATS_SHEET);
    const P = "'" + PLAY_SHEET + "'", S = "'" + GAME_SHEET + "'";
    st.getRange(1, 1, 9, 2).setValues([
      ['Bio-Gaz game', 'Total'],
      ['Games started (all time)',        '=MAX(0,COUNTA(' + P + '!A:A)-1)'],
      ['Different players (all time)',    '=IFERROR(COUNTUNIQUE(' + P + '!C2:C),0)'],
      ['Games started this month',        '=COUNTIF(' + P + '!B:B,TEXT(TODAY(),"yyyy-mm"))'],
      ['Different players this month',    '=IFERROR(COUNTUNIQUE(FILTER(' + P + '!C2:C,' + P + '!B2:B=TEXT(TODAY(),"yyyy-mm"))),0)'],
      ['Started from the course',         '=COUNTIF(' + P + '!D:D,"course")'],
      ['Started from the public link',    '=COUNTIF(' + P + '!D:D,"link")'],
      ['Games played to the end',         '=MAX(0,COUNTA(' + S + '!A:A)-1)'],
      ['Played on a phone',               '=COUNTIF(' + P + '!E:E,"phone")'],
    ]);
    st.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#e8f5e9');
    st.setColumnWidth(1, 240);
  }
  return sheet;
}

function handleGamePlay(p) {
  const player = String(p.player || '');
  if (!/^[a-z0-9]{8,24}$/.test(player)) return respond({ success: false, error: 'Bad player id.' });
  const from   = p.from === 'link' ? 'link' : 'course';
  const device = p.device === 'phone' ? 'phone' : 'computer';
  const now = new Date();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getPlaySheet().appendRow([now.toISOString(), monthKey(now), player, from, device]);
  } finally {
    lock.releaseLock();
  }
  return respond({ success: true });
}

// Best score per player, ever and this month. The newest name a player used is shown.
function leaderboard(player) {
  const rows = getGameSheet().getDataRange().getValues().slice(1);
  const mk = monthKey();
  const latestName = {};
  rows.forEach(function (r) { latestName[r[2]] = r[4]; });
  function best(list) {
    const m = {};
    list.forEach(function (r) {
      const id = r[2], sc = Number(r[5]);
      if (!m[id] || sc > m[id].score) m[id] = { id: id, score: sc, vill: Number(r[6]), badges: Number(r[7]) };
    });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.score - a.score; });
  }
  function top(arr) {
    return arr.slice(0, 10).map(function (x) {
      return { name: latestName[x.id], score: x.score, vill: x.vill, badges: x.badges, me: x.id === player };
    });
  }
  function rankOf(arr) { const i = arr.findIndex(function (x) { return x.id === player; }); return i < 0 ? null : i + 1; }
  const ever = best(rows), month = best(rows.filter(function (r) { return r[1] === mk; }));
  const me = ever.find(function (x) { return x.id === player; });
  const meM = month.find(function (x) { return x.id === player; });
  return {
    success: true,
    ever: top(ever), month: top(month),
    everRank: rankOf(ever), monthRank: rankOf(month),
    everCount: ever.length, monthCount: month.length,
    myBest: me ? me.score : null, myMonthBest: meM ? meM.score : null
  };
}

// ── Email ──────────────────────────────────────────────────────────────────

function sendCodeEmail(email, name, code) {
  const firstName = name.split(' ')[0];
  const body = `Hi ${firstName},

Welcome to the CREATIVenergie Biogas Training Course!

Your personal access code is:

    ${code}

To start the course, visit:
${COURSE_URL}

Enter your code on the home page to unlock all eight sessions.

Keep this code safe — you will need it each time you return to the course and to submit your quiz scores.

If you have any questions, reply to this email.

Good luck!

The CREATIVenergie Team
https://creativenergie.co.uk`;

  const htmlBody = `
<div style="font-family:sans-serif;max-width:540px;margin:0 auto;color:#333;">
  <div style="background:#1b5e20;padding:1.2rem 1.5rem;border-radius:8px 8px 0 0;">
    <h2 style="color:white;margin:0;font-size:1.2rem;">🌿 CREATIVenergie Biogas Course</h2>
  </div>
  <div style="border:1px solid #c8e6c9;border-top:none;padding:1.5rem;border-radius:0 0 8px 8px;">
    <p>Hi <b>${firstName}</b>,</p>
    <p>Welcome to the CREATIVenergie Biogas Training Course!</p>
    <p>Your personal access code is:</p>
    <div style="background:#f1f8e9;border:2px solid #a5d6a7;border-radius:8px;padding:1rem;text-align:center;margin:1rem 0;">
      <span style="font-size:2rem;font-weight:900;letter-spacing:0.15em;color:#1b5e20;">${code}</span>
    </div>
    <p>To start the course, click the button below and enter your code on the home page:</p>
    <div style="text-align:center;margin:1.5rem 0;">
      <a href="${COURSE_URL}" style="background:#1b5e20;color:white;padding:0.75rem 2rem;border-radius:6px;text-decoration:none;font-weight:700;font-size:1rem;">Start the Course →</a>
    </div>
    <p style="font-size:0.85rem;color:#777;">Keep this code safe — you will need it each time you return and to submit your quiz scores.</p>
    <hr style="border:none;border-top:1px solid #e0e0e0;margin:1.5rem 0;">
    <p style="font-size:0.85rem;color:#777;">The CREATIVenergie Team &mdash; <a href="https://creativenergie.co.uk">creativenergie.co.uk</a></p>
  </div>
</div>`;

  MailApp.sendEmail({
    to: email,
    subject: EMAIL_SUBJECT,
    body: body,
    htmlBody: htmlBody,
    name: FROM_NAME,
  });
}

function testEmail() {
  sendCodeEmail('joel@creativenergie.co.uk', 'Test User', 'BG-TEST');
  Logger.log('testEmail completed');
}

// ── Helpers ────────────────────────────────────────────────────────────────

function generateUniqueCode(sheet) {
  const chars    = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const existing = getAllCodes(sheet);
  let code;
  do {
    code = 'BG-';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
  } while (existing.includes(code));
  return code;
}

function getAllCodes(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];
  return data.slice(1)
    .map(row => String(row[0]).trim().toUpperCase())
    .filter(Boolean);
}

function getRowByEmail(sheet, email) {
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][2]).trim().toLowerCase() === email) {
      return data[i];
    }
  }
  return null;
}

function getOrCreateSheet() {
  const ss    = SpreadsheetApp.openById(SPREADSHEET_ID);
  let   sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Code','Name','Email','Country','Registered At',
      'S1','S2','S3','S4','S5','S6','S7','S8'
    ]);
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,13).setFontWeight('bold').setBackground('#e8f5e9');
  }
  return sheet;
}

function respond(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

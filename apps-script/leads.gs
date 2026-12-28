// Google Apps Script behind the portfolio lead form. Lives in a Google Sheet (Extensions > Apps Script).
// /api/lead on the site POSTs JSON here with a shared secret; this appends a row and emails Daryl.
//
// Setup:
// 1. New Google Sheet > Extensions > Apps Script > paste this file.
// 2. Project Settings > Script properties > add LEAD_SECRET = <long random string> (same value as LEAD_WEBHOOK_SECRET on Vercel).
// 3. Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone". Copy the /exec URL into LEAD_WEBHOOK_URL.
// 4. Redeploy (Manage deployments > edit > New version) after any change to this file; the /exec URL stays the same.

const SHEET_NAME = 'Leads'
const HEADERS = ['Received', 'Topic', 'Name', 'Email', 'Company', 'Message', 'Source', 'Status', 'Follow up on', 'Notes']
const FOLLOW_UP_DAYS = 3

function doPost(e) {
  let body
  try {
    body = JSON.parse(e.postData.contents)
  } catch (err) {
    return json({ ok: false, error: 'bad json' })
  }
  if (!body.secret || body.secret !== PropertiesService.getScriptProperties().getProperty('LEAD_SECRET')) {
    return json({ ok: false, error: 'unauthorized' })
  }

  const sheet = getSheet()
  const now = new Date()
  const followUp = new Date(now.getTime() + FOLLOW_UP_DAYS * 24 * 60 * 60 * 1000)
  sheet.appendRow([
    now,
    cell(body.topicLabel),
    cell(body.name),
    cell(body.email),
    cell(body.company),
    cell(body.message),
    cell(body.source),
    'New',
    followUp,
    '',
  ])

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: body.email,
    subject: '[Portfolio lead] ' + body.topicLabel + ': ' + body.name,
    body: [
      'Topic: ' + body.topicLabel,
      'Name: ' + body.name,
      'Email: ' + body.email,
      'Company: ' + (body.company || '-'),
      'Source: ' + (body.source || 'direct'),
      '',
      body.message,
      '',
      'Reply to this email to answer them. Follow up by ' + followUp.toDateString() + '.',
    ].join('\n'),
  })

  return json({ ok: true })
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
  }
  return sheet
}

// Values starting with = + - @ would run as formulas in Sheets (formula injection); a leading ' keeps them text.
function cell(v) {
  const s = String(v == null ? '' : v)
  return /^[=+\-@]/.test(s) ? "'" + s : s
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

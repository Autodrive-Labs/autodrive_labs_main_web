/**
 * Google Apps Script that saves waitlist signups to a Google Sheet.
 * It runs in Google, not in this app; see "Waitlist setup" in README.md.
 * After editing it there, publish with Deploy > Manage deployments > Edit >
 * New version, which keeps the same URL.
 */
const SHEET_NAME = "Waitlist";

function doPost(e) {
  try {
    const secret =
      PropertiesService.getScriptProperties().getProperty("WAITLIST_SECRET");
    const data = JSON.parse(e.postData.contents);

    if (!secret || data.secret !== secret) {
      return reply({ ok: false, error: "unauthorized" });
    }

    const email = String(data.email || "").trim().toLowerCase();
    if (!email) return reply({ ok: false, error: "missing email" });

    // One signup at a time, so simultaneous requests cannot add duplicates.
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      const rows = sheet.getLastRow() - 1;
      const listed =
        rows > 0 &&
        sheet
          .getRange(2, 2, rows, 1)
          .getValues()
          .some((row) => String(row[0]) === email);

      if (!listed) {
        // The apostrophe stores the email as text, never as a formula.
        sheet.appendRow([new Date(), "'" + email]);
        SpreadsheetApp.flush();
      }
      return reply({ ok: true });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(["Signed up", "Email"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  );
}

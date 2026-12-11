// Paste into the Google Sheet: Extensions -> Apps Script. Not run by the website.
// The order below matches the sheet's columns from left to right.
var FIELDS = ["submittedAt", "name", "type", "email", "business", "location", "links",
  "qualifications", "insurance", "sundays", "payments", "offer", "rate", "consent"];

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var row = FIELDS.map(function (field) {
    var value = String(data[field] || "");
    if (field === "submittedAt" && value) {
      return Utilities.formatDate(new Date(value), "Australia/Sydney", "yyyy-MM-dd HH:mm");
    }
    // A leading apostrophe stops applicant text being read as a formula.
    return /^[=+\-@]/.test(value) ? "'" + value : value;
  });
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

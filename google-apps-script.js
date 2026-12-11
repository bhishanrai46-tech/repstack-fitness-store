// Paste into the Google Sheet: Extensions -> Apps Script. Not run by the website.
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var columns = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    sheet.appendRow(columns.map(function (column) {
      var value = String(data[column] || "");
      // A leading apostrophe stops applicant text being read as a formula.
      return /^[=+\-@]/.test(value) ? "'" + value : value;
    }));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

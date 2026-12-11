// Copies an application into a Google Sheet through an Apps Script web app (see google-apps-script.js).
// Optional: does nothing until SHEET_WEBHOOK_URL is set. A failure is logged, never shown to the applicant,
// because the application is already saved in Blob.
async function addToSheet(row) {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, { method: "POST", body: JSON.stringify(row), signal: AbortSignal.timeout(8000) });
    const text = await res.text();
    if (text !== "ok") throw new Error(`unexpected reply (HTTP ${res.status})`);
  } catch (err) {
    console.error("apply: could not add application to the sheet:", err.message);
  }
}

module.exports = { addToSheet };

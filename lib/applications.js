// Validation for partner applications. Field order here is also the CSV column order.
const FIELDS = ["type", "name", "email", "business", "location", "links", "qualifications", "insurance", "sundays", "payments", "offer", "rate", "consent"];
const TYPES = ["Coach or personal trainer", "Registered dietitian", "Nutrition coach", "Brand", "Fitness app or tech", "Other"];
const PRO = TYPES.slice(0, 3);
const REQUIRED = ["type", "name", "email", "location", "links", "offer", "consent"];
const PRO_REQUIRED = ["qualifications", "insurance", "sundays", "payments"];
const LONG = ["qualifications", "offer"];

function validate(input) {
  const data = {};
  for (const f of FIELDS) {
    const v = input && input[f];
    data[f] = typeof v === "string" ? v.trim().slice(0, LONG.includes(f) ? 2000 : 200) : "";
  }
  if (!TYPES.includes(data.type)) return { error: "Please choose what describes you." };
  const required = PRO.includes(data.type) ? REQUIRED.concat(PRO_REQUIRED) : REQUIRED;
  if (required.some((f) => !data[f])) return { error: "Please fill in all required fields." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: "Please enter a valid email address." };
  return { data };
}

// Quote every cell, and stop spreadsheet apps treating applicant text as a formula.
const cell = (v) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

const toCsv = (rows) => {
  const cols = ["submittedAt", ...FIELDS];
  return [cols, ...rows.map((r) => cols.map((c) => r[c]))].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
};

module.exports = { validate, toCsv };

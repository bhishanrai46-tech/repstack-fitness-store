// POST /api/apply -> saves one partner application to the private Vercel Blob store.
const { randomUUID } = require("crypto");
const { put } = require("@vercel/blob");
const { validate } = require("../lib/applications");
const { addToSheet } = require("../lib/sheet");

const send = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
};

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
  if (!String(req.headers["content-type"]).startsWith("application/json")) return send(res, 415, { error: "Unsupported request." });

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body) : req.body; }
  catch { return send(res, 400, { error: "Unsupported request." }); }

  if (body && body.company_url) return send(res, 200, { ok: true }); // honeypot: drop bots quietly

  const { data, error } = validate(body);
  if (error) return send(res, 400, { error });

  const submittedAt = new Date().toISOString();
  try {
    await put(`applications/${submittedAt.replace(/[:.]/g, "-")}-${randomUUID()}.json`,
      JSON.stringify({ submittedAt, ...data }),
      { access: "private", contentType: "application/json" });
  } catch (err) {
    console.error("apply: could not save application:", err.message);
    return send(res, 500, { error: "We couldn't save your application. Please try again later." });
  }
  await addToSheet({ submittedAt, ...data });
  send(res, 200, { ok: true });
};

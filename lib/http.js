// Small helpers shared by the API routes.
const send = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
};

// Reads a JSON body. Requiring a JSON content type also blocks cross-site form posts.
function jsonBody(req) {
  if (!String(req.headers["content-type"] || "").startsWith("application/json")) return null;
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

const text = (v, max) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");

module.exports = { send, jsonBody, text };

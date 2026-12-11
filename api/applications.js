// GET /api/applications -> downloads all applications as a CSV.
// Two ways in, each off until its environment variable is set:
//   ADMIN_PASSWORD  - typed into the browser prompt.
//   SHEET_FEED_KEY  - in the private /sheet-feed/<key> link that the Google Sheet reads.
const { createHash, timingSafeEqual } = require("crypto");
const { list, get } = require("@vercel/blob");
const { toCsv } = require("../lib/applications");

const hash = (s) => createHash("sha256").update(s).digest();

function authorised(req, password) {
  const [scheme, encoded] = String(req.headers.authorization || "").split(" ");
  if (scheme !== "Basic" || !encoded) return false;
  const given = Buffer.from(encoded, "base64").toString();
  return timingSafeEqual(hash(given.slice(given.indexOf(":") + 1)), hash(password));
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  const password = process.env.ADMIN_PASSWORD;
  const feedKey = process.env.SHEET_FEED_KEY;
  const key = String((req.query && req.query.key) || "");
  const isFeed = Boolean(feedKey && feedKey.length >= 32 && key && timingSafeEqual(hash(key), hash(feedKey)));
  if (!isFeed && (!password || password.length < 12)) {
    res.statusCode = 503;
    return res.end("Set ADMIN_PASSWORD (12+ characters) in Vercel, then redeploy.");
  }
  if (!isFeed && !authorised(req, password)) {
    res.statusCode = 401;
    res.setHeader("WWW-Authenticate", 'Basic realm="RepStack applications"');
    return res.end("Password required.");
  }

  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: "applications/", cursor });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const rows = [];
  for (let i = 0; i < blobs.length; i += 20) {
    rows.push(...await Promise.all(blobs.slice(i, i + 20).map(async (b) => {
      const file = await get(b.pathname, { access: "private" });
      return JSON.parse(await new Response(file.stream).text());
    })));
  }

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="applications.csv"');
  res.end("﻿" + toCsv(rows));
};

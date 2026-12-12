// Tiny JSON "database" on the private Vercel Blob store: one small file per record.
// Records are keyed by path, so uniqueness (usernames) and "newest first" ordering come from the path itself.
const { put, list, get, del } = require("@vercel/blob");

async function read(pathname) {
  const file = await get(pathname, { access: "private" });
  if (!file || file.statusCode !== 200) return null;
  return JSON.parse(await new Response(file.stream).text());
}

// Creates or replaces a record.
const write = (pathname, data) =>
  put(pathname, JSON.stringify(data), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });

// Creates a record only if the path is free. Returns false when it already exists.
async function create(pathname, data) {
  try {
    await put(pathname, JSON.stringify(data), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: false });
    return true;
  } catch (err) {
    if (/already exists|exist/i.test(String(err && err.message))) return false;
    throw err;
  }
}

async function paths(prefix) {
  const out = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor });
    out.push(...page.blobs.map((b) => b.pathname));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out.sort();
}

const remove = (pathname) => del(pathname);

// Ids sort newest-first: the timestamp is counted down from a large number.
const newId = () => String(9999999999999 - Date.now()).padStart(13, "0") + "-" + require("crypto").randomBytes(4).toString("hex");

async function readMany(pathnames) {
  const rows = [];
  for (let i = 0; i < pathnames.length; i += 15) {
    rows.push(...await Promise.all(pathnames.slice(i, i + 15).map(read)));
  }
  return rows.filter(Boolean);
}

module.exports = { read, write, create, paths, remove, newId, readMany };

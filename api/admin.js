// /api/admin  (password in the Authorization header: "Bearer <ADMIN_PASSWORD>")
//   GET  -> everything waiting for approval.
//   POST {action: approve | reject | delete | ban, ...}
const { createHash, timingSafeEqual } = require("crypto");
const db = require("../lib/db");
const { send, jsonBody } = require("../lib/http");

const hash = (s) => createHash("sha256").update(s).digest();
const ID = /^\d{13}-[0-9a-f]{8}$/;
const USER = /^[a-z0-9_]{3,20}$/;

function authorised(req) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) return false;
  const given = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  return timingSafeEqual(hash(given), hash(password));
}

// Finds a record's path from its kind and id (the author is part of the pending path).
async function findPending(kind, id, postId) {
  const prefix = kind === "post" ? "pending/posts/" : `pending/comments/${postId}/`;
  return (await db.paths(prefix)).find((p) => p.split("/").pop().startsWith(id + "~"));
}

module.exports = async (req, res) => {
  try {
    if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) return send(res, 503, { error: "Admin is not set up." });
    if (!authorised(req)) return send(res, 401, { error: "Wrong password." });

    if (req.method === "GET") {
      const posts = await db.readMany(await db.paths("pending/posts/"));
      const comments = await db.readMany(await db.paths("pending/comments/"));
      const requests = await db.readMany(await db.paths("trainer-requests/"));
      return send(res, 200, { posts, comments, requests });
    }
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });

    const body = jsonBody(req);
    if (!body) return send(res, 400, { error: "Unsupported request." });
    const { action, kind, id, postId } = body;

    if (action === "request-done") {
      if (!ID.test(id || "")) return send(res, 400, { error: "Bad request." });
      const path = (await db.paths("trainer-requests/")).find((x) => x.split("/").pop().startsWith(id + "~"));
      if (path) await db.remove(path);
      return send(res, 200, { ok: true });
    }

    if (action === "ban") {
      if (!USER.test(body.username || "")) return send(res, 400, { error: "Bad username." });
      await db.write(`banned/${body.username}.json`, { username: body.username, at: new Date().toISOString() });
      return send(res, 200, { ok: true });
    }

    if (!["post", "comment"].includes(kind) || !ID.test(id || "") || (kind === "comment" && !ID.test(postId || ""))) {
      return send(res, 400, { error: "Bad request." });
    }
    const livePath = kind === "post" ? `posts/${id}.json` : `comments/${postId}/${id}.json`;

    if (action === "delete") {
      await db.remove(livePath);
      return send(res, 200, { ok: true });
    }

    const pendingPath = await findPending(kind, id, postId);
    if (!pendingPath) return send(res, 404, { error: "Already handled." });
    if (action === "approve") {
      const item = await db.read(pendingPath);
      await db.write(livePath, item);
    } else if (action !== "reject") {
      return send(res, 400, { error: "Bad request." });
    }
    await db.remove(pendingPath);
    send(res, 200, { ok: true });
  } catch (err) {
    console.error("admin:", err.message);
    send(res, 500, { error: "Something went wrong." });
  }
};

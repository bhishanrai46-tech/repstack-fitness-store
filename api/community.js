// /api/community
//   GET            -> newest approved posts (?topic= filters).
//   GET ?id=...    -> one approved post with its approved comments.
//   POST {action: "post" | "comment"} -> saves for approval (signed-in users only).
// Nothing is shown publicly until an admin approves it.
const auth = require("../lib/auth");
const db = require("../lib/db");
const { send, jsonBody, text } = require("../lib/http");

const TOPICS = ["Training", "Nutrition", "Weight loss", "Progress", "Gear", "Other"];
const MAX_PENDING = 5;
const PAGE = 30;
const ID = /^\d{13}-[0-9a-f]{8}$/;

const publicPost = (p) => ({ id: p.id, title: p.title, body: p.body, topic: p.topic, author: p.author, createdAt: p.createdAt });
const publicComment = (c) => ({ id: c.id, body: c.body, author: c.author, createdAt: c.createdAt });
const linkCount = (s) => (s.match(/https?:\/\/|www\./gi) || []).length;

async function list(req, res) {
  const id = String((req.query && req.query.id) || "");
  if (id) {
    if (!ID.test(id)) return send(res, 404, { error: "Post not found." });
    const post = await db.read(`posts/${id}.json`);
    if (!post) return send(res, 404, { error: "Post not found." });
    const comments = (await db.readMany(await db.paths(`comments/${id}/`))).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return send(res, 200, { post: publicPost(post), comments: comments.map(publicComment) });
  }
  const topic = String((req.query && req.query.topic) || "");
  let posts = (await db.readMany((await db.paths("posts/")).slice(0, 200)));
  if (TOPICS.includes(topic)) posts = posts.filter((p) => p.topic === topic);
  send(res, 200, { posts: posts.slice(0, PAGE).map(publicPost), topics: TOPICS });
}

async function submit(req, res) {
  const user = await auth.currentUser(req);
  if (!user) return send(res, 401, { error: "Please sign in first." });
  const body = jsonBody(req);
  if (!body) return send(res, 400, { error: "Unsupported request." });

  const pending = (await db.paths("pending/")).filter((p) => p.endsWith(`~${user}.json`));
  if (pending.length >= MAX_PENDING) return send(res, 429, { error: "You have several posts waiting for approval. Please wait until they are reviewed." });

  const id = db.newId();
  const createdAt = new Date().toISOString();

  if (body.action === "post") {
    const title = text(body.title, 120), content = text(body.body, 5000), topic = TOPICS.includes(body.topic) ? body.topic : "Other";
    if (title.length < 5 || content.length < 10) return send(res, 400, { error: "Add a title (5+ characters) and some detail (10+ characters)." });
    if (linkCount(title + " " + content) > 2) return send(res, 400, { error: "Please include no more than 2 links." });
    await db.write(`pending/posts/${id}~${user}.json`, { id, kind: "post", title, body: content, topic, author: user, createdAt });
    return send(res, 200, { ok: true, message: "Thanks! Your post will appear once it has been approved." });
  }

  if (body.action === "comment") {
    const postId = String(body.postId || ""), content = text(body.body, 2000);
    if (!ID.test(postId) || !(await db.read(`posts/${postId}.json`))) return send(res, 404, { error: "Post not found." });
    if (content.length < 2) return send(res, 400, { error: "Write a reply first." });
    if (linkCount(content) > 2) return send(res, 400, { error: "Please include no more than 2 links." });
    await db.write(`pending/comments/${postId}/${id}~${user}.json`, { id, kind: "comment", postId, body: content, author: user, createdAt });
    return send(res, 200, { ok: true, message: "Thanks! Your reply will appear once it has been approved." });
  }

  send(res, 400, { error: "Unsupported request." });
}

module.exports = async (req, res) => {
  try {
    if (req.method === "GET") return await list(req, res);
    if (req.method === "POST") return await submit(req, res);
    send(res, 405, { error: "Method not allowed." });
  } catch (err) {
    console.error("community:", err.message);
    send(res, 500, { error: "Something went wrong. Please try again." });
  }
};

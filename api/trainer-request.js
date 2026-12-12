// /api/trainer-request  POST: a signed-in member asks to be matched with a trainer.
// Saved privately for the admin; nothing is shown publicly.
const auth = require("../lib/auth");
const db = require("../lib/db");
const { send, jsonBody, text } = require("../lib/http");

const GOALS = ["Fat loss", "Muscle gain", "Strength", "Contest prep", "Nutrition / diet", "General fitness"];
const MODES = ["Online", "In person", "Either"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
    const user = await auth.currentUser(req);
    if (!user) return send(res, 401, { error: "Please sign in first." });
    const b = jsonBody(req);
    if (!b) return send(res, 400, { error: "Unsupported request." });

    const email = text(b.email, 120), notes = text(b.notes, 1500), where = text(b.location, 80);
    if (!EMAIL.test(email)) return send(res, 400, { error: "Enter an email so your trainer match can reach you." });
    if (!GOALS.includes(b.goal)) return send(res, 400, { error: "Pick a main goal." });
    if (notes.length < 10) return send(res, 400, { error: "Tell us a little about what you want help with." });
    if ((notes.match(/https?:\/\/|www\./gi) || []).length > 1) return send(res, 400, { error: "Please leave links out." });

    const mine = (await db.paths("trainer-requests/")).filter((p) => p.endsWith(`~${user}.json`));
    if (mine.length >= 3) return send(res, 429, { error: "You already have requests waiting. We'll be in touch." });

    const id = db.newId();
    await db.write(`trainer-requests/${id}~${user}.json`, {
      id, user, email, goal: b.goal, mode: MODES.includes(b.mode) ? b.mode : "Either",
      location: where, budget: text(b.budget, 40), notes, createdAt: new Date().toISOString(),
    });
    send(res, 200, { ok: true, message: "Thanks! We'll review your request and email you a trainer match." });
  } catch (err) {
    console.error("trainer-request:", err.message);
    send(res, 500, { error: "Something went wrong. Please try again." });
  }
};

// /api/auth  GET -> who am I.  POST {action: register | login | logout}.
const auth = require("../lib/auth");
const db = require("../lib/db");
const { send, jsonBody, text } = require("../lib/http");

module.exports = async (req, res) => {
  try {
    if (req.method === "GET") return send(res, 200, { user: await auth.currentUser(req) });
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });

    const body = jsonBody(req);
    if (!body) return send(res, 400, { error: "Unsupported request." });
    if (body.website) return send(res, 200, { ok: true }); // honeypot field: bots fill it in

    if (body.action === "logout") {
      res.setHeader("Set-Cookie", auth.clearCookie());
      return send(res, 200, { ok: true });
    }

    const username = text(body.username, 40).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";

    if (body.action === "register") {
      if (!auth.validUsername(username)) return send(res, 400, { error: "Usernames are 3 to 20 letters, numbers or underscores." });
      if (!auth.validPassword(password)) return send(res, 400, { error: "Passwords need at least 8 characters." });
      if (body.adult !== true) return send(res, 400, { error: "You must confirm you are 18 or over." });
      const made = await db.create(`users/${username}.json`, { username, password: auth.hashPassword(password), createdAt: new Date().toISOString() });
      if (!made) return send(res, 409, { error: "That username is taken." });
      res.setHeader("Set-Cookie", auth.sessionCookie(username));
      return send(res, 200, { user: username });
    }

    if (body.action === "login") {
      const user = auth.validUsername(username) ? await db.read(`users/${username}.json`) : null;
      // Same message either way, so usernames can't be guessed.
      if (!user || !auth.checkPassword(password, user.password) || await db.read(`banned/${username}.json`)) {
        return send(res, 401, { error: "Wrong username or password." });
      }
      res.setHeader("Set-Cookie", auth.sessionCookie(username));
      return send(res, 200, { user: username });
    }

    send(res, 400, { error: "Unsupported request." });
  } catch (err) {
    console.error("auth:", err.message);
    send(res, 500, { error: "Something went wrong. Please try again." });
  }
};

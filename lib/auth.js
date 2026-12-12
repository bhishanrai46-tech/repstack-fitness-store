// Accounts: usernames and scrypt-hashed passwords, with signed cookie sessions.
const crypto = require("crypto");
const db = require("./db");

const COOKIE = "bwl_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const RESERVED = ["admin", "administrator", "official", "moderator", "mod", "staff", "support", "system", "root"];

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET is not set");
  return s;
};

const sign = (value) => crypto.createHmac("sha256", secret()).update(value).digest("base64url");

function validUsername(name) {
  return /^[a-z0-9_]{3,20}$/.test(name) && !RESERVED.includes(name);
}

function validPassword(password) {
  return typeof password === "string" && password.length >= 8 && password.length <= 100;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  return salt.toString("hex") + ":" + crypto.scryptSync(password, salt, 64).toString("hex");
}

function checkPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const given = crypto.scryptSync(password, Buffer.from(salt, "hex"), 64);
  const wanted = Buffer.from(hash, "hex");
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}

function sessionCookie(username) {
  const payload = Buffer.from(JSON.stringify({ u: username, e: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  return `${COOKIE}=${payload}.${sign(payload)}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`;
}

const clearCookie = () => `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

// Returns the signed-in username, or null. Banned accounts are treated as signed out.
async function currentUser(req) {
  const raw = String(req.headers.cookie || "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  if (!raw) return null;
  const [payload, mac] = raw.slice(COOKIE.length + 1).split(".");
  if (!payload || !mac) return null;
  const good = Buffer.from(sign(payload)), given = Buffer.from(mac);
  if (good.length !== given.length || !crypto.timingSafeEqual(good, given)) return null;
  let data;
  try { data = JSON.parse(Buffer.from(payload, "base64url").toString()); } catch { return null; }
  if (!data || typeof data.u !== "string" || data.e < Date.now()) return null;
  if (await db.read(`banned/${data.u}.json`)) return null;
  return data.u;
}

module.exports = { validUsername, validPassword, hashPassword, checkPassword, sessionCookie, clearCookie, currentUser };

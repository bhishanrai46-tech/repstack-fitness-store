// Shows "Sign in" or the username in the nav, and exposes a tiny API helper.
window.BWL = {
  async api(url, opts) {
    const o = Object.assign({ credentials: "same-origin" }, opts || {});
    if (o.body && typeof o.body !== "string") { o.body = JSON.stringify(o.body); o.headers = Object.assign({ "Content-Type": "application/json" }, o.headers); }
    const r = await fetch(url, o);
    let data = {};
    try { data = await r.json(); } catch (e) {}
    if (!r.ok) { const err = new Error(data.error || "Something went wrong. Please try again."); err.status = r.status; throw err; }
    return data;
  },
  user: null,
  ready: null,
};
BWL.ready = BWL.api("/api/auth").then((d) => { BWL.user = d.user || null; }).catch(() => {}).then(() => {
  const slot = document.getElementById("nav-account");
  if (!slot) return;
  slot.textContent = "";
  if (BWL.user) {
    const s = document.createElement("span"); s.className = "who"; s.textContent = "@" + BWL.user;
    const b = document.createElement("button"); b.className = "btn btn-small btn-ghost"; b.type = "button"; b.textContent = "Sign out";
    b.onclick = async () => { try { await BWL.api("/api/auth", { method: "POST", body: { action: "logout" } }); } catch (e) {} location.reload(); };
    slot.append(s, b);
  } else {
    const a = document.createElement("a"); a.className = "btn btn-small"; a.href = "/login?next=" + encodeURIComponent(location.pathname + location.search); a.textContent = "Sign in";
    slot.append(a);
  }
});

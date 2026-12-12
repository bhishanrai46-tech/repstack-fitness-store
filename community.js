// Renders community posts. All user text is inserted with textContent (never innerHTML).
(() => {
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const ago = (iso) => {
    const s = Math.max(1, (Date.now() - new Date(iso)) / 1000);
    for (const [n, u] of [[86400 * 30, "mo"], [86400, "d"], [3600, "h"], [60, "m"]]) if (s >= n) return Math.floor(s / n) + u + " ago";
    return "just now";
  };
  const snippet = (t) => (t.length > 180 ? t.slice(0, 180).trimEnd() + "…" : t);

  function postCard(p) {
    const a = el("a", "post"); a.href = "/community/post?id=" + encodeURIComponent(p.id);
    const meta = el("p", "post-meta"); meta.append(el("span", "tag", p.topic), document.createTextNode(" @" + p.author + " · " + ago(p.createdAt)));
    a.append(meta, el("h3", null, p.title), el("p", "post-snippet", snippet(p.body)));
    return a;
  }
  const notice = (box, msg) => { box.textContent = ""; box.append(el("p", "empty", msg)); };

  async function loadFeed(box, topic, limit) {
    try {
      const d = await BWL.api("/api/community" + (topic ? "?topic=" + encodeURIComponent(topic) : ""));
      box.textContent = "";
      const posts = d.posts.slice(0, limit || 30);
      if (!posts.length) return notice(box, "No posts yet. Be the first to ask a question!");
      posts.forEach((p) => box.append(postCard(p)));
      return d.topics;
    } catch (e) { notice(box, "Couldn't load posts right now."); }
  }

  // Home page teaser
  const latest = document.getElementById("latest");
  if (latest) loadFeed(latest, "", Number(latest.dataset.limit) || 4);

  // Community page
  const feed = document.getElementById("feed");
  if (feed) {
    const topics = document.getElementById("topics");
    const composer = document.getElementById("composer");
    const form = document.getElementById("post-form");
    const status = document.getElementById("post-status");
    let current = "";
    ["All", "Training", "Nutrition", "Weight loss", "Progress", "Gear", "Other"].forEach((t) => {
      const b = el("button", "chip", t); b.type = "button"; b.setAttribute("aria-pressed", String(t === "All"));
      b.onclick = () => { current = t === "All" ? "" : t; topics.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); loadFeed(feed, current); };
      topics.append(b);
    });
    loadFeed(feed, "");
    document.getElementById("new-post").onclick = async () => {
      await BWL.ready;
      if (!BWL.user) { location.href = "/login?next=/community"; return; }
      composer.hidden = false; form.title.focus();
    };
    document.getElementById("cancel-post").onclick = () => { composer.hidden = true; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); status.textContent = ""; status.className = "apply-status";
      try {
        const d = await BWL.api("/api/community", { method: "POST", body: { action: "post", topic: form.topic.value, title: form.title.value, body: form.body.value } });
        status.textContent = d.message; status.className = "apply-status ok"; form.title.value = ""; form.body.value = "";
      } catch (err) {
        if (err.status === 401) { location.href = "/login?next=/community"; return; }
        status.textContent = err.message; status.className = "apply-status error";
      }
    });
  }

  // Single post page
  const view = document.getElementById("post-view");
  if (view) {
    const id = new URLSearchParams(location.search).get("id") || "";
    BWL.api("/api/community?id=" + encodeURIComponent(id)).then(async (d) => {
      view.textContent = "";
      document.title = d.post.title + " | Bodybuilding and Weight Loss Official";
      const meta = el("p", "post-meta"); meta.append(el("span", "tag", d.post.topic), document.createTextNode(" @" + d.post.author + " · " + ago(d.post.createdAt)));
      view.append(meta, el("h1", null, d.post.title));
      const body = el("div", "post-body"); d.post.body.split(/\n{2,}/).forEach((para) => body.append(el("p", null, para))); view.append(body);
      view.append(el("h2", "h2", d.comments.length ? d.comments.length + (d.comments.length === 1 ? " reply" : " replies") : "No replies yet"));
      d.comments.forEach((c) => { const box = el("div", "comment"); box.append(el("p", "post-meta", "@" + c.author + " · " + ago(c.createdAt)), el("p", null, c.body)); view.append(box); });
      await BWL.ready;
      if (!BWL.user) { const p = el("p", "hint"); const a = el("a", null, "Sign in to reply"); a.href = "/login?next=" + encodeURIComponent(location.pathname + location.search); p.append(a); view.append(p); return; }
      const f = el("form", "composer"); f.noValidate = true;
      const ta = el("textarea"); ta.rows = 4; ta.maxLength = 2000; ta.setAttribute("aria-label", "Your reply");
      const row = el("div", "row"); const btn = el("button", "btn", "Submit reply for approval"); btn.type = "submit"; row.append(btn);
      const st = el("p", "apply-status"); st.setAttribute("role", "status");
      f.append(ta, row, st); view.append(f);
      f.addEventListener("submit", async (e) => {
        e.preventDefault(); st.className = "apply-status"; st.textContent = "";
        try { const r = await BWL.api("/api/community", { method: "POST", body: { action: "comment", postId: id, body: ta.value } }); st.textContent = r.message; st.className = "apply-status ok"; ta.value = ""; }
        catch (err) { st.textContent = err.message; st.className = "apply-status error"; }
      });
    }).catch((e) => { view.textContent = ""; view.append(el("p", "empty", e.message || "Post not found.")); });
  }
})();

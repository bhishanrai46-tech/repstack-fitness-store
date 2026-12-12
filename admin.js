(() => {
  const form = document.getElementById("admin-login");
  if (!form) return;
  const status = document.getElementById("admin-status");
  const list = document.getElementById("admin-list");
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  let pw = "";
  try { pw = sessionStorage.getItem("bwl_admin") || ""; } catch (e) {}

  const call = (opts) => BWL.api("/api/admin", Object.assign({}, opts, { headers: { Authorization: "Bearer " + pw } }));
  const act = async (body) => { try { await call({ method: "POST", body }); load(); } catch (e) { status.textContent = e.message; status.className = "apply-status error"; } };

  function item(kind, x) {
    const box = el("div", "comment");
    box.append(el("p", "post-meta", kind + " · @" + x.author + " · " + new Date(x.createdAt).toLocaleString()));
    if (x.title) box.append(el("h3", null, x.title));
    box.append(el("p", null, x.body));
    const row = el("div", "row");
    const mk = (label, cls, fn) => { const b = el("button", "btn btn-small " + cls, label); b.type = "button"; b.onclick = fn; row.append(b); };
    const ref = { kind, id: x.id, postId: x.postId };
    mk("Approve", "", () => act(Object.assign({ action: "approve" }, ref)));
    mk("Reject", "btn-ghost", () => act(Object.assign({ action: "reject" }, ref)));
    mk("Ban user", "btn-ghost", () => { if (confirm("Ban @" + x.author + "?")) act({ action: "ban", username: x.author }); });
    box.append(row);
    return box;
  }

  function request(x) {
    const box = el("div", "comment");
    box.append(el("p", "post-meta", "trainer request · @" + x.user + " · " + new Date(x.createdAt).toLocaleString()));
    box.append(el("h3", null, x.goal + " · " + x.mode + (x.location ? " · " + x.location : "")));
    box.append(el("p", null, x.notes));
    box.append(el("p", "post-meta", "Email: " + x.email + (x.budget ? " · Budget: " + x.budget : "")));
    const row = el("div", "row"); const b = el("button", "btn btn-small btn-ghost", "Mark as handled"); b.type = "button";
    b.onclick = () => act({ action: "request-done", id: x.id }); row.append(b); box.append(row);
    return box;
  }

  async function load() {
    try {
      const d = await call({});
      try { sessionStorage.setItem("bwl_admin", pw); } catch (e) {}
      form.hidden = true; list.hidden = false; list.textContent = ""; status.textContent = "";
      const reqs = d.requests || [];
      const n = d.posts.length + d.comments.length + reqs.length;
      list.append(el("p", "lede", n ? n + " waiting for review" : "Nothing waiting. All caught up."));
      d.posts.forEach((p) => list.append(item("post", p)));
      d.comments.forEach((c) => list.append(item("comment", c)));
      reqs.forEach((r) => list.append(request(r)));
    } catch (e) { status.textContent = e.message; status.className = "apply-status error"; form.hidden = false; list.hidden = true; try { sessionStorage.removeItem("bwl_admin"); } catch (x) {} }
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); pw = form.password.value; load(); });
  if (pw) load();
})();

(() => {
  const form = document.getElementById("auth-form");
  if (!form) return;
  const status = document.getElementById("auth-status");
  const title = document.getElementById("auth-title");
  const submit = document.getElementById("auth-submit");
  const toggle = document.getElementById("auth-toggle");
  const adult = document.getElementById("adult-row");
  let mode = "login";
  const next = (() => { const n = new URLSearchParams(location.search).get("next") || "/community"; return /^\/[a-z0-9\-\/_?=&%.]*$/i.test(n) && !n.startsWith("//") ? n : "/community"; })();

  function setMode(m) {
    mode = m;
    const reg = m === "register";
    title.textContent = reg ? "Create account" : "Sign in";
    submit.textContent = reg ? "Create account" : "Sign in";
    toggle.textContent = reg ? "Already have an account? Sign in" : "New here? Create an account";
    adult.hidden = !reg;
    form.password.autocomplete = reg ? "new-password" : "current-password";
    status.textContent = "";
  }
  toggle.addEventListener("click", (e) => { e.preventDefault(); setMode(mode === "login" ? "register" : "login"); });
  if (location.hash === "#register") setMode("register");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    submit.disabled = true;
    try {
      await BWL.api("/api/auth", { method: "POST", body: {
        action: mode, username: form.username.value.trim().toLowerCase(), password: form.password.value,
        adult: form.adult.checked, website: form.website.value,
      } });
      location.href = next;
    } catch (err) {
      status.textContent = err.message; status.className = "apply-status error";
      submit.disabled = false;
    }
  });
})();

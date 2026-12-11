// Filters and search for the pre-rendered product grid (home page only).
(() => {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const chips = document.getElementById("chips");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const cards = [...grid.querySelectorAll(".card")];
  let active = "all";

  function apply() {
    const q = (search && search.value.trim().toLowerCase()) || "";
    let shown = 0;
    cards.forEach((c) => {
      const ok = (active === "all" || c.dataset.cat === active) && (!q || c.dataset.text.includes(q));
      c.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = shown > 0;
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.id;
    chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    apply();
  });

  if (search) {
    search.addEventListener("input", () => {
      if (search.value && active !== "all") {
        active = "all";
        chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.id === "all")));
      }
      if (search.value.length === 1) document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      apply();
    });
  }
})();

// Partner application form (/apply).
(() => {
  const form = document.getElementById("apply-form");
  if (!form) return;
  const pro = document.getElementById("pro-fields");
  const status = document.getElementById("apply-status");
  const button = form.querySelector("button[type=submit]");
  const PRO = ["Coach or personal trainer", "Registered dietitian", "Nutrition coach"];

  // A disabled fieldset is skipped by validation and left out of the submission.
  const toggle = () => {
    const show = PRO.includes(form.elements.type.value);
    pro.hidden = pro.disabled = !show;
  };
  form.elements.type.addEventListener("change", toggle);
  toggle();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.className = "wide apply-status";
    status.textContent = "Sending…";
    try {
      const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error);
      form.reset();
      toggle();
      status.classList.add("ok");
      status.textContent = "Thanks, we've got your application. We'll contact shortlisted applicants by email.";
    } catch (err) {
      status.classList.add("bad");
      status.textContent = err.message || "Something went wrong. Please try again.";
    }
    button.disabled = false;
  });
})();

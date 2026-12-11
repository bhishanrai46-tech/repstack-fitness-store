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

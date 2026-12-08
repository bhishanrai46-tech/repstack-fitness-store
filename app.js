(() => {
  const ILLUS = window.ILLUS || {};
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const FEATURED = ["rowing-machine", "massage-gun", "exercise-bike"]; // big-ticket, best-in-test
  const HERO = ["adjustable-dumbbells", "kettlebell", "massage-gun"];
  const CAT_ICON = { strength: "dumbbell", cardio: "bike", recovery: "gun", yoga: "mat", nutrition: "tub", gear: "bag" };

  const $ = (id) => document.getElementById(id);
  const grid = $("grid"), chips = $("chips"), search = $("search"), empty = $("empty");
  $("year").textContent = new Date().getFullYear();

  let products = [], categories = [], active = "all";
  const catLabel = (id) => (categories.find((c) => c.id === id) || {}).label || id;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const art = (p) => p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />`
    : `<svg viewBox="0 0 200 150" role="img" aria-label="${esc(p.name)} illustration">${ILLUS[p.icon] || ILLUS.dumbbell}</svg>`;
  const link = (p, label = "Check price on Amazon") =>
    `<a class="btn" href="/go/${encodeURIComponent(p.slug)}" target="_blank" rel="sponsored nofollow noopener">${label} ${ARROW}</a>`;
  const badge = (p) => (p.badge ? `<span class="badge" data-kind="${esc(p.badge)}">${esc(p.badge)}</span>` : "");

  const card = (p) => `
    <article class="card">
      <div class="art">${badge(p)}${art(p)}</div>
      <div class="body">
        <span class="cat-label">${esc(catLabel(p.category))}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.blurb)}</p>
        ${link(p)}
      </div>
    </article>`;

  const feat = (p, i) => `
    <article class="feat">
      <span class="feat-rank">No. ${i + 1}</span>
      <div class="art">${badge(p)}${art(p)}</div>
      <div class="body">
        <span class="cat-label">${esc(catLabel(p.category))}</span>
        <h3>${esc(p.name)}</h3>
        <p class="why"><b>Why we picked it</b>${esc(p.blurb)}</p>
        ${link(p)}
      </div>
    </article>`;

  const rank = (p) => ({ "Award winner": 0, "Top pick": 1, "Expert pick": 2, "Staff pick": 3 }[p.badge] ?? 4);

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = products.filter((p) =>
      (active === "all" || p.category === active) &&
      (!q || (p.name + " " + p.blurb + " " + catLabel(p.category)).toLowerCase().includes(q)));
    if (active === "all" && !q) list.sort((a, b) => rank(a) - rank(b));
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
  }

  function renderChips() {
    chips.innerHTML = categories.map((c) =>
      `<button class="chip" role="tab" data-id="${c.id}" aria-selected="${c.id === active}">${esc(c.label)}</button>`).join("");
  }

  function setCategory(id) {
    active = id;
    renderChips();
    render();
  }

  chips.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) setCategory(b.dataset.id); });
  $("cats").addEventListener("click", (e) => {
    const b = e.target.closest(".cat"); if (!b) return;
    setCategory(b.dataset.id);
    $("shop").scrollIntoView({ behavior: "smooth" });
  });
  search.addEventListener("input", () => {
    if (search.value && active !== "all") setCategory("all"); else render();
    if (search.value.length === 1) $("shop").scrollIntoView({ behavior: "smooth" });
  });

  fetch("/api/products")
    .then((r) => r.json())
    .then((data) => {
      products = data.products;
      categories = data.categories;
      $("count").textContent = products.length;
      const bySlug = (s) => products.find((p) => p.slug === s);

      $("hero-art").innerHTML = HERO.map(bySlug).filter(Boolean)
        .map((p) => `<div class="hero-tile">${art(p)}</div>`).join("");
      $("featured").innerHTML = FEATURED.map(bySlug).filter(Boolean).map(feat).join("");
      $("cats").innerHTML = categories.filter((c) => c.id !== "all").map((c) => {
        const n = products.filter((p) => p.category === c.id).length;
        return `<button class="cat" data-id="${c.id}"><svg viewBox="0 0 200 150" aria-hidden="true">${ILLUS[CAT_ICON[c.id]] || ""}</svg><b>${esc(c.label)}</b><span>${n} picks</span></button>`;
      }).join("");
      renderChips();
      render();
    })
    .catch(() => {
      empty.hidden = false;
      empty.textContent = "Couldn't load products right now — please refresh.";
    });
})();

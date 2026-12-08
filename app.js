(() => {
  // Simple line icons (24x24 viewBox) for each product type
  const ICONS = {
    dumbbell: '<path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/>',
    kettlebell: '<path d="M8.5 9a3.5 3.5 0 1 1 7 0"/><path d="M6.5 10h11l1.5 5a5.5 5.5 0 0 1-5.5 6h-3A5.5 5.5 0 0 1 5 15z"/>',
    band: '<path d="M4 7c3 0 3 10 8 10s5-10 8-10"/><rect x="2" y="5" width="3" height="4" rx="1"/><rect x="19" y="5" width="3" height="4" rx="1"/>',
    bar: '<path d="M2 6h20M6 6v4M18 6v4"/><circle cx="12" cy="11" r="2"/><path d="M12 13v5M9 21l3-3 3 3M8 7l4 4 4-4"/>',
    bench: '<path d="M3 13h13l5-5M6 13v6M14 13v6M4 19h4M12 19h4"/>',
    belt: '<rect x="2" y="8" width="20" height="8" rx="2"/><rect x="9" y="9.5" width="6" height="5" rx="1"/>',
    rope: '<path d="M5 4v5M19 4v5M5 9c0 12 14 12 14 0"/>',
    bike: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h6l2 8M10 9 8 5H6M15 6h3"/>',
    tread: '<path d="M3 18h16l2-3M3 18l1 2M17 18l1 2"/><path d="M17 15V5l3-1"/>',
    row: '<path d="M2 18h20M5 18l2-4h10l2 4"/><circle cx="16" cy="9" r="2"/><path d="M8 14l3-5h3"/>',
    watch: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6V3h6v3M9 18v3h6v-3M10 12h1.5l1-2 1 4 1-2H14"/>',
    gun: '<path d="M4 8h11a3 3 0 0 1 0 6H9l-1 7H5l1-7H4z"/><path d="M18 11h3"/>',
    roller: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M8 8v8M13 8v8"/>',
    boot: '<path d="M8 3h6v11l5 3v4H6V3z"/><path d="M8 8h6M8 12h6"/>',
    ball: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c-3 3-3 13 0 16"/>',
    mat: '<rect x="3" y="5" width="13" height="14" rx="1"/><path d="M16 5a3 3 0 0 1 0 6"/><path d="M16 11v8"/>',
    block: '<path d="M4 8 12 4l8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    wheel: '<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><path d="M2 12h5M17 12h5"/>',
    tub: '<path d="M6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><rect x="5" y="4" width="14" height="3" rx="1"/><path d="M9 12h6M9 15h4"/>',
    bottle: '<path d="M8 6h8l-1 15H9z"/><path d="M9 3h6v3H9zM8.5 11h7"/>',
    drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>',
    bag: '<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2M3 13h18"/>',
    glove: '<path d="M7 21v-5L5 12V7a1 1 0 0 1 2 0v3V5a1 1 0 0 1 2 0v5V4a1 1 0 0 1 2 0v6V5a1 1 0 0 1 2 0v7l2-2a1.5 1.5 0 0 1 2 2l-4 5v4z"/>',
    pushup: '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M7 9V7h2v2M15 9V7h2v2M7 15v2M17 15v2"/>',
    vplate: '<rect x="3" y="14" width="18" height="5" rx="2"/><path d="M12 14V5M8 5h8M6 11c1-1 2 1 3 0M15 11c1-1 2 1 3 0"/>',
    scale: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M6 9a6 4 0 0 1 12 0M12 13l2-2"/><circle cx="12" cy="14" r="2.5"/>',
    buds: '<path d="M7 5a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H6v6"/><path d="M17 5a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1v6"/>',
  };
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  const grid = document.getElementById("grid");
  const chips = document.getElementById("chips");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  document.getElementById("year").textContent = new Date().getFullYear();

  let products = [];
  let categories = [];
  let active = "all";
  const catLabel = (id) => (categories.find((c) => c.id === id) || {}).label || id;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function card(p) {
    const icon = ICONS[p.icon] || ICONS.dumbbell;
    return `
      <article class="card">
        <div class="card-art">
          ${p.badge ? `<span class="badge" data-kind="${esc(p.badge)}">${esc(p.badge)}</span>` : ""}
          ${p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />`
            : `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`}
        </div>
        <div class="card-body">
          <span class="card-cat">${esc(catLabel(p.category))}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.blurb)}</p>
          <a class="btn" href="/go/${encodeURIComponent(p.slug)}" target="_blank" rel="sponsored nofollow noopener">View on Amazon ${ARROW}</a>
        </div>
      </article>`;
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const rank = (p) => ({ "Award winner": 0, "Top pick": 1, "Expert pick": 2, "Staff pick": 3 }[p.badge] ?? 4);
    const list = products.filter((p) =>
      (active === "all" || p.category === active) &&
      (!q || (p.name + " " + p.blurb + " " + catLabel(p.category)).toLowerCase().includes(q))
    );
    if (active === "all" && !q) list.sort((a, b) => rank(a) - rank(b));
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
  }

  function renderChips() {
    chips.innerHTML = categories.map((c) =>
      `<button class="chip" role="tab" data-id="${c.id}" aria-selected="${c.id === active}">${esc(c.label)}</button>`
    ).join("");
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.id;
    renderChips();
    render();
  });
  search.addEventListener("input", render);

  fetch("/api/products")
    .then((r) => r.json())
    .then((data) => {
      products = data.products;
      categories = data.categories;
      const st = document.getElementById("count"); if (st) st.textContent = products.length;
      renderChips();
      render();
    })
    .catch(() => {
      grid.innerHTML = "";
      empty.hidden = false;
      empty.textContent = "Couldn't load products right now — please refresh.";
    });
})();

// Static site generator: renders every page to plain HTML in /public so
// search engines can read all content. Run: node build.js
const fs = require("fs");
const path = require("path");

global.window = {};
require("./illustrations.js");
const ILLUS = global.window.ILLUS;
const { products, categories } = require("./lib/products");
const { details, guides } = require("./lib/content");

const SITE = (process.env.SITE_URL || "https://repstack-fitness.vercel.app").replace(/\/$/, "");
const YEAR = new Date().getFullYear();
const FB = "https://www.facebook.com/groups/746408355930335";
const FBICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>';
const MONTH = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
const OUT = path.join(__dirname, "public");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cats = categories.filter((c) => c.id !== "all");
const catLabel = (id) => (categories.find((c) => c.id === id) || {}).label || id;
const inCat = (id) => products.filter((p) => p.category === id);
const rank = (p) => ({ "Award winner": 0, "Top pick": 1, "Expert pick": 2, "Staff pick": 3 }[p.badge] ?? 4);
const sorted = (list) => [...list].sort((a, b) => rank(a) - rank(b));
const bySlug = (s) => products.find((p) => p.slug === s);
const CAT_ICON = { strength: "dumbbell", cardio: "bike", recovery: "gun", yoga: "mat", nutrition: "tub", gear: "bag" };

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
const MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>';

// Drop a photo at images/<slug>.jpg (or .webp/.png) and it replaces the illustration automatically.
const localImg = (slug) => ["jpg", "jpeg", "webp", "png"].map((e) => `${slug}.${e}`).find((f) => fs.existsSync(path.join(__dirname, "images", f)));
const art = (p, label = true) => (p.image || localImg(p.slug))
  ? `<img src="${esc(p.image || "/images/" + localImg(p.slug))}" alt="${esc(p.name)}" loading="lazy" width="400" height="300" />`
  : `<svg viewBox="0 0 200 150" ${label ? `role="img" aria-label="${esc(p.name)}"` : 'aria-hidden="true"'}>${ILLUS[p.icon] || ILLUS.dumbbell}</svg>`;
const badge = (p) => (p.badge ? `<span class="badge" data-kind="${esc(p.badge)}">${esc(p.badge)}</span>` : "");
const buy = (p, label = "Check price on Amazon", cls = "btn") =>
  `<a class="${cls}" href="/go/${p.slug}" target="_blank" rel="sponsored nofollow noopener">${label} ${ARROW}</a>`;

const GRADIENTS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f7f9"/><stop offset=".45" stop-color="#a7b0ba"/><stop offset=".6" stop-color="#e6eaee"/><stop offset="1" stop-color="#7d8792"/></linearGradient>
<linearGradient id="gBlack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#555b64"/><stop offset="1" stop-color="#17191d"/></linearGradient>
<linearGradient id="gIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#666c75"/><stop offset="1" stop-color="#22252a"/></linearGradient>
<linearGradient id="gAccent" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8352"/><stop offset="1" stop-color="#e2401a"/></linearGradient>
<linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6aa3ff"/><stop offset="1" stop-color="#1c56c8"/></linearGradient>
<linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fd0c4"/><stop offset="1" stop-color="#2a8a80"/></linearGradient>
<linearGradient id="gPurple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9f86ff"/><stop offset="1" stop-color="#6143d6"/></linearGradient>
<radialGradient id="gShadow"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs></svg>`;

const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8"/><path d="M7 12v8M11 9v14M21 9v14M25 12v8M11 16h10"/></svg>';

function layout({ title, description, pathName, body, jsonld = [], search = false }) {
  const url = SITE + pathName;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="RepStack" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta name="twitter:card" content="summary" />
<meta name="theme-color" content="#fbfaf7" />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23d9411e'/><path d='M7 12v8M11 9v14M21 9v14M25 12v8M11 16h10' stroke='white' stroke-width='3' stroke-linecap='round'/></svg>" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/styles.css" />
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body>
${GRADIENTS}
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <a class="logo" href="/" aria-label="RepStack home">${LOGO}<span>RepStack</span></a>
  <nav class="nav-links" aria-label="Buying guides">
    ${cats.map((c) => `<a href="/best/${c.id}"${pathName === "/best/" + c.id ? ' aria-current="page"' : ""}>${esc(c.label)}</a>`).join("")}
    <a href="/about"${pathName === "/about" ? ' aria-current="page"' : ""}>About</a>
    <a href="/apply"${pathName === "/apply" ? ' aria-current="page"' : ""}>Partner with us</a>
    <a class="fb-link" href="${FB}" target="_blank" rel="noopener">${FBICON}Community</a>
  </nav>
  ${search ? `<label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="search" type="search" placeholder="Search gear…" aria-label="Search gear" autocomplete="off" /></label>` : `<a class="btn btn-small nav-cta" href="/#shop">Shop all gear</a>`}
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="foot-grid">
    <div>
      <a class="logo" href="/">${LOGO}<span>RepStack</span></a>
      <p class="foot-tag">Best-rated fitness gear, already researched.</p>
    </div>
    <div><h4>Buying guides</h4>${cats.map((c) => `<a href="/best/${c.id}">${esc(guides[c.id].h1.replace(/^Best /, "").replace(/^./, (m) => m.toUpperCase()))}</a>`).join("")}</div>
    <div><h4>RepStack</h4><a href="/about">About &amp; how we pick</a><a href="/#shop">All gear</a><a href="/#kits">Starter kits</a><a href="/apply">Partner with us</a><a href="${FB}" target="_blank" rel="noopener">Facebook group</a></div>
  </div>
  <p class="fine">As an Amazon Associate I earn from qualifying purchases. · © ${YEAR} RepStack</p>
</footer>
<script src="/app.js" defer></script>
</body>
</html>`;
}

/* ---------- components ---------- */
const card = (p) => `
<article class="card" data-cat="${p.category}" data-text="${esc((p.name + " " + p.blurb + " " + catLabel(p.category)).toLowerCase())}">
  <div class="art">${badge(p)}${art(p)}</div>
  <div class="body">
    <a class="cat-label" href="/best/${p.category}">${esc(catLabel(p.category))}</a>
    <h3>${esc(p.name)}</h3>
    ${details[p.slug] ? `<p class="best-for">Best for ${esc(details[p.slug].bestFor.toLowerCase())}</p>` : ""}
    <p>${esc(p.blurb)}</p>
    ${buy(p)}
  </div>
</article>`;

const proscons = (d) => `
<div class="pc">
  <div><h4>What we like</h4><ul class="pros">${d.pros.map((x) => `<li>${CHECK}${esc(x)}</li>`).join("")}</ul></div>
  <div><h4>Keep in mind</h4><ul class="cons">${d.cons.map((x) => `<li>${MINUS}${esc(x)}</li>`).join("")}</ul></div>
</div>`;

/* ---------- HOME ---------- */
function home() {
  const FEATURED = ["rowing-machine", "massage-gun", "exercise-bike"].map(bySlug);
  const HERO = ["adjustable-dumbbells"].map(bySlug);
  const body = `
<section class="hero">
  <div class="hero-in">
    <div class="hero-copy">
      <p class="eyebrow"><i class="dot"></i> Independent picks &nbsp;/&nbsp; Updated ${MONTH}</p>
      <h1>Stop researching.<br/><em>Start training</em> with gear that's proven.</h1>
      <p class="lede">We read the expert tests and thousands of customer reviews, then pick the one best-rated product for every job. You just click and check the price.</p>
      <div class="hero-cta"><a class="btn btn-light" href="#top-picks">See our top picks ${ARROW}</a><a class="btn btn-outline" href="#guides">Buying guides</a></div>
      <ul class="hero-proof">
        <li><b>${products.length}</b><span>hand-picked products</span></li>
        <li><b>6</b><span>categories covered</span></li>
        <li><b>5</b><span>expert test sources</span></li>
        <li><b>$0</b><span>extra cost to you</span></li>
      </ul>
    </div>
    <a class="hero-card" href="/best/${HERO[0].category}" aria-label="Our editor's pick: ${esc(HERO[0].name)}">
      <span class="hc-tag">Editor's pick</span>
      <div class="hc-art">${art(HERO[0], false)}</div>
      <div class="hc-body"><h3>${esc(HERO[0].name)}</h3><p>${esc(HERO[0].blurb)}</p><span class="hc-link">Read the review ${ARROW}</span></div>
    </a>
  </div>
</section>
<section class="sources" aria-label="Where our picks come from"><span>Picks informed by testing from</span><b>Garage Gym Reviews</b><b>BarBend</b><b>Tom's Guide</b><b>OutdoorGearLab</b><b>Fortune</b></section>

<section id="top-picks" class="wrap">
  <div class="section-head"><h2>Our top picks</h2><p>The standouts we'd buy first.</p></div>
  <div class="featured">${FEATURED.map((p, i) => `
    <article class="feat">
      <span class="feat-rank">No. ${i + 1}</span>
      <div class="art">${badge(p)}${art(p)}</div>
      <div class="body">
        <a class="cat-label" href="/best/${p.category}">${esc(catLabel(p.category))}</a>
        <h3>${esc(p.name)}</h3>
        <p class="why"><b>Why we picked it</b>${esc(p.blurb)}</p>
        ${proscons(details[p.slug])}
        ${buy(p)}
      </div>
    </article>`).join("")}</div>
</section>

<section id="guides" class="wrap">
  <div class="section-head"><h2>Buying guides</h2><p>One page per goal, with our top pick and the runners-up.</p></div>
  <div class="cats">${cats.map((c) => `
    <a class="cat" href="/best/${c.id}"><svg viewBox="0 0 200 150" aria-hidden="true">${ILLUS[CAT_ICON[c.id]]}</svg><b>${esc(c.label)}</b><span>${inCat(c.id).length} picks &rarr;</span></a>`).join("")}</div>
</section>

<section id="shop" class="wrap">
  <div class="section-head"><h2>All best-rated gear</h2><p>Tap through for live prices and reviews on Amazon.</p></div>
  <div class="toolbar">
    <div id="chips" class="chips" role="group" aria-label="Filter by category">
      ${categories.map((c, i) => `<button class="chip" data-id="${c.id}" aria-pressed="${i === 0}">${esc(c.label)}</button>`).join("")}
    </div>
  </div>
  <div id="grid" class="grid">${sorted(products).map(card).join("")}</div>
  <p id="empty" class="empty" hidden>No gear matches that search. Try “bands” or “protein”.</p>
</section>

<section id="kits" class="wrap">
  <div class="section-head"><h2>Starter kits</h2><p>Three proven setups. Skip the guesswork.</p></div>
  <div class="kits">
    ${[["Home gym · Small space", "The Apartment Lifter", ["adjustable-dumbbells", "weight-bench", "pull-up-bar", "push-up-board"]],
       ["Cardio · Fat loss", "The Engine Builder", ["rowing-machine", "walking-pad", "fitness-tracker"]],
       ["Recovery · Mobility", "The Bounce-Back", ["massage-gun", "compression-boots", "foam-roller"]]]
      .map(([tag, name, slugs]) => `<article class="kit"><p class="kit-tag">${tag}</p><h3>${name}</h3><ul>${slugs.map(bySlug).map((p) => `<li><a href="/go/${p.slug}" rel="sponsored nofollow noopener" target="_blank">${esc(p.name)}</a></li>`).join("")}</ul></article>`).join("")}
  </div>
</section>

<section id="how" class="wrap">
  <div class="section-head"><h2>How we pick</h2><p>We do the research, so you don't have to.</p></div>
  <div class="how">
    <div><b>01</b><h3>Expert tests</h3><p>We start with hands-on results from trusted reviewers like Garage Gym Reviews, BarBend, Tom's Guide and OutdoorGearLab.</p></div>
    <div><b>02</b><h3>Real buyer reviews</h3><p>We favour gear that real customers rate highly, with few complaints about quality or durability.</p></div>
    <div><b>03</b><h3>Only the winners</h3><p>One standout per job. No filler, no endless lists, no paid placements. <a href="/about">More on our method</a>.</p></div>
  </div>
</section>

<section class="wrap"><div class="fb-banner">
  <div><h2>Join the RepStack community</h2><p>Ask questions, get gear advice and see our newest picks first in our free Facebook group.</p></div>
  <a class="btn" href="${FB}" target="_blank" rel="noopener">${FBICON}Join the Facebook group</a>
</div></section>`;
  return layout({
    title: "RepStack — Best-Rated Fitness Gear, Already Researched",
    description: "We find the best-rated fitness gear so you don't have to research. Expert-tested picks for home gyms, cardio, recovery and nutrition.",
    pathName: "/", body, search: true,
    jsonld: [
      { "@context": "https://schema.org", "@type": "WebSite", name: "RepStack", url: SITE + "/" },
      { "@context": "https://schema.org", "@type": "Organization", name: "RepStack", url: SITE + "/" },
    ],
  });
}

/* ---------- GUIDE PAGES ---------- */
function guide(c) {
  const g = guides[c.id];
  const TOP = { strength: "adjustable-dumbbells", cardio: "rowing-machine", recovery: "massage-gun", yoga: "yoga-mat", nutrition: "whey-protein", gear: "wireless-earbuds" };
  const list = sorted(inCat(c.id)).sort((a, b) => (b.slug === TOP[c.id]) - (a.slug === TOP[c.id]));
  const top = list[0];
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> <a href="/#guides">Buying guides</a> <span>/</span> ${esc(c.label)}</nav>
<header class="g-hero wrap-narrow">
  <p class="eyebrow">Buying guide &nbsp;/&nbsp; Updated ${MONTH}</p>
  <h1>${esc(g.h1)} <em>(${YEAR})</em></h1>
  <p class="lede">${esc(g.intro)}</p>
  <p class="disclose">We may earn a commission when you buy through our links, at no extra cost to you. <a href="/about">How we pick</a>.</p>
</header>

<section class="wrap-narrow">
  <div class="topbox">
    <div class="art">${badge(top)}${art(top)}</div>
    <div>
      <p class="kicker">Our top pick</p>
      <h2>${esc(top.name)}</h2>
      <p class="why">${esc(top.blurb)}</p>
      ${buy(top)}
    </div>
  </div>
</section>

<section class="wrap-narrow">
  <h2 class="h2">At a glance</h2>
  <div class="table-wrap"><table class="glance">
    <thead><tr><th scope="col">Product</th><th scope="col">Best for</th><th scope="col"><span class="sr">Link</span></th></tr></thead>
    <tbody>${list.map((p) => `<tr><td><a href="#${p.slug}">${esc(p.name)}</a>${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</td><td>${esc(details[p.slug].bestFor)}</td><td>${buy(p, "Check price", "link-btn")}</td></tr>`).join("")}</tbody>
  </table></div>
</section>

<section class="wrap-narrow reviews">
  ${list.map((p, i) => `
  <article class="review" id="${p.slug}">
    <div class="art">${badge(p)}${art(p)}</div>
    <div class="r-body">
      <p class="kicker">${i + 1}. Best for ${esc(details[p.slug].bestFor.toLowerCase())}</p>
      <h2>${esc(p.name)}</h2>
      <p class="why">${esc(p.blurb)}</p>
      ${proscons(details[p.slug])}
      ${buy(p)}
    </div>
  </article>`).join("")}
</section>

<section class="wrap-narrow">
  <h2 class="h2">What to look for</h2>
  <div class="tips">${g.tips.map(([h, t]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</div>
</section>

<section class="wrap-narrow">
  <h2 class="h2">Questions, answered</h2>
  <div class="faq">${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
</section>

<section class="wrap-narrow">
  <h2 class="h2">More buying guides</h2>
  <div class="related">${cats.filter((x) => x.id !== c.id).map((x) => `<a href="/best/${x.id}"><svg viewBox="0 0 200 150" aria-hidden="true">${ILLUS[CAT_ICON[x.id]]}</svg><span>${esc(guides[x.id].h1)}</span></a>`).join("")}</div>
</section>`;
  return layout({
    title: `${g.title} (${YEAR}) — Tested Picks | RepStack`,
    description: `${g.intro.split(". ")[0]}. Our top pick: ${top.name}.`,
    pathName: "/best/" + c.id, body,
    jsonld: [
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: c.label, item: `${SITE}/best/${c.id}` }] },
      { "@context": "https://schema.org", "@type": "ItemList", name: g.title, itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}/best/${c.id}#${p.slug}` })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  });
}

/* ---------- ABOUT ---------- */
function about() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> About</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">About RepStack</p>
  <h1>We do the research, <em>so you can train.</em></h1>
  <p class="lede">Buying fitness gear online means wading through thousands of near-identical listings and reviews you can't fully trust. RepStack exists to cut that down to one clear answer per job.</p>
  <h2>How we choose products</h2>
  <ol class="steps">
    <li><b>We start with expert testing.</b> We read hands-on test results from established reviewers — Garage Gym Reviews, BarBend, Tom's Guide, OutdoorGearLab, Fortune and others — and note which products consistently come out on top.</li>
    <li><b>We check real-world feedback.</b> A product has to hold up with customers too: strong ratings, and no pattern of complaints about breakage or quality.</li>
    <li><b>We pick one standout per job.</b> Then we explain who it's for, what we like, and what to keep in mind, so you can decide in a minute.</li>
    <li><b>We keep it current.</b> Picks are reviewed regularly and replaced when something better arrives.</li>
  </ol>
  <h2>What we don't do</h2>
  <p>We don't accept payment for placement, and we don't publish fake prices or ratings. Prices and reviews change daily, so we send you to Amazon to see them live.</p>
  <h2>How we make money</h2>
  <p>RepStack is reader-supported. When you buy through a link on this site, we may earn a small commission from Amazon at no extra cost to you. It never changes which products we recommend. As an Amazon Associate I earn from qualifying purchases.</p>
  <p><a class="btn" href="/#top-picks">See our top picks ${ARROW}</a></p>
</article>`;
  return layout({ title: "About RepStack — How We Pick Fitness Gear", description: "How RepStack chooses the best-rated fitness gear: expert test results, real customer feedback, and one standout per job.", pathName: "/about", body });
}

/* ---------- APPLY ---------- */
function apply() {
  const input = (name, label, attrs = "") => `<label class="field"><span>${label}</span><input name="${name}" maxlength="200" ${attrs} /></label>`;
  const area = (name, label, attrs = "") => `<label class="field wide"><span>${label}</span><textarea name="${name}" rows="4" maxlength="2000" ${attrs}></textarea></label>`;
  const select = (name, label, options, attrs = "") => `<label class="field"><span>${label}</span><select name="${name}" ${attrs}><option value="">Choose one</option>${options.map((o) => `<option>${esc(o)}</option>`).join("")}</select></label>`;
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Partner with us</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">Partner with us</p>
  <h1>Work with our <em>fitness community.</em></h1>
  <p class="lede">Our community has 700,000 members, most of them in the US. We're looking for coaches, personal trainers, dietitians, nutrition coaches, brands, fitness apps and more for 2027.</p>
  <p class="disclose">We don't accept steroids, SARMs or other performance drugs, "miracle" fat burners, or guaranteed-result claims.</p>

  <p class="gform">Prefer Google Forms? <a href="https://docs.google.com/forms/d/e/1FAIpQLSfIYXLKiPsQEKzPDGuuqx1ulAJkP38pp-ez8AJNIOT_5ZWrcg/viewform" target="_blank" rel="noopener">Apply with our Google Form ${ARROW}</a></p>

  <form id="apply-form" class="apply" action="/api/apply" method="post">
    ${select("type", "I am a", ["Coach or personal trainer", "Registered dietitian", "Nutrition coach", "Brand", "Fitness app or tech", "Other"], "required")}
    ${input("name", "Your name", 'required autocomplete="name"')}
    ${input("email", "Email", 'type="email" required autocomplete="email"')}
    ${input("business", "Business name (optional)", 'autocomplete="organization"')}
    ${input("location", "State and country", "required")}
    ${input("links", "Website or social links", "required")}
    <fieldset id="pro-fields" class="apply-pro wide" hidden disabled>
      <legend>For coaches and dietitians</legend>
      ${area("qualifications", "Qualifications and certification numbers", "required")}
      ${select("insurance", "Do you have liability insurance?", ["Yes, it covers US clients", "Yes, but not for US clients or not sure", "No"], "required")}
      ${select("sundays", "Free Sundays at 7pm ET?", ["Yes", "Sometimes", "No"], "required")}
      <label class="check wide"><input type="checkbox" name="payments" value="yes" required /> <span>I agree that all payments from clients we introduce go through RepStack, not directly to me.</span></label>
    </fieldset>
    ${area("offer", "What would you like to offer our members?", "required")}
    ${input("rate", "Your rate or partnership budget (optional)")}
    <div class="hp" aria-hidden="true"><label>Leave this empty<input name="company_url" tabindex="-1" autocomplete="off" /></label></div>
    <label class="check wide"><input type="checkbox" name="consent" value="yes" required /> <span>I'm 18 or over, and I agree that RepStack can store these details and contact me about my application. To have them deleted, message the admins of our <a href="${FB}" target="_blank" rel="noopener">Facebook group</a>.</span></label>
    <div class="wide"><button class="btn" type="submit">Send application</button></div>
    <p id="apply-status" class="wide apply-status" role="status" aria-live="polite"></p>
    <noscript><p class="wide">Please turn on JavaScript to send this form.</p></noscript>
  </form>
</article>`;
  return layout({ title: "Partner With Us — Coaches, Dietitians and Brands | RepStack", description: "Apply to work with our fitness community: coaches, personal trainers, dietitians, brands and fitness apps.", pathName: "/apply", body });
}

/* ---------- WRITE ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "best"), { recursive: true });
fs.writeFileSync(path.join(OUT, "index.html"), home());
fs.writeFileSync(path.join(OUT, "about.html"), about());
fs.writeFileSync(path.join(OUT, "apply.html"), apply());
cats.forEach((c) => fs.writeFileSync(path.join(OUT, "best", c.id + ".html"), guide(c)));
if (fs.existsSync("images")) fs.cpSync("images", path.join(OUT, "images"), { recursive: true });
fs.copyFileSync("styles.css", path.join(OUT, "styles.css"));
fs.copyFileSync("app.js", path.join(OUT, "app.js"));
const urls = ["/", "/about", "/apply", ...cats.map((c) => "/best/" + c.id)];
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /go/\nDisallow: /api/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${urls.length} pages into public/`);

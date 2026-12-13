// Static site generator: renders every page to plain HTML in /public so
// search engines can read all content. Run: node build.js
const fs = require("fs");
const path = require("path");

global.window = {};
require("./illustrations.js");
const ILLUS = global.window.ILLUS;
const { products, categories } = require("./lib/products");
const { details } = require("./lib/content");
const { guides: GUIDES } = require("./lib/guides");
const { trainers } = require("./lib/trainers");

const SITE = (process.env.SITE_URL || "https://repstack-fitness.vercel.app").replace(/\/$/, "");
const YEAR = new Date().getFullYear();
const FB = "https://www.facebook.com/groups/746408355930335";
const FBICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>';
const MONTH = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
const OUT = path.join(__dirname, "public");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = (id) => (categories.find((c) => c.id === id) || {}).label || id;
const inCat = (id) => products.filter((p) => p.category === id);
const rank = (p) => ({ "Award winner": 0, "Top pick": 1, "Expert pick": 2, "Staff pick": 3 }[p.badge] ?? 4);
const sorted = (list) => [...list].sort((a, b) => rank(a) - rank(b));
const bySlug = (s) => products.find((p) => p.slug === s);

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


const NAME = "Bodybuilding and Weight Loss Official";
const cats = categories.filter((c) => c.id !== "all");
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8"/><path d="M7 12v8M11 9v14M21 9v14M25 12v8M11 16h10"/></svg>';

function layout({ title, description, pathName, body, scripts = [], search = false, noindex = false }) {
  const url = SITE + pathName;
  const nav = [["/community", "Community"], ["/guides", "Guides"], ["/find-trainer", "Find a trainer"], ["/store", "Store"], ["/apply", "Partner with us"]];
  const active = (p) => (pathName === p || pathName.startsWith(p + "/") ? ' aria-current="page"' : "");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
${noindex ? '<meta name="robots" content="noindex, nofollow" />\n' : ""}<meta property="og:type" content="website" />
<meta property="og:site_name" content="${esc(NAME)}" />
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
</head>
<body>
${GRADIENTS}
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <a class="logo" href="/" aria-label="${esc(NAME)} home">${LOGO}<span class="logo-text"><b>Bodybuilding &amp; Weight Loss</b><small>Official</small></span></a>
  <nav class="nav-links" aria-label="Main">
    ${nav.map(([h, l]) => `<a href="${h}"${active(h)}>${l}</a>`).join("")}
    <a class="fb-link" href="${FB}" target="_blank" rel="noopener">${FBICON}Facebook group</a>
  </nav>
  ${search ? `<label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="search" type="search" placeholder="Search gear…" aria-label="Search gear" autocomplete="off" /></label>` : ""}
  <span id="nav-account" class="nav-account"><a class="btn btn-small" href="/login">Sign in</a></span>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="foot-grid">
    <div>
      <a class="logo" href="/">${LOGO}<span class="logo-text"><b>Bodybuilding &amp; Weight Loss</b><small>Official</small></span></a>
      <p class="foot-tag">Real training and nutrition help, from a community of 700,000.</p>
    </div>
    <div><h4>Learn</h4>${GUIDES.slice(0, 5).map((g) => `<a href="/guides/${g.slug}">${esc(g.title)}</a>`).join("")}</div>
    <div><h4>${esc(NAME)}</h4><a href="/community">Community</a><a href="/guides">Guides</a><a href="/find-trainer">Find a trainer</a><a href="/store">Store</a><a href="/apply">Partner with us</a><a href="/about">About</a><a href="/rules">Rules &amp; privacy</a><a href="${FB}" target="_blank" rel="noopener">Facebook group</a></div>
  </div>
  <p class="fine">General fitness information, not medical advice. Talk to a doctor before changing your diet or training. As an Amazon Associate we earn from qualifying purchases. · © ${YEAR} ${esc(NAME)}</p>
</footer>
<script src="/account.js" defer></script>
${scripts.map((s) => `<script src="/${s}" defer></script>`).join("\n")}
</body>
</html>`;
}

/* ---------- components ---------- */
const card = (p) => `
<article class="card" data-cat="${p.category}" data-text="${esc((p.name + " " + p.blurb + " " + catLabel(p.category)).toLowerCase())}">
  <div class="art">${badge(p)}${art(p)}</div>
  <div class="body">
    <span class="cat-label">${esc(catLabel(p.category))}</span>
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

const guideCard = (g) => `<a class="gcard" href="/guides/${g.slug}"><span class="kicker">${esc(g.tag)} · ${g.minutes} min read</span><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><span class="hc-link">Read the guide ${ARROW}</span></a>`;

const fbBanner = (h = "Join our Facebook group", p = "Ask questions, share progress and see new posts first in our free group of 700,000 members.") => `
<section class="wrap"><div class="fb-banner">
  <div><h2>${h}</h2><p>${p}</p></div>
  <a class="btn" href="${FB}" target="_blank" rel="noopener">${FBICON}Join the Facebook group</a>
</div></section>`;

/* ---------- HOME ---------- */
function home() {
  const FEATURED = ["rowing-machine", "massage-gun", "exercise-bike"].map(bySlug);
  const body = `
<section class="hero">
  <div class="hero-in one">
    <div class="hero-copy">
      <p class="eyebrow"><i class="dot"></i> The official home of our 700,000-member group</p>
      <h1>Bodybuilding &amp; <em>weight loss,</em> done properly.</h1>
      <p class="lede">Straight answers on training, nutrition and fat loss. Ask questions, learn the basics, and find gear and coaches we'd trust.</p>
      <div class="hero-cta"><a class="btn btn-light" href="/community">Join the community ${ARROW}</a><a class="btn btn-outline" href="/guides">Start with the guides</a></div>
      <ul class="hero-proof">
        <li><b>700k</b><span>group members</span></li>
        <li><b>${GUIDES.length}</b><span>guides</span></li>
        <li><b>${products.length}</b><span>gear picks</span></li>
        <li><b>18+</b><span>adults only</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap">
  <div class="section-head"><h2>Start here</h2><p>New to lifting or dieting? These cover the basics.</p></div>
  <div class="gcards">${GUIDES.slice(0, 6).map(guideCard).join("")}</div>
  <p class="more"><a href="/guides">See all guides &rarr;</a></p>
</section>

<section class="wrap">
  <div class="section-head"><h2>From the community</h2><p>Latest questions and posts from members.</p></div>
  <div id="latest" class="feed" data-limit="4" aria-live="polite"><p class="empty">Loading…</p></div>
  <p class="more"><a class="btn btn-ghost" href="/community">Ask a question or post</a></p>
</section>

<section class="wrap">
  <div class="section-head"><h2>Gear we'd buy</h2><p>The standouts from our <a href="/store">store</a>.</p></div>
  <div class="featured">${FEATURED.map((p, i) => `
    <article class="feat">
      <span class="feat-rank">No. ${i + 1}</span>
      <div class="art">${badge(p)}${art(p)}</div>
      <div class="body">
        <span class="cat-label">${esc(catLabel(p.category))}</span>
        <h3>${esc(p.name)}</h3>
        <p class="why"><b>Why we picked it</b>${esc(p.blurb)}</p>
        ${buy(p)}
      </div>
    </article>`).join("")}</div>
  <p class="more"><a href="/store">Browse the whole store &rarr;</a></p>
</section>

<section class="wrap">
  <div class="cta-split">
    <div><h2>Coach, dietitian or brand?</h2><p>Work with our community. Coaches and dietitians can reach members, and brands can sponsor challenges and giveaways.</p></div>
    <a class="btn" href="/apply">Partner with us ${ARROW}</a>
  </div>
</section>
${fbBanner()}`;
  return layout({
    title: `${NAME} — Training, Nutrition and Fat Loss Help`,
    description: "The official home of our 700,000-member bodybuilding and weight loss community: beginner guides, a members' question board, and a gear store.",
    pathName: "/", body, scripts: ["community.js"],
  });
}

/* ---------- GUIDES ---------- */
function guidesIndex() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Guides</nav>
<header class="g-hero wrap-narrow">
  <p class="eyebrow">Guides</p>
  <h1>Learn the <em>basics.</em></h1>
  <p class="lede">Short, practical guides on training, nutrition and fat loss. No hype, no magic supplements.</p>
</header>
<section class="wrap-narrow"><div class="gcards one">${GUIDES.map(guideCard).join("")}</div></section>`;
  return layout({ title: `Bodybuilding and Weight Loss Guides | ${NAME}`, description: "Practical beginner guides on training, nutrition, fat loss, supplements and recovery.", pathName: "/guides", body });
}

function guidePage(g) {
  const i = GUIDES.indexOf(g);
  const others = GUIDES.filter((x) => x !== g).slice(0, 3);
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> <a href="/guides">Guides</a> <span>/</span> ${esc(g.tag)}</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">${esc(g.tag)} · ${g.minutes} min read</p>
  <h1>${esc(g.title)}</h1>
  <p class="lede">${esc(g.summary)}</p>
  <p class="disclose">General information for healthy adults, not medical advice. Check with a doctor before starting a new diet or training plan, especially if you are pregnant, have a medical condition, or have a history of disordered eating.</p>
  ${g.sections.map((s) => `
  <h2>${esc(s.h)}</h2>
  ${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join("")}
  ${s.ul ? `<ul class="bullets">${s.ul.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`).join("")}
  ${g.sources ? `<h2>Sources and further reading</h2><ul class="bullets sources">${g.sources.map((x) => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener nofollow">${esc(x.t)}</a></li>`).join("")}</ul>` : ""}
  <div class="cta-split"><div><h2>Got a question?</h2><p>Ask it in our community and get answers from other members.</p></div><a class="btn" href="/community">Ask the community ${ARROW}</a></div>
</article>
<section class="wrap-narrow"><h2 class="h2">More guides</h2><div class="gcards one">${others.map(guideCard).join("")}</div></section>`;
  return layout({ title: `${g.title} | ${NAME}`, description: g.summary, pathName: "/guides/" + g.slug, body });
}

/* ---------- COMMUNITY ---------- */
function community() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Community</nav>
<header class="g-hero wrap-narrow">
  <p class="eyebrow">Community</p>
  <h1>Ask. Share. <em>Learn.</em></h1>
  <p class="lede">Post a question or your progress and get answers from other members. Posts appear once approved by our team. <a href="/rules">Read the rules</a>.</p>
</header>
<section class="wrap-narrow">
  <div id="composer" class="composer" hidden>
    <form id="post-form" novalidate>
      <h2>New post</h2>
      <label class="field"><span>Topic</span><select name="topic"><option>Training</option><option>Nutrition</option><option>Weight loss</option><option>Progress</option><option>Gear</option><option>Other</option></select></label>
      <label class="field"><span>Title</span><input name="title" maxlength="120" required /></label>
      <label class="field"><span>Details</span><textarea name="body" rows="6" maxlength="5000" required></textarea></label>
      <p class="hint">No medical advice requests, no steroid or drug talk, no selling. Max 2 links.</p>
      <div class="row"><button class="btn" type="submit">Submit for approval</button><button class="btn btn-ghost" type="button" id="cancel-post">Cancel</button></div>
      <p id="post-status" class="apply-status" role="status" aria-live="polite"></p>
    </form>
  </div>
  <div class="toolbar-row">
    <div id="topics" class="chips" role="group" aria-label="Filter by topic"></div>
    <button id="new-post" class="btn" type="button">New post</button>
  </div>
  <div id="feed" class="feed" aria-live="polite"><p class="empty">Loading…</p></div>
</section>`;
  return layout({ title: `Community — Ask Questions and Share Progress | ${NAME}`, description: "Ask bodybuilding, nutrition and weight loss questions and share your progress with our community.", pathName: "/community", body, scripts: ["community.js"] });
}

function postPage() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> <a href="/community">Community</a> <span>/</span> Post</nav>
<article class="wrap-narrow prose"><div id="post-view"><p class="empty">Loading…</p></div></article>`;
  return layout({ title: `Community post | ${NAME}`, description: "A question or post from our community.", pathName: "/community/post", body, scripts: ["community.js"] });
}

function login() {
  const body = `
<article class="wrap-narrow prose narrow">
  <p class="eyebrow">Your account</p>
  <h1 id="auth-title">Sign in</h1>
  <form id="auth-form" class="apply single" novalidate>
    <label class="field"><span>Username</span><input name="username" autocomplete="username" maxlength="20" required /></label>
    <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" minlength="8" required /></label>
    <div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off" /></label></div>
    <label class="check" id="adult-row" hidden><input type="checkbox" name="adult" /> <span>I'm 18 or over and I agree to the <a href="/rules">rules and privacy notice</a>.</span></label>
    <div><button class="btn" type="submit" id="auth-submit">Sign in</button></div>
    <p id="auth-status" class="apply-status" role="status" aria-live="polite"></p>
    <p class="hint"><a href="#" id="auth-toggle">New here? Create an account</a></p>
    <p class="hint">Passwords can't be reset automatically yet. If you forget yours, message the admins of our <a href="${FB}" target="_blank" rel="noopener">Facebook group</a>.</p>
  </form>
</article>`;
  return layout({ title: `Sign in | ${NAME}`, description: "Sign in or create an account to post in the community.", pathName: "/login", body, scripts: ["login.js"], noindex: true });
}

function rules() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Rules &amp; privacy</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">Rules &amp; privacy</p>
  <h1>Community rules <em>and privacy.</em></h1>
  <h2>Rules</h2>
  <ul class="bullets">
    <li>You must be 18 or over.</li>
    <li>Be respectful. No harassment, shaming or hate.</li>
    <li>No steroids, SARMs or other performance drugs: no sales, sources or dosing.</li>
    <li>No selling or advertising. Use our <a href="/apply">partnership page</a> instead.</li>
    <li>No medical advice requests or claims. Talk to a doctor about health conditions.</li>
    <li>No spam, and no more than 2 links per post.</li>
    <li>Don't share other people's personal information.</li>
  </ul>
  <p>Every post and reply is reviewed before it appears. We may remove content or accounts that break these rules.</p>
  <h2>What we store</h2>
  <p>When you create an account we store your username and a scrambled (hashed) copy of your password. When you post, we store your post and your username. We don't ask for your email. If you apply as a partner, the Google Form collects the details you enter. We don't sell your information.</p>
  <p>To delete your account or posts, message the admins of our <a href="${FB}" target="_blank" rel="noopener">Facebook group</a>.</p>
  <h2>Disclaimers</h2>
  <p>Everything here is general information, not medical advice. Posts are written by members and are not checked by medical professionals. This site contains affiliate links: if you buy through them we may earn a commission at no extra cost to you.</p>
</article>`;
  return layout({ title: `Rules and Privacy | ${NAME}`, description: "Community rules, what information we store, and disclaimers.", pathName: "/rules", body });
}

function admin() {
  const body = `
<article class="wrap-narrow prose">
  <p class="eyebrow">Admin</p>
  <h1>Review posts</h1>
  <form id="admin-login" class="apply single" novalidate>
    <label class="field"><span>Admin password</span><input name="password" type="password" autocomplete="current-password" required /></label>
    <div><button class="btn" type="submit">Open</button></div>
  </form>
  <p id="admin-status" class="apply-status" role="status" aria-live="polite"></p>
  <div id="admin-list" hidden></div>
</article>`;
  return layout({ title: `Admin | ${NAME}`, description: "Admin", pathName: "/admin", body, scripts: ["admin.js"], noindex: true });
}

/* ---------- STORE (one page) ---------- */
function store() {
  const body = `
<header class="g-hero wrap-narrow store-head">
  <p class="eyebrow">Store · Updated ${MONTH}</p>
  <h1>Gear that's <em>proven.</em></h1>
  <p class="lede">We read the expert tests and customer reviews, then pick the best-rated product for each job. Tap through for live prices on Amazon.</p>
  <p class="disclose">We may earn a commission when you buy through our links, at no extra cost to you.</p>
</header>
<section class="wrap">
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

<section class="wrap">
  <div class="section-head"><h2>How we pick</h2><p>We do the research, so you don't have to.</p></div>
  <div class="how">
    <div><b>01</b><h3>Expert tests</h3><p>We start with hands-on results from trusted reviewers like Garage Gym Reviews, BarBend, Tom's Guide and OutdoorGearLab.</p></div>
    <div><b>02</b><h3>Real buyer reviews</h3><p>We favour gear that real customers rate highly, with few complaints about quality or durability.</p></div>
    <div><b>03</b><h3>Only the winners</h3><p>One standout per job. No filler and no paid placements.</p></div>
  </div>
</section>`;
  return layout({ title: `Store — Best-Rated Fitness Gear | ${NAME}`, description: "Best-rated fitness gear for strength, cardio, recovery and nutrition, picked from expert tests and customer reviews.", pathName: "/store", body, search: true, scripts: ["app.js"] });
}


/* ---------- FIND A TRAINER ---------- */
function findTrainer() {
  const list = trainers.length
    ? `<div class="tcards">${trainers.map((t) => `<article class="tcard"><h3>${esc(t.name)}</h3><p class="post-meta">${esc(t.title)} · ${esc(t.location)}</p><p>${esc(t.bio)}</p><p class="tags">${t.focus.map((f) => `<span class="tag">${esc(f)}</span>`).join("")}</p><p class="post-meta">${esc(t.certs)}</p></article>`).join("")}</div>`
    : `<div class="cta-split plain"><div><h2>Our first coaches are being verified</h2><p>We check every trainer's qualifications and insurance before listing them. Send a request below and we'll email you a match as soon as coaches join.</p></div></div>`;
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Find a trainer</nav>
<header class="g-hero wrap-narrow">
  <p class="eyebrow">Find a trainer</p>
  <h1>Get matched with a <em>vetted coach.</em></h1>
  <p class="lede">Tell us your goal and we'll introduce you to a qualified personal trainer or dietitian from our community.</p>
</header>
<section class="wrap-narrow">
  <div class="tips">
    <div><h3>1. Tell us your goal</h3><p>Fat loss, muscle, strength or nutrition, online or in person.</p></div>
    <div><h3>2. We match you</h3><p>We email you a coach whose qualifications and insurance we've checked.</p></div>
    <div><h3>3. Pay through us</h3><p>Payments go through our platform, not directly to the coach, so you're protected.</p></div>
  </div>
  <h2 class="h2">Our coaches</h2>
  ${list}
  <h2 class="h2">Request a match</h2>
  <div id="tr-signin" class="composer" hidden><p>Sign in to request a trainer. It's free and takes a minute.</p><div class="row"><a class="btn" href="/login?next=/find-trainer">Sign in</a><a class="btn btn-ghost" href="/login?next=/find-trainer#register">Create account</a></div></div>
  <form id="tr-form" class="composer" novalidate hidden>
    <label class="field"><span>Main goal</span><select name="goal"><option value="">Choose…</option>${["Fat loss", "Muscle gain", "Strength", "Contest prep", "Nutrition / diet", "General fitness"].map((g) => `<option>${g}</option>`).join("")}</select></label>
    <label class="field"><span>Online or in person?</span><select name="mode"><option>Online</option><option>In person</option><option>Either</option></select></label>
    <label class="field"><span>Your city and country (for in person)</span><input name="location" maxlength="80" /></label>
    <label class="field"><span>Monthly budget (optional)</span><input name="budget" maxlength="40" placeholder="e.g. $100 to $200" /></label>
    <label class="field"><span>About you</span><textarea name="notes" rows="5" maxlength="1500" placeholder="Experience, injuries, schedule, what you want help with"></textarea></label>
    <label class="field"><span>Your email</span><input name="email" type="email" autocomplete="email" maxlength="120" /></label>
    <p class="hint">We only use your email to send your trainer match. No medical advice is given through this service.</p>
    <div><button class="btn" type="submit">Request a match</button></div>
    <p id="tr-status" class="apply-status" role="status" aria-live="polite"></p>
  </form>
  <div class="cta-split"><div><h2>Are you a coach?</h2><p>Apply to be listed. We verify qualifications and insurance first.</p></div><a class="btn" href="/apply">Apply to partner ${ARROW}</a></div>
</section>`;
  return layout({ title: `Find a Personal Trainer or Dietitian | ${NAME}`, description: "Get matched with a vetted personal trainer or dietitian from our 700,000-member bodybuilding and weight loss community.", pathName: "/find-trainer", body, scripts: ["trainer.js"] });
}

/* ---------- PARTNER ---------- */
const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSfIYXLKiPsQEKzPDGuuqx1ulAJkP38pp-ez8AJNIOT_5ZWrcg/viewform";
function apply() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> Partner with us</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">Partner with us</p>
  <h1>Work with our <em>fitness community.</em></h1>
  <p class="lede">Our community has 700,000 members, most of them in the US. We're looking for coaches, personal trainers, dietitians, nutrition coaches, brands, fitness apps and more for 2027.</p>
  <p class="apply-cta"><a class="btn" href="${FORM}" target="_blank" rel="noopener">Apply with our Google Form ${ARROW}</a></p>
  <p class="fine-print">The form takes about 3 minutes. You must be 18 or over.</p>

  <h2>Who we want to hear from</h2>
  <div class="tips">
    <div><h3>Coaches and personal trainers</h3><p>Lead challenges and programmes with a recognised certification and liability insurance.</p></div>
    <div><h3>Dietitians and nutrition coaches</h3><p>Teach and answer questions within your qualifications and local rules.</p></div>
    <div><h3>Brands</h3><p>Sponsorships, giveaways and member discounts for apparel, equipment, food and recovery.</p></div>
    <div><h3>Apps and tech</h3><p>Challenge partnerships, member offers and affiliate deals.</p></div>
  </div>

  <h2>How it works</h2>
  <ol class="steps">
    <li><b>You apply.</b> Tell us who you are and what you'd like to offer.</li>
    <li><b>We check.</b> We verify qualifications and insurance for coaches and dietitians.</li>
    <li><b>We agree terms.</b> Coaches and dietitians agree that client payments go through us, not directly to them.</li>
    <li><b>You reach members.</b> We introduce you through the community.</li>
  </ol>

  <h2>What we don't accept</h2>
  <p>Steroids, SARMs or other performance drugs, "miracle" fat burners, and guaranteed-result claims.</p>
</article>`;
  return layout({ title: `Partner With Us — Coaches, Dietitians and Brands | ${NAME}`, description: "Apply to work with our fitness community: coaches, personal trainers, dietitians, brands and fitness apps.", pathName: "/apply", body });
}

/* ---------- ABOUT ---------- */
function about() {
  const body = `
<nav class="crumbs wrap-narrow" aria-label="Breadcrumb"><a href="/">Home</a> <span>/</span> About</nav>
<article class="wrap-narrow prose">
  <p class="eyebrow">About</p>
  <h1>The official home of our <em>fitness community.</em></h1>
  <p class="lede">${esc(NAME)} is the website of our Facebook group of 700,000 members who want to build muscle, lose fat and train smarter.</p>
  <h2>What you'll find here</h2>
  <ul class="bullets">
    <li><b>Guides:</b> plain-English basics on training, nutrition and fat loss.</li>
    <li><b>Community:</b> a board for questions and progress posts, reviewed before they appear.</li>
    <li><b>Store:</b> gear picked from expert tests and customer reviews.</li>
    <li><b>Partnerships:</b> a way for coaches, dietitians and brands to work with us.</li>
  </ul>
  <h2>How we make money</h2>
  <p>We earn a commission from Amazon when you buy through links in our store, at no extra cost to you, and from partnerships and sponsorships, which will always be labelled. It never changes which products we recommend. As an Amazon Associate we earn from qualifying purchases.</p>
  <h2>What we don't do</h2>
  <p>We don't sell or promote steroids or other performance drugs, we don't publish fake prices or ratings, and we don't give medical advice.</p>
  <p><a class="btn" href="/community">Join the community ${ARROW}</a></p>
</article>`;
  return layout({ title: `About | ${NAME}`, description: `About ${NAME}: the website of our 700,000-member bodybuilding and weight loss group.`, pathName: "/about", body });
}

/* ---------- WRITE ---------- */
const write = (file, html) => { fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true }); fs.writeFileSync(path.join(OUT, file), html); };
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const pages = [["index.html", home()], ["store.html", store()], ["find-trainer.html", findTrainer()], ["apply.html", apply()], ["about.html", about()], ["rules.html", rules()], ["community.html", community()], ["community/post.html", postPage()], ["login.html", login()], ["admin.html", admin()], ["guides.html", guidesIndex()], ...GUIDES.map((g) => [`guides/${g.slug}.html`, guidePage(g)])];
pages.forEach(([f, h]) => write(f, h));
if (fs.existsSync("images")) fs.cpSync("images", path.join(OUT, "images"), { recursive: true });
for (const f of ["styles.css", "app.js", "account.js", "community.js", "login.js", "admin.js", "trainer.js"]) fs.copyFileSync(f, path.join(OUT, f));
const urls = ["/", "/community", "/guides", ...GUIDES.map((g) => "/guides/" + g.slug), "/find-trainer", "/store", "/apply", "/about", "/rules"];
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /go/\nDisallow: /api/\nDisallow: /admin\nDisallow: /login\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into public/`);

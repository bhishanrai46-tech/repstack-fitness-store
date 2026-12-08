// Redirects /go/<slug>  ->  Amazon product (or search) with your Associates tag.
const { products } = require("../lib/products");

const DOMAIN = process.env.AMAZON_DOMAIN || "www.amazon.com";
const TAG = process.env.AMAZON_TAG || "";

function amazonUrl(p) {
  if (p.link) return p.link; // your own affiliate link, used exactly as-is
  const base = p.asin
    ? `https://${DOMAIN}/dp/${encodeURIComponent(p.asin)}`
    : `https://${DOMAIN}/s?k=${encodeURIComponent(p.query)}`;
  if (!TAG) return base;
  return base + (base.includes("?") ? "&" : "?") + "tag=" + encodeURIComponent(TAG);
}

module.exports = (req, res) => {
  const slug = String((req.query && req.query.slug) || "").toLowerCase();
  const product = products.find((p) => p.slug === slug);
  const target = product ? amazonUrl(product) : `https://${DOMAIN}/`;

  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.statusCode = 302;
  res.setHeader("Location", target);
  res.end();
};

module.exports.amazonUrl = amazonUrl;

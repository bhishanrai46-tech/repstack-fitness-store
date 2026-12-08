// Returns the catalogue to the storefront (Amazon URLs stay server-side).
const { products, categories } = require("../lib/products");

module.exports = (req, res) => {
  const list = products.map(({ slug, name, category, blurb, icon, badge, image }) => ({
    slug, name, category, blurb, icon, badge, image: image || "",
  }));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
  res.end(JSON.stringify({ products: list, categories }));
};

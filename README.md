# RepStack — Fitness Gear Affiliate Store

A fast, no-build Amazon affiliate storefront for fitness products, deployed on Vercel.

**Live site:** https://repstack-fitness.vercel.app · Every push to `main` auto-deploys on Vercel.

- `index.html`, `styles.css`, `app.js` — the storefront
- `lib/products.js` — **the product catalogue (edit this to add/change products)**
- `api/go.js` — `/go/<slug>` redirects the shopper to Amazon with your affiliate tag
- `api/products.js` — serves the catalogue to the page

## 1. Add your Amazon affiliate tag (required to earn commission)

1. Join Amazon Associates for your country (US: https://affiliate-program.amazon.com).
2. Copy your **tracking ID** (looks like `yourname-20` in the US).
3. In Vercel → this project → **Settings → Environment Variables**, add:
   - `AMAZON_TAG` = your tracking ID
   - `AMAZON_DOMAIN` = `www.amazon.com` (default), or e.g. `www.amazon.com.au` / `www.amazon.co.uk` for other programs
4. Redeploy (Deployments → ⋯ → Redeploy).

Every "View on Amazon" button now sends visitors to Amazon with `?tag=<your ID>` attached.

## 2. Point a product at an exact Amazon listing (optional)

**Easiest:** in Amazon, open the product, click **Get Link** in the SiteStripe bar, copy the short
link (e.g. `https://link.amazon/XXXX`), and paste it into that product's `link` field in
`lib/products.js`. It already contains your tag, so it's used exactly as-is.

**Or:**

By default each product links to an Amazon search. To link one specific product, open it on Amazon,
copy the ASIN from the URL (`/dp/B0XXXXXXXX`) and paste it into that product's `asin` field in
`lib/products.js`. Commit & push — Vercel redeploys automatically.

## 3. Amazon rules to keep in mind

- Keep the affiliate disclosure (already in the header bar and footer).
- Don't type prices or star ratings onto the site — Amazon only allows live data from its API.
- You need 3 qualifying sales within 180 days of joining or Amazon closes the account.

## Run locally

```bash
npx vercel dev
```

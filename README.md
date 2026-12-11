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

## Product photos

Amazon's Associates rules don't allow copying or hotlinking product photos from Amazon pages.
Photos must come from Amazon's Product Advertising API, which Amazon unlocks only after your account
has made qualifying sales. Once you have API access (or your own photos), put the image URL in a
product's `image` field in `lib/products.js` and the card shows the photo instead of the icon.

## Product photos (photorealistic)
Put your own photos in `images/` named after the product slug, e.g. `images/adjustable-dumbbells.jpg`
(`.webp`/`.png` also work). They replace the illustration on cards, top picks and guides automatically.
Use `images/hero.jpg` for the landing-page background photo. Use photos you took or licensed
(e.g. Unsplash/Pexels, free for commercial use). Do not copy Amazon product photos.

## Partner applications

The form is at `/apply`. Each submission is saved to the private Vercel Blob store `repstack-applications`
(Vercel → Storage).

To download them all as a spreadsheet:
1. Vercel → this project → **Settings → Environment Variables** → add `ADMIN_PASSWORD` (12+ characters).
2. Redeploy.
3. Open https://repstack-fitness.vercel.app/api/applications, enter any username and that password.

### Copy new applications into the Google Sheet

1. Open the "RepStack Applications" sheet, then **Extensions → Apps Script**.
2. Paste in `google-apps-script.js` and save.
3. **Deploy → New deployment → Web app**. Execute as **Me**, access **Anyone**.
4. In Vercel, add the web app URL as `SHEET_WEBHOOK_URL`, then redeploy. Keep the URL private.

Columns are filled by position, so don't reorder them. Add notes to the right of the last column.
Blob stays the master copy: if the sheet can't be reached, the application is still saved.

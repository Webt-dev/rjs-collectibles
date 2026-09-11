# RJS Collectibles — feedback changes

Drop these files into `rjs-collectibles-main/`, keeping the same folder paths.
21 files: 7 new, 14 modified. No dependency changes — nothing to `npm install`.

---

## New files

| File | Why |
|---|---|
| `src/utils/currency.js` | Market list + `formatMoney()` |
| `src/components/CurrencySelector.jsx` | Currency dropdown |
| `src/components/PolicyLayout.jsx` | Shared shell for the policy pages |
| `src/pages/AboutPage.jsx` | `/about` |
| `src/pages/TermsPage.jsx` | `/terms` |
| `src/pages/RefundPage.jsx` | `/refunds` |
| `src/pages/ShippingPage.jsx` | `/shipping` |

## Modified files

`.env.example`, `src/App.jsx`, `src/context/AppContext.jsx`,
`src/services/shopify.js`, `src/components/Header.jsx`,
`src/components/MobileMenu.jsx`, `src/components/Footer.jsx`,
`src/components/NewArrivals.jsx`, `src/components/FeaturedCards.jsx`,
`src/components/CartDrawer.jsx`, `src/components/ProductDetailsModal.jsx`,
`src/pages/ShopPage.jsx`, `src/pages/HomePage.jsx`, `src/pages/FAQPage.jsx`

---

## 1. Personal site login

Added an account icon in the header, a "Log In / My Account" row in the mobile
menu, and a footer link. All point at your Shopify-hosted customer account pages
(`https://{your-domain}/account`).

**Action needed before launch:** in Shopify admin go to
**Settings → Customer accounts** and make sure accounts are enabled. If they are
off, the link 404s.

## 2. Newsletter subscription

It was broken: with `VITE_NEWSLETTER_ENDPOINT` unset, the old code skipped the
network call entirely and still showed "Thanks for subscribing!" — nothing was
ever saved.

Now `subscribeToNewsletter()` posts to your Shopify `/contact` endpoint (the same
one Shopify's native newsletter form uses) and tags the customer `newsletter`.
Failures now surface an error instead of a false success.

**Action needed:** after launch, submit a test email and confirm it appears in
**Shopify admin → Customers** with the `newsletter` tag.

## 3. Multiple currency options

Currency switcher in the header (desktop) and mobile menu. Uses Shopify's
`@inContext(country:)` directive, so prices come back already converted by
Shopify — no hardcoded exchange rates. The selection persists in localStorage,
carries into checkout via `buyerIdentity.countryCode`, and the cart re-prices
itself on switch. Every price on the site now renders through `formatMoney()`.

Markets included: USD, CAD, GBP, AUD, EUR, JPY, BRL — edit the `COUNTRIES` array
in `src/utils/currency.js` to change them.

**Action needed:** each currency must be enabled in **Shopify admin → Settings →
Markets**. Any market not enabled there will fall back to your store currency.

## 4. Product site organization

- **Fixed a live bug:** `ShopPage` never read the URL query string, so every
  `/shop?tag=...` link (footer, mobile menu, product modal) and every header
  search `/shop?q=...` landed on an unfiltered shop page. Now handled.
- Added a **Category** filter (from Shopify product type) and a **Language** filter.
- Added a result count, a "Clear filters" control, and a "Name: A to Z" sort.
- "Newest" now sorts on `createdAt`, which is actually fetched now — it was
  previously sorting on a field the API was never asked for, so it did nothing.

## 5. "Just dropped" removed

The eyebrow label is gone; the section heading is simply **New Arrivals**.

## 6. Language in product information

`language` is now part of every product, resolved in this order:

1. Shopify metafield `custom.language` (also checks `my_fields.language`)
2. A product tag matching a known language (casing normalised — `japanese` → `Japanese`)
3. A language named in the product title
4. Otherwise blank → modal shows "Not specified"

Shown on the shop grid, home carousels, New Arrivals, and in the product modal
as both a pill and a "Language:" row. Also filterable and searchable.

**Recommended:** create a `custom.language` product metafield in Shopify for
accurate data. Tags work fine as a stopgap.

## 7. FAQ reworded

Replaced with your six questions verbatim, plus "Still have questions? / Our team
is happy to help. / Contact Us".

## 8. Policy pages

`/about`, `/shipping`, `/refunds`, `/terms` — added to routes, the footer
"Information" row, and the mobile menu. The shipping page leads on customs,
duties and import taxes for non-USA orders, as requested.

You listed "Refund and cancellation policy" and "Refund policy" separately —
they read as the same document, so I built one page covering both. Say the word
if you want them split.

**Action needed:** these are drafted from the facts in your own FAQ (14-day
returns on unopened sealed product, 1–2 business day processing, international
shipping to select countries). Read them before launch and confirm the specifics
match how you actually operate — especially the refund window and the 5–10
business day refund timing.

## 9. "Contact" → "Contact Us"

Updated in the header nav, mobile menu, and footer.

---

## Not changed

Layout, colours, typography, hero, video, cart mechanics and checkout flow are
untouched.

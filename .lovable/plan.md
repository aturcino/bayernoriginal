## Goal

Reposition the brand detail page from "mini-catalog" to "editorial maker profile with light product reference." Move the full product catalog browsing experience to `/products` (filterable by maker), keeping the brand page focused on story and a single primary CTA.

## What changes on the brand page (`/brands/:slug`)

**Remove:** The full product grid (2/3/4-column `ProductCard` layout, ~155–178).

**Replace with:** A compact "What they make" strip — a single horizontal row of 3–6 small product thumbnails (square, ~80–96px), each captioned with the product name only. No price, no description, no card chrome, no animation cascade.

- Strip header: small label "What they make · 12 products" (count from `brandProducts.length`).
- Each thumbnail links to `/products?brand={slug}` (the filtered catalog), not to the product itself — there is no product detail page, and routing to the same brand page would be pointless.
- Overflow handled with horizontal scroll on mobile, simple wrap on desktop.
- Below the strip: a quiet text link "Browse all products from {brand.name} →" pointing to `/products?brand={slug}`.
- If the maker has 0 products: hide the strip entirely (no empty state).

**Keep:** Hero image, back link, logo, name, region, description, story, category chips, "Visit maker" button (still the single dominant CTA).

## What changes on `/products`

Add a `?brand=<slug>` URL filter (mirrors the existing `?region=` pattern on `/makers`):
- When present, filter the product grid to that brand and show a small dismissible chip at the top: "Showing products by {brand.name} ×".
- The existing `useProducts({ brandSlug })` hook already supports this — only the page-level wiring is needed.

## What does NOT change

- `/products` page itself (still the full catalog).
- `ProductCard` component (still used on `/products` and homepage).
- Product → brand link behavior on cards (unchanged: still routes to `/brands/<slug>`).
- Database, types, hooks API.

## Files to edit

- `src/pages/BrandDetail.tsx` — replace product grid with thumbnail strip + link.
- `src/pages/Products.tsx` — read `?brand=` query param, apply filter, render active-filter chip.
- (Optional) extract the new strip as `src/components/brands/MakerProductStrip.tsx` for reuse.

## Why this matches the brand

- Preserves editorial identity (memory: "calm, confident, authentic storytelling") — the page reads as a profile, not a shop.
- Single conversion target ("Visit maker") is no longer diluted by a 4-up product wall.
- Products still earn a presence (proof the maker exists and makes real things) but at editorial weight, not catalog weight.
- Centralizing browsing on `/products` keeps the catalog experience consistent and filterable across all makers.

## Out of scope

- No product detail pages.
- No changes to the homepage product section.
- No image regeneration or new photography.
## Context

The homepage currently has **two sections both titled "Featured Makers"**:

1. **`FeaturedProducts`** (top, the one in your screenshot) — renders `ProductCard`s, so it shows product packshots and product descriptions despite the "Makers" title and "Visit maker →" CTA. This is the visual mismatch.
2. **`FeaturedBrands`** (further down) — already renders brand `cover_image_url`s correctly, but uses the identical title.

We'll convert the top section into a proper Maker showcase and remove the duplicate further down.

## Changes

### 1. Convert the top "Featured Makers" section to use maker imagery

Rewrite `src/components/home/FeaturedProducts.tsx` (rename file to `FeaturedMakers.tsx` for clarity) so it:

- Uses `useFeaturedBrands()` instead of `useFeaturedProducts()`.
- Renders an editorial maker card built around `brand.cover_image_url`:
  - 4:5 image (mobile) / 4:3 (desktop), full-bleed, `object-cover`, subtle hover zoom.
  - Below the image: small region label, brand name in Fraunces (h3), 2-line brand description (`description_en` / `description_de`).
  - No "Visit maker →" CTA on the card (per memory rule — that CTA belongs on the brand detail page). Whole card links to `/brands/<slug>`.
- Falls back to a clean solid color tile with the brand logo (or B+O monogram) when `cover_image_url` is missing — never a product photo.
- Keeps the 3-up desktop / 2-up mobile grid and the existing "View all" link, pointing to `/brands` instead of `/products`.

### 2. Remove the duplicate `FeaturedBrands` section

In `src/pages/Index.tsx`, remove the second `<FeaturedBrands />` render so the page no longer has two identically-titled sections. Keep `FeaturedBrands.tsx` in the repo for now (unused) in case we want to repurpose it.

### 3. Keep product discovery on the homepage

To avoid losing product surface area, add a single new section **"From the catalog"** (`featured.products.title`) lower on the page — between Journal and Newsletter — using the existing `ProductCard` component and `useFeaturedProducts(6)`. This section is honestly labelled as products, not makers.

### 4. Editorial guardrails for cover images

Add a short note to `mem://style/featured-makers-imagery` documenting the rule: cover images for makers must be workshop / atelier / maker-portrait shots, never product packshots. Future brand uploads in the admin should follow this.

## Files touched

```text
src/components/home/FeaturedMakers.tsx   (new — replaces FeaturedProducts.tsx)
src/components/home/FeaturedProducts.tsx (delete)
src/pages/Index.tsx                       (swap import, remove duplicate FeaturedBrands, add catalog section)
src/contexts/LanguageContext.tsx          (add 'featured.products.title' + subtitle keys EN/DE; tweak featured.subtitle wording for makers)
mem://style/featured-makers-imagery       (new memory rule)
```

## Out of scope

- Auditing or replacing the actual `cover_image_url` values in the database. Several featured brands today have packshot-style covers; that's a separate data/editorial pass. The new card will display whatever is stored — once you upload proper workshop images via the admin, the section will look editorial automatically.

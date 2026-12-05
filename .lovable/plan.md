# BayernOriginal — rethought: "One page, 32 makers, all real"

## The honest diagnosis
- The site is small: 32 visible makers, 4 categories (Beauty & Care is empty), no products.
- 22 of 31 cover photos are generated illustrations; only 10 makers have a real logo. That is the biggest trust problem, bigger than any layout.
- Region data is messy (27 different region values for 32 makers), so the region filter feels random.
- Three page types (home, list, maker page) repeat each other: home is a mini version of the list.

## The new concept
One idea: **"Who makes it in Bavaria — and where."** A visitor should understand the site in 3 seconds, find a maker in 10, and trust what they see.

```text
HOME = THE DIRECTORY
┌──────────────────────────────────────────────┐
│ BayernOriginal              [Suchen…]  DE/EN │
├──────────────────────────────────────────────┤
│ 32 Macher aus Bayern. Persönlich ausgewählt. │  one line, no hero
│ [Alle] [Essen & Trinken] [Tracht] [Wohnen]   │  chips, sticky
│ Oberbayern · Schwaben · Franken · Niederb.   │  5–7 clean regions
├──────────────────────────────────────────────┤
│ ▢ ▢ ▢ ▢   maker cards: real photo or a clean │
│ ▢ ▢ ▢ ▢   typographic card (name + town)     │
├──────────────────────────────────────────────┤
│ small map of Bavaria with a dot per town     │
│ "Kennen Sie einen Macher?" → mailto link     │
└──────────────────────────────────────────────┘
```

### What changes
1. **Home becomes the directory.** `/` shows all makers with filters; `/makers` redirects to `/` (keeps category/region links working). One page to maintain, one page to rank.
2. **Instant search** over maker name, town and category, in the header.
3. **Only categories that have makers are shown.** Beauty & Care hides automatically until it has makers.
4. **Clean regions:** map every maker to one of the Bavarian administrative regions (Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken, Schwaben). Filter only by these.
5. **Honest cards instead of fake photos:** generated covers come off. Makers without a real photo get a calm typographic card (Fraunces name, town, category, Bavarian blue rule). Real photos stand out instead of being diluted.
6. **Small Bavaria map** under the grid with one dot per town (reuses the existing map library), clicking a dot opens the maker. Makes "from Bavaria" visible at a glance.
7. **Maker page tightened:** photo (if real), name, town + region, 2–3 paragraphs, "Website des Machers" link, 3 makers from the same region. "Visit maker" returns because without products a maker page with no exit is a dead end; it is clearly labelled as leaving the site.
8. **One soft growth hook:** "Know a Bavarian maker? / Kennen Sie einen Macher?" mailto link to contact@bayernoriginal.de. No forms, no pricing.

### What stays
EN/DE parity, Bavarian blue + white, Fraunces/DM Sans, legal pages, cookie consent, PostHog, admin area, search-readable pages per maker, all old URLs redirecting.

## Build order
1. Normalize regions in the data and remove generated cover images (files kept, only unlinked).
2. Typographic fallback card.
3. Merge home and maker list; search; auto-hiding categories; region chips.
4. Bavaria map section.
5. Maker page tightening + "Visit maker" link + same-region makers.
6. Redirects, sitemap, search-readable text, check both languages and mobile.

## Technical details
- Migration: add `admin_region` (enum-like text with check of 7 values) to `brands`, expose in `brands_public`, backfill from town; set `cover_image_url = null` where it points to `/makers/` generated assets.
- `Index.tsx` absorbs `Brands.tsx` logic; URL params `category`, `sub`, `region`, `q`; `/makers` → `<Navigate to="/" + search>`; AGENTS.md rule "/makers canonical" is replaced by "/ is the directory".
- Map: react-leaflet with town coordinates added as `lat/lng` on brands (filled once, verified per town); pins only where coordinates exist.
- Reintroducing the outbound link reverses the "no shop buttons" rule: label is "Website" (not shop), tracked as `maker_website_click`; memory site-scope updated accordingly.
- Prerender plugin + sitemap updated for `/` as the directory.

## Open decisions for you
- Remove generated cover photos (recommended) or keep them until real ones arrive?
- Bring back a plain "Website des Machers" link on maker pages?

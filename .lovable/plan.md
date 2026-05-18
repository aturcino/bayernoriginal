# Destinations & Makers — unification plan

This touches data, routing, navigation, and several pages. Worth aligning before I build, because step 5 (taxonomy) is destructive and propagates everywhere.

## 1. Region taxonomy (foundational — do this first)

Standardise on 6 regions, used everywhere (homepage cards, /destinations sections, /makers filter, brand badges, destination filter):

1. Oberbayern
2. Chiemgau
3. Allgäu
4. Franken
5. Bayerischer Wald
6. Garmisch & Zugspitze

**Data migration:**
- Add a `region_key` enum-like text column to `brands` and to `destinations` (kept alongside existing free-text `region` so display labels like "Munich" still work on detail pages).
- Backfill mapping for current data:
  - Munich, Hofbräu, Elly Seidl, Herrmannsdorfer, Pureposition, Lantenhammer, Schliersee, Tegernsee, Starnberger See, Walchensee, Mittenwald-area → **Oberbayern**
  - Chiemsee, Ruhpolding, Berchtesgaden, Camba Bavaria (Seeon-Seebruck) → **Chiemgau**
  - Allgäu, Baldauf, Oberstdorf, Lindau, Füssen → **Allgäu**
  - Nuremberg, Lebkuchen Schmidt, Würzburg, Volkach, Bamberg, Rothenburg, Dinkelsbühl → **Franken**
  - Regensburg, Händlmaier, BayerwaldHofladen, Passau, Ingolstadt → **Bayerischer Wald** (Regensburg/Ingolstadt are borderline — flagging; alternative is to add a 7th "Ostbayern" region)
  - Garmisch-Partenkirchen, Mittenwald → **Garmisch & Zugspitze**
  - Bavaria-wide / unclear (Alpenclassics, Maisel & Friends, Riedenburger, LOWA, sigikid Mistelbach, Imkerei Schad Gundelfingen, Gewürze Lodner Lauingen) → best-fit by town; will list edge cases for your review post-migration.
- Replace the 5 destination categories with the 6 regions (or remap existing categories: Major Cities → Oberbayern, Franconian Wine Towns → Franken, Alpine Towns → Garmisch & Zugspitze, Historic Cities → split, Lake Destinations → Chiemgau/Oberbayern by location).

> ⚠️ Note: "Major Cities" included Munich + Nuremberg + Augsburg, which now split across Oberbayern/Franken/Allgäu. Confirm you're OK losing the "cities" grouping in favour of geography.

## 2. Routing

- No `/makers` route exists today — the makers page is `/brands`. Two options:
  - **(A)** Add `/makers` as the canonical route, redirect `/brands` → `/makers`.
  - **(B)** Keep `/brands` internally, but accept `/makers?region=...` as alias.
- Either way: `Brands.tsx` gets a `?region=<key>` query filter + a row of 6 region pills at the top.

## 3. Homepage "Makers by Region" cards

Rebuild card list with the 6 regions. Each card links to `/makers?region=<key>` (not `/destinations`). Each card shows 2–3 sample maker thumbnails pulled live.

## 4. /destinations page

- Hero subtitle → "Discover the places — and the makers who call them home."
- Remove "Show Map" button + the `DestinationMap` block (not interactive with makers). Replace with text link "Browse makers by region →" to `/makers`.
- Remove the round green icon next to each section header. Keep serif heading + description.
- Section headers reorganised by the 6 regions.
- Each destination card gets a "Makers from this area" strip: up to 3 brand logos + "{N} makers from here →" linking to `/makers?region=<key>`. Empty state: "Be the first maker from here →" → `/for-brands`.

## 5. Navigation

Keep header label "Regions" but point it to a new combined page at `/regions` with a two-tab layout:
- **Makers by Region** (default) — the 6-region grid, identical to homepage section
- **Destinations** — the existing `/destinations` content

`/destinations` stays accessible (for SEO + existing deep links) and renders the same content as the Destinations tab.

## Technical summary

- Migration: add `region_key text` to `brands`, `destinations`; backfill; add CHECK-style validation trigger restricting to the 6 values.
- New hook: `useBrandsByRegion(regionKey)` and `useDestinationMakers(destinationSlug)` (join via region_key for now; later can become explicit linking table).
- `src/data/regions.ts` — single source of truth for the 6 regions (key, en, de, description, optional image).
- `Brands.tsx` — read `?region=` from URL, render filter pills, filter list.
- `Destinations.tsx` — group by region_key instead of category_id; remove map; new subtitle; add maker strip per card.
- New `Regions.tsx` page with tabs; route `/regions`.
- Header nav: "Regions" → `/regions`.
- Homepage "Makers by Region" cards rebuilt against `src/data/regions.ts`.

## Open questions

1. **Regensburg / Ingolstadt / Passau** don't naturally fit "Bayerischer Wald". Add a 7th region **Ostbayern** instead?
2. **Augsburg** is currently "Swabia" — fits Allgäu loosely but isn't an Alpine town. Keep in Allgäu or drop from grouping?
3. Should `/brands` redirect to `/makers`, or keep `/brands` as the canonical URL and just add `?region=` support? (SEO impact either way.)

Reply with answers to 1–3 (or "use your judgment") and I'll execute the full plan in one pass.

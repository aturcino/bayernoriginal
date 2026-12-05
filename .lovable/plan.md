# BayernOriginal — rethought: "One page, 32 makers, all real"

## The honest diagnosis
- The site is small: 32 visible makers, 4 categories (Beauty & Care is empty), no products.
- 22 of 31 cover photos are generated illustrations; only 10 makers have a real logo. Dropping photos entirely removes that debate.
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
│ ▢ ▢ ▢ ▢   maker cards: logo + name + town +  │
│ ▢ ▢ ▢ ▢   short description, plain white     │
├──────────────────────────────────────────────┤
│ "Kennen Sie einen Macher?" → mailto link     │
└──────────────────────────────────────────────┘
```

### What changes
1. **Home becomes the directory.** `/` shows all makers with filters; `/makers` redirects to `/` (keeps category/region links working). One page to maintain, one page to rank.
2. **Instant search** over maker name, town and category, in the header.
3. **Only categories that have makers are shown.** Beauty & Care hides automatically until it has makers.
4. **Clean regions:** map every maker to one of the Bavarian administrative regions (Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken, Schwaben). Filter only by these.
5. **Logo + description only, no photos anywhere:** every card is plain white with the maker's logo (or a clean name wordmark in Fraunces when no logo exists), name, town and a 2-line description. No cover images, no backgrounds, so no question about real vs. generated photos.
6. **No maker pages:** each card links straight to the maker's website (opens in a new tab, marked with a small ↗). Old `/brands/<name>` links redirect to the directory, filtered to that maker.
7. **One soft growth hook:** "Know a Bavarian maker? / Kennen Sie einen Macher?" mailto link to contact@bayernoriginal.de. No forms, no pricing.

### What stays
EN/DE parity, Bavarian blue + white, Fraunces/DM Sans, legal pages, cookie consent, PostHog, admin area, search-readable pages per maker, all old URLs redirecting.

## Build order
1. Normalize regions in the data.
2. New logo-and-description card with wordmark fallback for makers without a logo.
3. Merge home and maker list; search; auto-hiding categories; region chips.
4. Remove maker pages; cards link out; redirects for old maker URLs.
5. Redirects, sitemap, search-readable text, check both languages and mobile.

## Technical details
- Migration: add `admin_region` (enum-like text with check of 7 values) to `brands`, expose in `brands_public`, backfill from town. Cover images stay in the data but are no longer rendered on public pages.
- `Index.tsx` absorbs `Brands.tsx` logic; URL params `category`, `sub`, `region`, `q`; `/makers` → `<Navigate to="/" + search>`; AGENTS.md rule "/makers canonical" is replaced by "/ is the directory".
- Maker detail route removed; `/brands/:slug` and `/go/*` → `/?q=<maker name>`. Card click tracked as `maker_website_click`. Makers without a website URL show without a link. AGENTS.md and site-scope memory updated (no maker pages, outbound website links allowed).
- Search-readable text: one prerendered directory page listing all makers with descriptions; sitemap shrinks to home + legal pages.
- Prerender plugin + sitemap updated for `/` as the directory.

## Trade-off accepted
Fewer pages for Google to find (1 instead of ~32), in exchange for a much simpler site.

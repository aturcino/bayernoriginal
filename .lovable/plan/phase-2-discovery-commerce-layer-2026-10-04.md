# Phase 2: Discovery & Commerce Layer

Builds on Phase 1 without rebuilding navigation, analytics, /gifts, /for-business or /apply.

## Current data (drives what gets built)
- 66 active products from 16 makers. Every product has a price, image, maker and shop link.
- Products by category: Food 46, Kids 6, Home 4, Fashion 2, Beauty 1. There are no Craft or Outdoor products yet.
- No product or maker is tagged Handmade, Sustainable or similar, and none are linked to a specific town.
- Because of this, sections that would be empty stay hidden until real data is added. Nothing is invented.

## What visitors get
1. **Product pages `/products/:slug`:** large image, name, maker, price, badges and a "Shop at Maker →" button that stays visible on phones.
   - Sections: "Why we like it" (only when written), "About the maker", "More from this maker", "You might also like" and "Explore the region".
   - Breadcrumbs, product schema and a social preview image.
   - Product cards' image and name now open this page. The maker name still opens the maker page.
2. **/gifts upgrade:** new subheadline. On phones the filters move into a slide-out panel. Sorting by Featured, Newest or A–Z. Curated collection tiles below the filters.
3. **Collections `/collections/:slug`:** only collections with at least 4 real products get a page. Initially:
   - Gifts Under €50 (57 products)
   - Premium Bavaria (€100+, 8 products)
   - Bavarian Food Gifts (46)
   - Gifts for Children (6)
   - Bavarian Craft and For International Guests appear automatically once products are tagged.
   - Each page has its own title, intro, breadcrumbs and "Explore Collection →" links.
4. **Maker pages (reordered, story kept):** hero, then "Why we selected them" (only facts backed by data), From the workshop, The story, Location (region plus the existing map if it has coordinates), Explore nearby (only explicitly linked places and makers from the same region) and More from this category.
5. **/makers filters:** category and region (only those with makers), characteristics and availability (only once data exists), plus sorting by Featured, Newest or A–Z.
6. **Homepage:** a new "Shop the BayernOriginal Selection" section with 8 featured products, placed after the Journal section. "Featured Makers" becomes "Meet the Makers" (4–6 cards with location, category and a short line), plus "Explore all makers →".
7. **Destination pages:** "Shop the Region", "Meet the Makers" and "More to Explore". These only use makers and products explicitly linked to that place, so nothing new shows until those links exist. The Tegernsee fix stays in place.
8. **Journal articles:** "Discover the Makers", "Shop the Story" and "Explore the Region" at the end. These only appear when the article is linked to makers, products or a place.
9. **Search:** results grouped into All, Makers, Products, Places and Journal tabs, with a type label on every result (e.g. "Product · Pureposition"). Product results open the new product pages.
10. **Labels:** a "BayernOriginal Pick" editorial label that you set by hand and that is never tied to payment. There's also room for a "Partner link" / "Werbung" note per product, shown only when you mark that relationship.
11. **Broken links:** products without a valid shop link show "Discover Maker" instead of "Shop at Maker", and are flagged in the admin report.
12. **Admin "Commercial" report:**
    - Most viewed and most clicked products and makers, from the click log.
    - A data-quality list: missing descriptions, invalid links and duplicate names.
    - View counts start from now, since first-party views were not recorded before.

## Not included
Cart, checkout, payments, subscriptions, affiliate APIs, reviews, ratings and accounts. There is also no editing screen for the new links between products, makers, places and articles; for now I set those for you on request.

## Technical details
- Migration (additive, all nullable or defaulted):
  - products: `short_description_en/de`, `why_we_like_en/de`, `tags text[]`, `subcategory`, `destination_id`, `town`, `is_editors_pick`, `commercial_disclosure` (none/partner/ad), `link_status`.
  - brands: `town`, `destination_id`, `is_editors_pick`, `availability text[]`.
  - New join tables: `article_brands`, `article_products` and `article_destinations` (public read, admin write).
  - New `collections` table (slug, bilingual name/description/intro/SEO, hero image, rule JSON for price/category/tag, featured flag, active flag) and `collection_products` for manual picks.
  - New `content_views` table (anonymous insert, admin read) for first-party product, maker and collection views. It stores no personal data.
  - Update `brands_public` with the new public columns. Grant access before enabling row-level security on every new table.
- Seed the four viable collections through data inserts. Add categories Craft and Outdoor without assigning any products.
- Reusable components in `src/components/discovery/`: `ProductRecommendation`, `RelatedProducts`, `MakerRecommendation`, `RelatedMakers`, `ShopTheStory`, `ExploreTheRegion`, `CollectionTile`.
- Analytics: add collection_view, product_click, related_product_click, related_maker_click, destination_product_click, journal_product_click, journal_maker_click and search_result_click (with source_type, position and ids) to the typed taxonomy. Reuse the existing search events.
- Lazy-load images below the fold and add `sizes` and `decoding="async"` on cards.
- Update the sitemap with product and collection URLs, and record the new rules in AGENTS.md.

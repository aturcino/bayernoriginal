# Rebuild: simplified BayernOriginal (makers only)

## Goal
A calm, simple site that shows only producers and brands from Bavaria. Visitors browse makers by category and open a maker page. Maker pages show no products and no shop button.

## What stays
- Home page: short intro, category tiles, selected makers
- Maker list (/makers) with category and region filters
- Maker pages (/brands/:slug) with logo, photo, story and location
- Legal pages (imprint, privacy), cookie consent, EN/DE toggle
- Admin area for makers, products and the maker pipeline

## What goes away (redirected, not broken)
- Places/destinations, Journal, seasonal and Munich guides, search, collections, all product pages and lists, shop buttons, FAQ
- Business pages: /for-business, /firmenpraesente, /business-gifts, contact and apply forms, partner pricing
- Old URLs redirect to /makers, the matching maker page or the home page, so Google links keep working
- Stored data (articles, places, enquiries) stays in the database and is only hidden, so nothing is lost

## Categories
1. Food & drink (Essen & Trinken)
2. Tracht & fashion (Tracht & Mode)
3. Beauty & care (Schönheit & Pflege)
4. Home & craft (Wohnen & Handwerk), with Kids (Kinder) as a subcategory

Existing makers move as follows: Food goes to Food & drink; Fashion goes to Tracht & fashion; Beauty goes to Beauty & care; Home, Craft and Kids go to Home & craft (Kids as a subcategory). Gifts and Outdoor are removed; outdoor shoe makers (LOWA, Meindl) go to Tracht & fashion.

## Bavaria only
Only makers with a confirmed Bavarian town appear. Makers without one are hidden until checked.

## Build order
1. Restructure the categories and reassign makers and products
2. New simplified navigation, header and footer
3. Rebuilt home page, maker list and maker page
4. Remove old pages and add redirects
5. Update the sitemap, search-readable page text and analytics events
6. Check both languages in the preview

## Technical details
- Migration: rename and relabel `categories` rows (food, fashion→tracht, beauty, home→home-craft); remap `brand_categories` from kids/craft/gifts/outdoor (products data kept untouched, just no longer shown); delete the empty gifts/outdoor rows after remapping.
- App.tsx: drop removed routes and add `<Navigate>` redirects; delete their page components and orphaned components (NextSteps uses, seasonal guides, search).
- Keep `brands_public`. Remove ProductCard usage, product routes and shop CTAs/ExternalShopDisclosure from public pages; `/go/*` redirects to the maker page.
- Filter public maker queries to rows with non-null `town`.
- Update `scripts/prerender-plugin.ts`, sitemap, footer, MCP server (remove destinations/journal tools), and AGENTS.md rules for removed features.
- Edge function `notify-maker-submission` stays deployed but unused.

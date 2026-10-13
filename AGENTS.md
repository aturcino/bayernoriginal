# Project Architecture Rules

- Reuse `BreadcrumbJsonLd` for page breadcrumb schema so all structured URLs stay on the canonical `www.bayernoriginal.de` domain.
- Reuse `NextSteps` for contextual internal journeys on detail pages so recommendations remain consistent and data-backed.
- Keep `/makers` as the canonical maker-listing route while maker detail routes remain under `/brands/:slug`.
- Do not emit hreflang until English and German have distinct, crawlable URLs; the current language toggle shares each route.
- Use the typed `trackEvent` taxonomy for GA4 interactions; it enforces analytics consent and excludes private data.
- Reuse `ExternalShopDisclosure` beside maker-shop links so external purchasing is labelled consistently without asserting an affiliate relationship.
- Store Journal series and paid-partnership status as explicit article fields; never infer sponsorship from a maker, category, link, or subscription tier.
- Keep seasonal guide curation in `seasonalGuides.ts` so routes, Journal discovery, and content selections share one bilingual source of truth.
- Keep seasonal guide filters in `type`, `category`, and `region` URL parameters so filtered views remain bookmarkable and shareable.
- Keep `/firmenpraesente` as the canonical corporate-gifting route (`/business-gifts` redirects); enquiries carry an admin-only status workflow and alert via `notify-maker-submission` (kind `gift`).
- Keep corporate gift enquiries as a quote-request form stored in the backend; no checkout or payment handling, since BayernOriginal never sells or ships products itself.

- Route every external maker/product shop link through `goPath()` → `/go/:maker/:product?`; it resolves destinations only from stored data (no open redirect) and records first-party clicks.
- Keep `/for-business` as the canonical business landing route; `/for-brands` redirects to it.
- Reuse `ProductCard` for product grids; its image/name link to the maker page and only the "Shop at Maker" button leaves the site.
- Define product collections as rows in `collections` (rule JSON + manual picks) and resolve them with `collectionProducts()`; a collection gets a page and sitemap entry only with at least `MIN_COLLECTION_PRODUCTS` real products.
- Build discovery modules (related makers/products, Shop the Story, Explore the Region) from explicit relationships only (`destination_id`, article join tables, shared category/region_key); a maker counts as "in" a destination only via `destination_id` or an exact town match, never by proximity or loose text.
- Product cards and product pages show "Shop at Maker" only when `productShopUrl()` finds a valid URL; otherwise they fall back to the maker page.
- Keep first-party content views in `content_views` (anonymous, no personal data) for the admin Commercial report alongside `outbound_clicks`.
- Keep maker curation (scores, exclusions, QC, notes) in admin-only `maker_candidates` with logic in `makerScoring.ts`; scores never reach public pages.
- Editorial selection (`brands.editorial_selected`) is independent of `partner_plan`; payment never sets or removes selection.
- Origin labels show publicly only with a verification note; `brands_public` nulls the label otherwise.
- Admin alerts for new maker applications/suggestions go through the `notify-maker-submission` function, which reloads the stored row server-side and sends only to a fixed address; the browser never picks recipients.
- Keep the public MCP server (src/lib/mcp) read-only over anon-visible data (brands_public, active products, published places/stories); never use a service-role client there.
- Resolve destination makers only through `makersForDestination()` (explicit link or exact town); region makers appear only as a labelled link to `/makers?region=`, never as a fallback list, so unrelated places never share makers.
- General business enquiries (`/for-business/contact`) are listed read-only at `/admin/enquiries` and alert via `notify-maker-submission` (kind `business`).
- Per-route crawler HTML is generated at build time by `scripts/prerender-plugin.ts` (titles, descriptions, text snapshot inside #root); add new public routes there and to the sitemap so search engines see them.

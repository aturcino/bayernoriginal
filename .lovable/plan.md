# Conversion and SEO improvement pass

## Goal
Make the first visit easier to navigate, connect detail pages to relevant next steps, and strengthen page-level search signals without changing BayernOriginal’s editorial identity, bilingual toggle, routes, or data model.

## Homepage discovery
- Refine the hero actions into three clear paths: discover makers, explore destinations, and browse Bavarian products/gifts.
- Add a compact “Start here” band immediately after the hero with three editorial links: Food & Drink, Craft & Design, and Places to Visit.
- Build the links from current category data and existing routes so unavailable categories never create dead links.
- Reuse existing maker, destination, and product imagery plus the current typography, color tokens, spacing, and button styles.

## Detail-page journeys
- Add a reusable next-step section for detail pages using existing, published content only.
- On maker pages, prioritize same-region makers, the maker’s product category, matching products, and available Journal content; omit empty options.
- On destination pages, keep the strong existing maker, story, and nearby-place sections, then present their most useful next steps in one consistent closing area.
- Change external commerce labels to “Visit [maker] shop” / “[Maker]-Shop besuchen” everywhere on maker pages, preserving the current tracked URL and `nofollow` behavior.
- Use language-specific article slugs for all related Journal links.

## SEO and accessibility
- Correct the makers listing canonical from `/brands` to its actual canonical route `/makers`, and strengthen its bilingual title/description.
- Add accurate BreadcrumbList structured data to maker listing, destination listing/category/detail pages, and other detail views where current data supports it.
- Keep Article and Organization schema, but align breadcrumb URLs with `/makers` and use the custom domain consistently.
- Keep one H1 per rendered page, add no invalid hreflang, preserve localized metadata, and give icon/search/filter controls explicit accessible labels.
- Remove invalid same-URL hreflang output from the sitemap generator so future builds do not restore misleading annotations.
- Add the public FAQ route to the sitemap.

## Technical details
- Create small reusable presentation components for the homepage discovery band and detail-page next steps.
- Use existing hooks (`useCategories`, `useBrands`, `useDestinations`, `useJournalArticles`) and semantic design tokens only; no schema changes or third-party services.
- Keep `/makers` as the canonical listing while retaining `/brands/:slug` for maker detail pages.
- Verify the affected desktop and mobile views, navigation targets, metadata, structured data, and build diagnostics.

## Content limitations
- Relevance is limited to currently available category, region, product, destination, and article relationships. Sections will hide unavailable links rather than invent associations.
- The English/German toggle shares URLs, so valid URL-level hreflang cannot be added without locale-specific routes.
- Social crawlers still receive static sitewide metadata on this client-rendered app; page-specific Helmet metadata is available to JavaScript-capable crawlers.

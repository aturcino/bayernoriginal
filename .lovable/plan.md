# Header Search and Analytics Optimization

## What will change

- Turn the existing header search into a compact bilingual form that submits to a shareable `/search?q=` route.
- Add a focused search-results page using the existing public maker, product, destination, and journal hooks.
- Group matching results by content type, use localized titles/descriptions and existing detail routes, and provide accessible loading, result-count, and empty states.
- Support Enter to submit, Escape to close, focus restoration, and bilingual labels without duplicating maker/product filter pages.
- Add a typed, consent-gated GA4 event helper while leaving the existing pageview tracker unchanged.
- Track only the requested meaningful actions: homepage discovery cards, hero CTAs, search submit/result click, external maker-shop clicks, newsletter success, and related next-step clicks.
- Add lightweight `data-analytics-*` attributes and an event-taxonomy comment for future components.
- Add `/search` to routing and the sitemap, with query-specific search pages marked `noindex` to avoid indexing thin result combinations.

## Event taxonomy

- `discovery_select`: `surface`, `content_type`, `content_id`, `destination_path`
- `search_submit`: `search_term`, `results_count`
- `search_result_select`: `search_term`, `content_type`, `content_id`, `position`, `destination_path`
- `maker_shop_select`: `maker_slug`, `maker_name`, `surface`
- `newsletter_signup`: `surface`
- `next_step_select`: `source_type`, `source_id`, `content_type`, `content_id`, `destination_path`

No event will include email addresses or private records. The shared helper will silently skip tracking unless analytics consent is granted and GA4 is initialized.

## Technical details

- Reuse current data hooks and localized slug handling; perform simple normalized client-side matching across relevant public fields.
- Keep `/products` and `/makers` dedicated filtering experiences unchanged.
- Pass contextual tracking metadata into the reusable `NextSteps` component rather than inferring it from visible text.
- Preserve GA4 initialization and SPA pageview behavior to prevent duplicate pageviews.
- Verify type checks, production build status, direct/bookmarked search URLs, keyboard interactions, bilingual states, and consent behavior before and after acceptance.

## Scope limit

- Search covers content already returned by the existing public hooks. It will not add fuzzy-search infrastructure, ranking services, typo correction, or private/admin content.

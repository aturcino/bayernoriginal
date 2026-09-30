# Project Architecture Rules

- Reuse `BreadcrumbJsonLd` for page breadcrumb schema so all structured URLs stay on the canonical `www.bayernoriginal.de` domain.
- Reuse `NextSteps` for contextual internal journeys on detail pages so recommendations remain consistent and data-backed.
- Keep `/makers` as the canonical maker-listing route while maker detail routes remain under `/brands/:slug`.
- Do not emit hreflang until English and German have distinct, crawlable URLs; the current language toggle shares each route.
- Use the typed `trackEvent` taxonomy for GA4 interactions; it enforces analytics consent and excludes private data.
- Reuse `ExternalShopDisclosure` beside maker-shop links so external purchasing is labelled consistently without asserting an affiliate relationship.
- Store Journal series and paid-partnership status as explicit article fields; never infer sponsorship from a maker, category, link, or subscription tier.
- Keep seasonal guide curation in `seasonalGuides.ts` so routes, Journal discovery, and content selections share one bilingual source of truth.
- Keep seasonal guide filters in `type`, `category`, and `region` URL parameters so filtered views remain bookmarkable and shareable.- Route seasonal AI recommendations through the `recommend-seasonal` function; the client sends its loaded catalog and only renders IDs it can match, so the model can never surface invented items.

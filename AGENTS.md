# Project Architecture Rules

- Reuse `BreadcrumbJsonLd` for page breadcrumb schema so all structured URLs stay on the canonical `www.bayernoriginal.de` domain.
- Keep `/makers` as the canonical maker-listing route while maker detail routes remain under `/brands/:slug`.
- Use the typed `trackEvent` taxonomy for GA4 interactions; it enforces analytics consent and excludes private data.

- Keep maker curation (scores, exclusions, QC, notes) in admin-only `maker_candidates` with logic in `makerScoring.ts`; scores never reach public pages.
- Editorial selection (`brands.editorial_selected`) is independent of `partner_plan`; payment never sets or removes selection.
- Origin labels show publicly only with a verification note; `brands_public` nulls the label otherwise.
- Admin alerts for new maker applications/suggestions go through the `notify-maker-submission` function, which reloads the stored row server-side and sends only to a fixed address; the browser never picks recipients.
- Public site is makers-only (home, /makers, /brands/:slug, legal); removed sections redirect in App.tsx so old links never 404.
- Public maker categories live in `src/lib/makerCategories.ts` (food, tracht, beauty, home-craft; kids is a subcategory of home-craft) so nav, filters and cards share one list.
- Public maker queries require a non-null `town` so only makers with a confirmed Bavarian location appear.
- Maker pages show no products or shop/outbound buttons; `/go/*` redirects to the maker page.
- Crawler HTML per route comes from `scripts/prerender-plugin.ts`; keep it and `public/sitemap.xml` in sync with public routes.
- The public MCP server (src/lib/mcp) is read-only over anon-visible maker data; never use a service-role client there.

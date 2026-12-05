# Project Architecture Rules

- Reuse `BreadcrumbJsonLd` for page breadcrumb schema so all structured URLs stay on the canonical `www.bayernoriginal.de` domain.
- `/` is the only maker directory (filters/search in URL params); `/makers`, `/brands/*` and `/go/*` redirect there so old links never 404.
- Use the typed `trackEvent` taxonomy for GA4 interactions; it enforces analytics consent and excludes private data.

- Keep maker curation (scores, exclusions, QC, notes) in admin-only `maker_candidates` with logic in `makerScoring.ts`; scores never reach public pages.
- Editorial selection (`brands.editorial_selected`) is independent of `partner_plan`; payment never sets or removes selection.
- Origin labels show publicly only with a verification note; `brands_public` nulls the label otherwise.
- Admin alerts for new maker applications/suggestions go through the `notify-maker-submission` function, which reloads the stored row server-side and sends only to a fixed address; the browser never picks recipients.
- Public site is one directory page plus legal pages; no maker detail pages — cards link straight to the maker website (tracked `maker_website_click`).
- Public maker categories live in `src/lib/makerCategories.ts` (food, tracht, beauty, home-craft; kids is a subcategory of home-craft) so nav, filters and cards share one list.
- Public maker queries require a non-null `town` so only makers with a confirmed Bavarian location appear.
- Public maker cards show only logo (or name wordmark), name, town/region and description; cover images are never rendered publicly.
- Region filtering uses `brands.admin_region` (7 Regierungsbezirke, `src/lib/adminRegions.ts`), not legacy `region_key`.
- Sitemap is static in `scripts/generate-sitemap.ts` (runs predev/prebuild and overwrites public/sitemap.xml).
- Crawler HTML per route comes from `scripts/prerender-plugin.ts`; keep it and `public/sitemap.xml` in sync with public routes.
- The public MCP server (src/lib/mcp) is read-only over anon-visible maker data; never use a service-role client there.
- Maker enrichment runs one record per authenticated admin-only edge request; preserve existing values, use official-site evidence for links, reject private fetch targets, and store validated logos under brand-assets/maker-logos to avoid hotlinks.
- Directory JSON-LD comes from `src/lib/structuredData.ts`, shared by the page (filter/language-aware) and the prerender plugin (static HTML for non-JS AI crawlers); it uses relative imports so the build plugin can load it.

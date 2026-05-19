## Prerender top routes for social, Bing & LLMs

### Why this is needed

The project is a Vite + React SPA. The shipped HTML is essentially:

```html
<head>…static meta from index.html…</head>
<body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
```

- **Googlebot** executes JS → sees full content. Fine.
- **LinkedIn / Slack / WhatsApp / iMessage / Facebook crawlers** do NOT execute JS → only see the static `<head>` from `index.html`. Per-route titles, descriptions, og:images are invisible to them.
- **Bingbot** runs JS only partially / unreliably — many pages stay thin.
- **LLM crawlers** (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) mostly do NOT execute JS → see an empty page → can't cite BayernOriginal.

**Prerendering** = at build time, run a headless browser over each chosen URL, capture the fully-rendered HTML, and write it to disk as `dist/<route>/index.html`. The host then serves real HTML to every crawler — Googlebot still hydrates and runs the SPA on top.

### Approach: `react-snap` (post-build snapshot)

`react-snap` runs Puppeteer/Chromium after `vite build`, visits each route on a local static server, and writes the fully-rendered HTML next to the asset files. Pros: drop-in, no source refactor, works with `BrowserRouter`, no SSR plumbing. Cons: build is ~30–60s slower; needs Chromium in the build environment.

Alternative considered: **`vite-react-ssg`** (true SSG with data loaders) — cleaner output but requires refactoring every route into the SSG router. Overkill for 23 URLs.

### Routes to prerender (23 total)

| Group | Routes | Why |
|---|---|---|
| Core | `/`, `/brands`, `/journal`, `/destinations`, `/products`, `/about`, `/for-brands`, `/contact` | Highest-traffic entry points + most-shared on social |
| Top 10 brands | `/brands/<slug>` × 10 — chosen by `is_featured DESC, name ASC` from the `brands_public` view | These are the makers users link to |
| Top 10 journal articles | `/blog/<slug>` × 10 — `is_published=true ORDER BY published_at DESC` (currently only 3 articles exist, so all 3 + room to grow) | Long-tail SEO + LLM citations |

Excluded for now: `/brands/<slug>` for the 8 non-top brands, all destinations, category pages. Sitemap still lists them — Googlebot will index via JS execution; only social/LLM previews lag. Easy to extend later.

### Per-route meta (prereq for prerendering to be worth it)

Right now every route ships the SAME `<title>` and `<og:*>` from `index.html`. Prerendering would just bake the same generic meta into 23 files. So step 1 is per-route head with **`react-helmet-async`**:

- Add `HelmetProvider` to `src/main.tsx`
- Drop `<Helmet>` into route components: `Index`, `Brands`, `Journal`, `BrandDetail`, `JournalArticle`, `Destinations`, `DestinationDetail`, `About`, `ForBrands`, `Contact`, `Products`
- Each Helmet sets: `<title>`, `<meta name=description>`, canonical, `og:title`, `og:description`, `og:url`, `og:type`, plus appropriate JSON-LD (`Article` for journal, `Organization` for brand detail, `BreadcrumbList` everywhere relevant)
- Remove static `<link rel="canonical">` from `index.html` (otherwise duplicates)
- Leave sitewide `og:*` in `index.html` as fallback

### Build pipeline changes

1. Install `react-snap` and `react-helmet-async`.
2. Add `package.json` scripts:
   - `"postbuild": "react-snap"` (runs after `vite build`)
   - `"prerender:fetch": "bunx tsx scripts/fetch-prerender-routes.ts"` — queries Supabase for top brands + top articles, writes the URL list to `prerender-routes.json`
   - Chain: `prebuild` (sitemap) → `build` (vite) → `postbuild` (react-snap with routes from `prerender-routes.json`)
3. `package.json` `reactSnap` config:
   ```json
   "reactSnap": {
     "source": "dist",
     "include": ["/", "/brands", "/journal", "/destinations", "/products", "/about", "/for-brands", "/contact"],
     "puppeteerArgs": ["--no-sandbox", "--disable-setuid-sandbox"],
     "skipThirdPartyRequests": true,
     "inlineCss": false
   }
   ```
   The dynamic brand + article routes are appended at runtime by `scripts/fetch-prerender-routes.ts` mutating the include list (via a small wrapper script) before `react-snap` runs.
4. Add hydration guard in `src/main.tsx`:
   ```tsx
   const rootEl = document.getElementById("root")!
   if (rootEl.hasChildNodes()) {
     hydrateRoot(rootEl, <App />)
   } else {
     createRoot(rootEl).render(<App />)
   }
   ```
   So Googlebot doesn't see a flash and hydration re-uses the prerendered DOM.

### Output

After build, `dist/` contains:

```
dist/
  index.html              (homepage, full HTML)
  brands/index.html       (brands listing, full HTML)
  brands/sigikid/index.html
  brands/lowa/index.html
  …
  journal/index.html
  blog/<slug>/index.html
  about/index.html
  …
  assets/…                (JS/CSS chunks)
```

Lovable static hosting serves `brands/sigikid/index.html` directly when the URL is `/brands/sigikid` (standard static-host behavior). The existing SPA fallback continues to handle the long tail (non-prerendered routes).

⚠️ **One open risk**: I need to confirm Lovable hosting prefers nested `index.html` files over the SPA fallback. If it serves the root `index.html` for every deep path, prerendering produces correct files but the host never sends them. Quick way to verify: after first build, request `https://www.bayernoriginal.de/brands/sigikid` with `curl -A "facebookexternalhit/1.1"` and grep for the brand name. If not present, we'd need to switch to a `prerender.io`-style runtime middleware (requires server, which Lovable hosting doesn't provide) — at which point the realistic alternative is a Cloudflare Worker in front of the site, or migrating to Next.js. I'll flag this as the first thing to verify, not assume it works.

### LLM-specific touches

- Update `public/robots.txt` to explicitly Allow: `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Bingbot`, `Applebot` (today they fall under `User-agent: *` already, but listing them avoids confusion).
- Ensure JSON-LD is in EVERY prerendered route (Organization on home, Article on /blog/*, Place/LocalBusiness on /brands/*, BreadcrumbList on detail pages). LLMs lean heavily on JSON-LD for structured grounding.
- Keep sitemap entries in sync so `Sitemap:` in robots.txt covers everything.

### Effort & order

1. **Step 1 (small, ~30 min)**: Wire `react-helmet-async` + per-route `<Helmet>` for the 8 core pages + brand detail + journal article. Per-route meta works for Googlebot immediately, even before prerendering.
2. **Step 2 (medium, ~60 min)**: Add `react-snap`, prerender static routes only (8 URLs), verify Lovable serves nested `index.html`. Test with `curl -A "facebookexternalhit"`.
3. **Step 3 (only if step 2 verified)**: Add `scripts/fetch-prerender-routes.ts` to pull top brands + top articles from Supabase, extend `react-snap` include list. Now 23 URLs.
4. **Step 4 (polish)**: Add JSON-LD per page type, explicit LLM user-agents in robots.txt, validate with Facebook Sharing Debugger + LinkedIn Post Inspector.

### Out of scope for this plan

- True SSR (Next.js / Remix migration). Prerendering at build time covers 95% of the social/LLM problem at 5% of the effort.
- Per-page OG **images** for each brand / article. Could come later — once per-route Helmet is in, swapping the OG image per route is trivial.
- ISR / on-demand re-rendering. New brands/articles need a republish to appear in prerendered HTML (Googlebot still finds them via JS execution and the sitemap).

Want me to proceed with **Step 1** first (per-route Helmet only, no prerendering yet) so we can ship value immediately and validate the approach, then move to Step 2?

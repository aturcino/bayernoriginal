# Phase 3: Maker Selection & Growth System

Incremental build on the existing site and admin area. No redesign, no shop, cart, payments, reviews or seller accounts. Internal scores are never shown publicly. Nothing is invented: missing facts show as "Needs Verification" and stay hidden from public pages.

## What gets built

### 1. Internal maker research database (admin)
New admin page **Maker Pipeline** (`/admin/makers`) in the existing admin style (calm, editorial, not a SaaS dashboard).
- Candidate list with filters by status, category, region and score band.
- Candidate form holding everything in the brief: name, website, shop URL, municipality, region, category/subcategory, founder info, description, products, production location, origin label, Bavarian connection, quality/craft/sustainability notes, story potential, source URLs, verification notes.
- Statuses: Candidate, Researching, Needs Verification, Reviewed, Selected, Contacted, Interested, Onboarded, Rejected, Watchlist.
- Optional link to an existing published maker, so the current 16 makers can be scored in the same system.

### 2. Scoring framework
- Eight criteria scored 0–5 with the brief's weights (20/20/15/15/10/10/5/5), converted to a 0–100 total.
- Bands shown automatically: 80+ Selected, 70–79 Review, 60–69 Watchlist, under 60 Do not select.
- Hard exclusion checklist (dropshipper, reseller, marketplace, mass-market, private label, generic souvenirs, marketing-only Bavaria, unclear origin, unsupported Made-in-Bavaria claim). Any ticked exclusion blocks "Selected" unless a manual override with a written reason is recorded.
- Pre-publication quality checklist (the 10 points in section 17). "Selected"/"Onboarded" requires all checks plus a written "Why we selected them".

### 3. Editorial independence
- Editorial selection and paid partner plan stay separate fields. Paying never sets "Selected"; dropping a plan never removes selection. The candidate screen shows both side by side with a note explaining this.

### 4. Origin labels and maker pages
- Three labels per maker (and optionally per product): Made in Bavaria, Designed in Bavaria, Bavarian Origin. Each label needs a verification note before it can be shown.
- Maker pages gain, only when the data exists: **Why we selected them**, **Origin** label with short explanation, and the existing Story / products / Explore More blocks renamed to fit the brief ("From the Workshop"). Bilingual EN/DE.
- Maker page structured data adds origin and location only when verified.

### 5. Growth overview: "BayernOriginal 50" (admin)
- Selected makers vs target of 50, candidates, under review, average score, verified Made-in-Bavaria count.
- Coverage by Regierungsbezirk (Upper/Lower Bavaria, Upper/Middle/Lower Franconia, Swabia, Upper Palatinate), plus city vs rural.
- Category opportunity table using the brief's taxonomy (Food & Drink, Home & Design, Fashion & Accessories, Outdoor & Lifestyle, Kids & Family, Traditional Crafts) marking gaps.
- Commercial opportunity list: candidates with strong story, working shop, gift-friendly or premium products, good imagery.
- Interest data from existing outbound clicks and page views per maker, category and region.
- Internal only; no public counter.

### 6. Improved `/apply`
- Adds: product categories, where products are produced, Bavarian connection, why they fit, best products.
- Clear curation notice: submission does not guarantee inclusion; payment never guarantees acceptance.
- Each application also appears in the Maker Pipeline as a Candidate.

### 7. "Recommend a maker"
- Small bilingual form ("Know a maker we should discover?") on the Makers page and maker pages: maker name, website, optional reason, optional email. Saved straight into the pipeline as a Candidate with source "Recommendation". Anonymous submissions allowed; only admins can read.

### 8. Analytics
Adds consent-gated events to the existing typed list: maker_view, maker_application_started, maker_application_submitted, maker_recommendation_submitted, product_view, maker_contact_click (outbound_click already exists). Payloads: maker ID, category, region, source page, product ID only.

### 9. Existing 16 makers
- Each gets a linked pipeline entry with status "Needs Verification" and empty scores. You (or I, on request) fill in scores and origin evidence; nothing is pre-scored by guessing.

## Out of scope
Checkout, cart, payments, affiliate automation, seller dashboard, customer accounts, reviews, ratings, inventory, shipping, external maker logins.

## Technical details
- New tables: `maker_candidates` (all research fields, 8 score columns, computed total, status, exclusion flags, override reason, QC checklist JSON, `brand_id` link, `source` = manual/application/recommendation), `maker_recommendations`. Admin-only RLS via `has_role`; anon INSERT only for recommendations/applications with a validation trigger. GRANTs per table.
- `brands` additive columns: `origin_label` (nullable, validated by trigger), `origin_note`, `why_selected_en/de`, `editorial_selected` boolean default false. Public view `brands_public` extended with the public-safe fields only (never scores/notes).
- `products`: optional `origin_label`.
- Application insert trigger also creates a `maker_candidates` row.
- Scoring/band logic in one shared `src/lib/makerScoring.ts`; taxonomy and regions in data files reused by forms and reports.
- Record in `AGENTS.md`: editorial selection is independent of partner plan; origin labels display only with a verification note; internal scores never leave admin.

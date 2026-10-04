# Phase 1: Commercial Foundation (remaining parts)

Already live and kept: corporate gifts page with saved enquiries, Start Here cards, consent-gated analytics, external-shop disclosure, partner-feature labels.

## Decisions on conflicts with earlier rules (please confirm)
- **Prices:** the brief says Partner €49 and Featured €149. The site shows €79 / €199 plus the Founding Maker offer. Plan: switch to the brief's prices (€49 / €149) and keep the Founding Maker offer as three free months of Partner (value €147).
- **Product cards:** they currently go to the maker's page on BayernOriginal. Plan: the card image and name still go to the maker page. A separate "Shop at Maker →" button goes through the new tracked redirect and shows the external-shop note.
- **Prices on cards:** the price appears only where the database already has one. Nothing is made up.
- **For Brands page:** `/for-brands` sends visitors to the new `/for-business` page. All existing content is moved over, not lost.

## What visitors get
1. **Navigation:** Makers, Products, Places, Journal, plus a "For Business" button, also in the mobile menu.
2. **Homepage:** new headline, subheadline and the two buttons from the brief, with the same image. Start Here becomes "What are you looking for?" with Maker, Gift and Place cards.
3. **/gifts:** a curated gift page with filters for price bands, Food & Drink, Home & Design, Fashion & Accessories, Kids, Handmade and Premium. Filters are saved in the page link. Filters with no matching products say so plainly.
4. **Reusable product card:** image, maker, name, price, category, badges and "Shop at Maker →". Used on /gifts, Products, maker pages and seasonal guides.
5. **Tracked outbound links `/go/:maker/:product?`:** each click records the maker, product, source page and campaign, then redirects to the existing shop link.
6. **/for-business:** hero, "Why work with us" (4 cards), three plans (Listed, Partner, Featured), an editorial-independence statement, BayernOriginal Story (from €490) and a B2B section. Copy follows the brief, in English and German.
7. **/apply:** maker application form with all fields from the brief and a confirmation message. Submissions are saved for admins.
8. **/for-business/contact:** B2B enquiry form with all fields from the brief. Submissions are saved for admins.
9. **Maker pages:** a prominent "Visit Maker Website →" or "Shop at Maker →" button near the top, using tracked links. Adds a Region · Category · Price range row. Badges appear only when the data supports them, so none show today.
10. **Footer:** Discover, For Business and About columns. Legal links stay.
11. **SEO:** titles and descriptions for the new pages in both languages, plus sitemap entries.

## Not included
Cart, checkout, payments, affiliate tracking, subscription billing, partner dashboard. Email alerts for new applications are also left out.

## Technical details
- Migration (additive only):
  - `outbound_clicks` table (maker_id, product_id, source_page, campaign, destination_url, created_at). Anyone can insert; only admins can read.
  - `maker_applications` and `business_enquiries` tables. Anyone can insert; only admins can read. GRANTs are added before RLS.
  - Nullable or defaulted fields: on brands, `shop_url`, `partner_plan`, `editorial_status` and `badges text[]`; on products, `gift_eligible` and `badges text[]`. `brands_public` is updated to expose the new public fields.
- `/go` route: a client page that inserts the click (fire-and-forget, 800ms timeout) and then calls `window.location.replace`. It allows only URLs already stored for that maker or product, so it can't be used as an open redirect.
- Analytics: add maker_view, product_view, outbound_click, gift_collection_view, business_cta_click, maker_application_started and maker_application_submitted to the typed `trackEvent` taxonomy (consent-gated). These replace maker_shop_select so clicks aren't counted twice.
- Gift category filters map to existing category slugs. Handmade and Premium use the new `badges` fields.
- Update AGENTS.md (the `/go` redirect rule and the `/for-business` canonical route), project memory (prices, the card-link rule) and roadmap.md.

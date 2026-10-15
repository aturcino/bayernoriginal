# Munich Christmas Gift Guide

A new bilingual guide page: "Weihnachtsgeschenke aus München & Bayern" / "Munich Christmas Gift Guide", aimed at people in Munich looking for Bavarian Christmas gifts (private buyers and small companies).

## Page content (EN/DE, same URL)
1. **Intro** – short headline and 2–3 sentences: curated gifts from Bavarian makers, bought directly at the maker. No invented facts or delivery promises.
2. **Curated gifts** – 8–12 currently visible products in the existing product cards, grouped in small sections (e.g. "Genuss & Feinkost", "Spirituosen & Bier", "Für Zuhause"). Only active products from active makers are used; anything hidden (e.g. Lebkuchen Schmidt, sigikid) is skipped automatically.
3. **Link to the products page** – a clear button "Alle Produkte entdecken / Browse all products" under the gifts and once in the intro.
4. **Short enquiry form** – name, email, optional message, plus a choice "Privat / Für mein Unternehmen". Enquiries save to the existing gift-enquiry list in the admin area (marked as coming from this guide) and trigger the same email alert to contact@bayernoriginal.de. Company enquiries also get a link to the Firmenpräsente page.
5. **Short FAQ** (3 questions: who sells the product, how ordering works, company gifts) – honest answers matching how the site works.

## Discovery
- Address: `/guides/munich-christmas-gifts`.
- Linked from the Journal guides area, the footer, the Advent guide and the Firmenpräsente page.
- Own search-engine title/description and readable text, added to the sitemap.

## Tracking
- Consent-gated Google Analytics events for "guide viewed", product shop clicks (already tracked) and "christmas enquiry submitted" (no names or emails).

## Technical details
- Add a new entry to `src/data/seasonalGuides.ts` with curated `productSlugs`; filter against active products at render time (also fixes hidden items in the Advent guide).
- Extend `SeasonalGuide.tsx` with an optional enquiry-form section and FAQ, enabled per guide.
- Reuse `business_gift_enquiries` with a `source` value (`munich-christmas-guide`) via a small migration if the column doesn't exist; validate with zod; call `notify-maker-submission` (kind `gift`).
- Add route to `scripts/prerender-plugin.ts` and sitemap; new `trackEvent` type in `src/lib/analytics.ts`.
- Email alerts still depend on the pending notify.bayernoriginal.de DNS records; enquiries save regardless.

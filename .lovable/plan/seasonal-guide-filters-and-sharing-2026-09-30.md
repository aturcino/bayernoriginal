# Seasonal guide filters and sharing

## What will change

- Add a compact filter bar to every seasonal guide with bilingual controls for:
  - content type: all, stories, or products
  - category: derived only from categories present in that guide
  - region: derived only from regions present in that guide
- Keep selections in the URL so filtered views survive refreshes and can be bookmarked or shared.
- Apply filters across the curated grid without changing the underlying guide selections. Because Journal stories do not currently carry region data, choosing a region will show matching products only.
- Add a clear bilingual empty state and one-click reset when no curated item matches.
- Add bilingual Copy link and Email controls that share the current filtered guide URL, with accessible labels and confirmation feedback.

## Social previews and SEO

- Create one 1200×630 share image per guide by cropping its existing on-page photograph, keeping preview imagery consistent with the guide.
- Add each guide's absolute share-image URL to its existing self-referencing Open Graph and X metadata.
- Keep canonical URLs pointed to the unfiltered guide page while shared links may include filter parameters.
- Preserve the current bilingual title, description, breadcrumb data, and no-hreflang rule.

## Technical details

- Use URL parameters `type`, `category`, and `region`; ignore invalid values safely.
- Derive filter options from the loaded curated articles and products rather than hardcoding taxonomy values.
- Use semantic design tokens and existing button patterns; no third-party sharing or tracking service.
- Extend the consent-respecting analytics taxonomy with non-sensitive guide filter and share events, avoiding double-counting.

## Verification

- Check all four guides in English and German on desktop and mobile.
- Verify filtering, reset, refresh persistence, copied/email URLs, empty states, canonical URLs, and per-guide social metadata.
- Run type checks and confirm the production build succeeds.

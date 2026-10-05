# Content & Data Quality Fix

Scope: positioning, place accuracy, Journal quality. No redesign, no new features, no makers or stories removed.

## Current state (checked)
- 22 published places, 3 published Journal stories.
- 6 makers are linked to a specific place (Munich x2, Bamberg, Augsburg, Würzburg x2). All six are actually located there.
- 32 active makers have no place link. Place pages currently show them by matching the place name in their location text, or fall back to "Makers from the wider region".
- 1 story still contains a placeholder: the Garmisch Lederhosen tailor piece (`[Lastname]`).

## 1. Positioning
- New line used across the site: "A curated platform for discovering exceptional Bavarian makers, producers and brands."
- Update copy on the Homepage, About, FAQ, Makers, maker pages, Products, Journal intro, plus page titles/descriptions and social preview text. Replace wording that calls the whole selection "independent" or "made in Bavaria" (for example About "How we choose makers", homepage subheadline, "Local First" value).
- Wording stays varied and editorial, EN/DE in parity.

## 2. Maker labels
- Show labels only when supported by stored data:
  - Made in Bavaria / Designed in Bavaria / Bavarian Origin: existing verified origin label (needs a verification note, as today).
  - BayernOriginal Selected: maker is editorially selected.
  - Independent Maker, Bavarian Brand, Bavarian Heritage: added as optional badges an admin can set in the Maker Pipeline. None are pre-filled by guessing.

## 3. Place pages
- Four relationship groups, each shown only if it has makers:
  - "Makers in [place]": maker linked to the place, or maker town equals the place.
  - "Nearby" — not used: no reliable distance data, so it is skipped rather than guessed.
  - "Makers from the region": same administrative region (region key) only.
  - "BayernOriginal makers to discover": dropped unless already shown elsewhere, to avoid implying a link.
- Stop matching by loose text in the location field (it can hit e.g. "Tegernseer Tal" brands that are elsewhere). Use town + explicit place link only.
- Audit every place: list each maker shown before/after; fix wrong links; add correct place links where the maker's town matches a place exactly (e.g. Andechs, Aying only if such a place exists).
- Same rules for "Shop the Region" products.

## 4. Journal
- Review all 3 stories EN/DE against the quality checklist.
- Garmisch tailor: remove `[Lastname]` by rewriting those sentences without the name; soften unverified history, dates, family and "last/oldest" claims, or attribute them to the maker.
- Fix grammar, repetition, headings, internal links; check maker/place/product names.
- "Meet the Maker" / "Explore the Region" only from existing explicit story links; remove any link to a maker the story doesn't discuss.

## 5. SEO
- Update titles, descriptions and social text only where wording changed. Canonical URLs unchanged.

## 6. QA and report
- Browser check all place pages (desktop + mobile, EN/DE spot check), maker/product pages, the 3 stories, internal links.
- Final report: positioning changes, relationships corrected (count), stories reviewed, placeholders fixed, items needing your manual review (e.g. the tailor's real name).

## Technical notes
- Migration: add `brands.trait_badges text[]` (independent_maker, bavarian_brand, bavarian_heritage) with validation trigger; expose via `brands_public`; editable in the Maker Pipeline public-page section.
- `DestinationDetail.tsx`: replace location-text matching with `destination_id` or normalized `town` equality; region group by `region_key`.
- Journal fixes via data update (run_sql) on `journal_articles`, plus article join-table cleanup.
- AGENTS.md: replace the discovery rule to state place membership uses explicit link or exact town only.

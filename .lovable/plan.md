## Maker data audit — issues found

Scope: 18 active brands in the database. Verified description_en, description_de, region label, region_key (must be one of: oberbayern, chiemgau, allgaeu, franken, bayerischer-wald, garmisch-zugspitze), and brand_categories.

### A. Missing categories (tag) — must fix
These brands have NO category assigned, so they won't appear under any tag filter:

| Brand | Suggested category |
|---|---|
| LOWA | `fashion` (footwear) |
| Maisel & Friends | `food` |
| Riedenburger | `food` |

### B. Missing German description
| Brand | Issue |
|---|---|
| Herrmannsdorfer Landwerkstätten | description_de is NULL |
| Imkerei Schad | description_de is NULL |

Proposed DE translations:
- Herrmannsdorfer: *„Bio-Bauernhof in Bayern, der Fleisch, Wurst, Käse, Brot und regionale Spezialitäten in traditioneller Handwerkskunst herstellt."*
- Imkerei Schad: *„Familiengeführte bayerische Imkerei, die Honig und Bienenprodukte herstellt."*

### C. Wrong region_key (geography mismatch)
| Brand | Location | Current key | Correct key |
|---|---|---|---|
| Gewürze Lodner | Lauingen (Schwaben/Donau) | `allgaeu` | closest fit: `allgaeu` is wrong, no Schwaben key exists → recommend `allgaeu` stays only if we redefine, otherwise move to `oberbayern`. **Also**: description says "from Regensburg" — contradicts location field. |
| Imkerei Schad | Gundelfingen a.d. Donau (Schwaben) | `allgaeu` | same Schwaben gap — closest: `allgaeu` |
| Händlmaier | Regensburg (Oberpfalz) | `bayerischer-wald` | acceptable proxy, but could also be reconsidered |

Note: We don't have a `schwaben` or `oberpfalz` region_key. If we want Lodner/Schad mapped correctly, we may need to add one — otherwise leave as the nearest neighbour.

### D. Description / website mismatch
- **Gewürze Lodner** — description says "from Regensburg" but region field is "Lauingen, Bavaria". Pick one (the website lodner.shop is registered in Lauingen). Suggest updating description to "Lauingen" instead of "Regensburg".
- **BayerwaldHofladen** — description calls it a "bio apiary producing raw organic honey". The website is a general regional farm shop covering many products, not strictly an apiary. Suggest broadening to: *"Family-run organic farm shop in the Bavarian Forest offering regional honey, preserves and Bavarian Forest specialities."*

### E. Region label cleanup (cosmetic, optional)
Inconsistent free-text "region" column. Some are city-only, some are "City, Bavaria", some just "Bavaria":
- "Bavaria" only: Alpenclassics, LOWA, Maisel & Friends, Riedenburger → could be replaced with city (e.g., Maisel = Bayreuth, Riedenburger = Riedenburg, LOWA = Jetzendorf).
- Mixed formats elsewhere ("Munich" vs "Seeon-Seebruck, Bavaria"). Recommend standardising to `City, Region` (e.g., "Munich, Oberbayern").

### F. Everything else looks fine
Baldauf Käse, Camba Bavaria, Elly Seidl, Hofbräu München, Lantenhammer, Lebkuchen Schmidt, Pureposition, sigikid, Alpenclassics — descriptions, region_key, and tags consistent.

---

## Proposed fix plan

1. **Add missing categories** for LOWA (fashion), Maisel & Friends (food), Riedenburger (food).
2. **Backfill description_de** for Herrmannsdorfer and Imkerei Schad with the translations above.
3. **Fix Gewürze Lodner** description (Regensburg → Lauingen) to match location.
4. **Rewrite BayerwaldHofladen** description to reflect general farm shop, not apiary only.
5. **(Optional)** Standardise the free-text `region` column to "City, Region" everywhere, and replace bare "Bavaria" with the actual town.
6. **(Optional, larger)** Add `schwaben` and `oberpfalz` to the allowed `region_key` enum (requires updating the `validate_region_key` trigger + filter UI) — only if we want Lodner/Schad/Händlmaier mapped accurately.

Tell me which of 1–6 to apply and I'll write the migration.

## Add a Founding Maker offer to /for-brands

A limited launch banner advertising 10 free 6-month "Founding Maker" slots in exchange for: a logo, a short quote, and one shareable Instagram tag. Sits above the existing 3-tier pricing grid so it's the first thing a visiting maker sees, without changing the existing Basic/Featured/Editorial structure.

### Where it lives

`/for-brands` page (`src/pages/ForBrands.tsx`), as a new section inserted just above the "Choose your listing" tier grid.

### What it looks like

A single full-width editorial card on a Bavarian-blue background, white text, with three clear blocks:

```text
┌──────────────────────────────────────────────────────────────┐
│  FOUNDING MAKER PROGRAMME · 10 spots                         │
│                                                              │
│  Six months free — for the makers who help us launch.        │
│                                                              │
│  We're looking for ten Bavarian makers to anchor the         │
│  platform. In return for your story, you get our full        │
│  Featured tier free for six months.                          │
│                                                              │
│  You give us:           You get:                             │
│  • Your logo            • Featured listing — 6 months free   │
│  • A short quote        • Homepage placement                 │
│  • One IG tag/post      • One Journal feature                │
│                                                              │
│  [ Apply as a founding maker ]   X of 10 spots remaining     │
└──────────────────────────────────────────────────────────────┘
```

Mobile: stacks vertically, badge above headline, give/get lists stack one under the other, CTA full width.

### Content (bilingual, parity preserved)

**English**
- Eyebrow: "FOUNDING MAKER PROGRAMME · 10 SPOTS"
- Headline: "Six months free — for the makers who help us launch."
- Body: "We're looking for ten Bavarian makers to anchor the platform. In return for your story, you get our full Featured tier free for six months."
- "You give us" list: Your logo · A short quote about your craft · One Instagram post tagging @bayern.original
- "You get" list: Featured listing — 6 months free (€474 value) · Homepage placement · One Journal feature · Direct shop link
- CTA: "Apply as a founding maker" → scrolls to `#contact`
- Footnote: "First 10 verified makers. Limited to one slot per category."

**German**
- Eyebrow: "GRÜNDUNGS-MACHER · 10 PLÄTZE"
- Headline: "Sechs Monate kostenlos — für die Macher, die uns starten helfen."
- Body: "Wir suchen zehn bayerische Macher, die unsere Plattform mit prägen. Im Gegenzug für Ihre Geschichte erhalten Sie unseren Featured-Tarif sechs Monate kostenlos."
- "Sie geben uns": Ihr Logo · Ein kurzes Zitat über Ihr Handwerk · Einen Instagram-Beitrag mit @bayern.original
- "Sie bekommen": Featured-Listung — 6 Monate kostenlos (Wert 474 €) · Platzierung auf der Startseite · Ein Journal-Feature · Direktlink zum Shop
- CTA: "Als Gründungs-Macher bewerben" → `#contact`
- Footnote: "Erste 10 geprüfte Macher. Maximal ein Platz pro Kategorie."

### Why above the tier grid

A first-time visitor on `/for-brands` reads the page top to bottom. Placing it before the Basic/Featured/Editorial cards captures attention while the offer is still differentiated. After the 10 slots are gone, the section is removed (one-line edit) and the tier grid stands alone.

### Open question

Do you want to display a manual counter ("3 of 10 spots remaining") that you update as you fill the programme? Two options:
- **Yes**: hardcoded number in the content; you ping me to decrement it. Creates urgency, but goes stale if you forget.
- **No**: just "10 spots — first come, first served" with no live count. Lower maintenance.

I'll default to **No** unless you say otherwise — cleaner and there's no risk of a stale counter undermining trust.

### Technical notes

- Pure presentation change to `src/pages/ForBrands.tsx`. No DB schema, no new routes, no backend.
- Uses existing semantic tokens (`bg-primary`, `text-primary-foreground`, `border-border`, Fraunces/DM Sans).
- CTA reuses the existing `#contact` anchor — same contact form handles applications.
- Bilingual parity enforced via the existing `c` content object.
- No new images required.

### Not included

- No Supabase table for applications (the existing contact form is enough at this volume).
- No automated "spots remaining" counter logic.
- No changes to the Basic/Featured/Editorial tier grid itself.

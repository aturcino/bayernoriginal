## Add a real OG image for BayernOriginal

### Current state
`index.html` references the default Lovable placeholder (`https://lovable.dev/opengraph-image-p98pqg.png`) for both `og:image` and `twitter:image`. Every link preview on LinkedIn/Slack/WhatsApp/iMessage shows the generic Lovable graphic instead of the brand.

### What I will do

1. **Generate the image** (1200×630, the required OG size) with the imagegen tool. Proposed direction — matching the project's editorial, minimal aesthetic and Bavarian-blue palette:

   - **Concept:** wide editorial photograph of a Bavarian alpine landscape at dawn (soft fog, mountains, foreground meadow), with a clean white-to-cream gradient panel on the left third holding the wordmark.
   - **Typography:** "BayernOriginal" in Fraunces (display serif), tagline "Curated makers & destinations from Bavaria" in DM Sans below.
   - **Accent:** thin Bavarian-blue rule under the wordmark.
   - **Style:** photographic, editorial, no patterns, no logo lockups, no fake awards — restrained and premium.

2. **Save** to `public/og-image.jpg` (sits next to `favicon.ico`, served at `https://www.bayernoriginal.de/og-image.jpg`).

3. **Wire it up** in `index.html`:
   - Replace the Lovable URL in `og:image` and `twitter:image` with `https://www.bayernoriginal.de/og-image.jpg`.
   - Add `og:image:width` (1200), `og:image:height` (630), `og:image:alt` ("BayernOriginal — curated Bavarian makers & destinations").

### What you'll approve

I'll generate the image first and show it to you. If you like it → I wire it up. If not → we iterate on the prompt (different scene, no text overlay, dark variant, etc.) before touching `index.html`.

### Not in scope
Per-page OG images (e.g., a unique preview for each brand or journal article). That needs `react-helmet-async` and is a larger change — happy to add later.

Approve this and I'll generate the image for review.

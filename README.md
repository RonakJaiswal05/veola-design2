# Veola website, Concept B: "Field to Fabric"

A design concept for the Veola website (combed compact cotton yarn, an Indorama product), prepared by Zik Digital for review. Photographic and narrative: the homepage follows one fibre through four chapters (Field, Mill, Yarn, Fabric), with a thread down the left edge that turns from loose grey cotton into tight Veola-teal yarn as you scroll. Ink and Deep Teal bands alternate with white; the range is shown as drawn fabric swatches.

This is a draft for review. It is not indexed by search engines (`noindex, nofollow`, a disallow-all `robots.txt` and an `X-Robots-Tag` header).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Next.js (App Router) + TypeScript, plain CSS with the Veola colour tokens as CSS variables (`app/globals.css`). Fonts are self-hosted Noto Sans Display and Noto Sans (`@fontsource`).

## Where things live

- `content/data.ts`: every fact, label and figure on the site, in one typed file. Values still waiting for Indorama are `null` (type `TBC`) and render as neutral "To be confirmed by Indorama" placeholders, so real data drops in here in one place.
- `lib/thread.ts`, `components/Thread.tsx`: the scroll-linked homepage thread (drawn complete for visitors who ask for reduced motion).
- `lib/strand.ts`, `components/Strand.tsx`: the generated yarn drawings on Why Veola and the 404 page.
- `components/Swatch.tsx` and `.swatch--*` in `app/globals.css`: the CSS-drawn fabric swatches.
- `components/HeroMedia.tsx`, `components/HeroVideo.tsx`: the homepage hero. The still (`heroPoster`, the loop’s first frame) is the priority image; after hydration a muted loop plays over it (`public/media/hero.mp4`, 1280×720, and `hero-portrait.mp4` for phones in portrait), with a pause button. No loop for reduced motion or Save-Data. The loop is cut from Indorama Kokand Textile’s film (field: cotton picking, aerial, round bale; mill: sliver, ring-frame aisle, bobbins, cones). Change the files or `heroVideo` / `heroVideoPortrait` in `content/data.ts`.
- `app/api/enquiry/route.ts`: validates the enquiry form and logs the payload server-side. No email is sent yet (inboxes to be confirmed).
- `legacyRedirects` in `content/data.ts` (applied in `next.config.ts`): old veola.co URL redirects, kept but disabled (`LEGACY_REDIRECTS_ENABLED = false`) until the real launch.
- `public/images/`: real Indorama photography, registered in `photos` in `content/data.ts`. Indonesia unit: the edited mill set and drone set. Uzbekistan unit and the Field chapter: stills from Indorama Kokand Textile’s film. Turkey: no photographs yet, so its tiles show a neutral "to be supplied" panel (never another unit’s photo).

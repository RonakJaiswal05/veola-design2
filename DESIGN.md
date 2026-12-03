---
name: Veola, Concept B "Field to Fabric"
description: One fibre's journey, field to mill to yarn to fabric, told in Ink and white bands with a thread spun down the page.
colors:
  ink: "#1F2A44"
  white: "#FFFFFF"
  warm-grey-30: "#F5F4F2"
  warm-grey: "#DDDAD3"
  slate: "#5C6670"
  veola-teal-deep: "#0B6E6C"
  veola-teal-hover: "#095A58"
  veola-teal-tint: "#E8F6F6"
  veola-teal: "#14A8A6"
  veola-violet: "#7171B2"
  veola-lavender: "#AAAAD5"
  veola-lavender-tint: "#E6E6F2"
  veola-cream-tint: "#FFF7E8"
  indorama-blue: "#263A7F"
  error: "#B3261E"
typography:
  chapter:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "144px"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.03em"
  hero:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "84px"
    fontWeight: 300
    lineHeight: "88px"
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "64px"
    fontWeight: 300
    lineHeight: "72px"
    letterSpacing: "-0.01em"
  chapter-lead:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 300
    lineHeight: "44px"
  headline:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: "48px"
  title:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: "36px"
  body:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "28px"
  label:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
  small:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
rounded:
  base: "2px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  2xl: "64px"
  section: "96px"
  chapter: "128px"
components:
  button-primary:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.veola-teal-hover}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.base}"
    padding: "12px 24px"
    height: "48px"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.base}"
    padding: "12px 24px"
    height: "48px"
  button-inverse-hover:
    backgroundColor: "{colors.veola-teal-tint}"
    textColor: "{colors.veola-teal-hover}"
  chip-filter:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "8px 16px"
    height: "44px"
  chip-filter-pressed:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
  tag:
    backgroundColor: "{colors.veola-lavender-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.base}"
    padding: "2px 10px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "11px 14px"
    height: "48px"
  page-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  photo-to-come:
    backgroundColor: "{colors.warm-grey-30}"
    textColor: "{colors.slate}"
    typography: "{typography.small}"
    rounded: "{rounded.base}"
    padding: "20px"
  hero-film-toggle:
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    size: "44px"
  enquiry-band:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
---

# Design System: Veola, Concept B "Field to Fabric"

## Overview

**Creative North Star: "One fibre, spun as you read"**

The site is a single journey in four real steps: Field, Mill, Yarn, Fabric. The page alternates Ink bands with white type and white or warm-grey sections, so the reader moves through grounds the way the fibre moves through the mill. It opens on a muted film of the cotton harvest cut from Indorama Kokand Textile's own film, and every photograph after it is real Indorama footage or photography: harvest stills in Field, one photograph per stage in Mill, cones in Yarn, each unit's own pictures on its page. Type is Noto Sans Display Light at very large sizes, and the chapter numerals are the only ornament because the sequence is true.

The one scroll-linked thing is the thread down the left edge of the home page: loose grey cotton at the top, drawn parallel through the Mill chapter, spun into a tight Veola teal yarn by the Yarn chapter. The hero film is the only other motion; it loops in place, carries a pause control, and gives way to its own first frame for reduced motion and Save-Data. Everything else is still. Density is low and editorial: wide chapter padding, short measure, one idea per band.

Brand rules are fixed by the client and are part of this system: only the listed colour tokens, Noto Sans Display plus Noto Sans, sentence case, 2px corners, underlined links, and Veola teal never as text or behind text.

**Key Characteristics:**
- Ink and white bands alternating; Deep Teal reserved for the enquiry band and interactive fills.
- Display Light at 64 to 144px; numerals in violet on white and lavender on Ink.
- A scroll-linked thread is the single signature motion; reduced motion draws it complete.
- A muted, pausable harvest film in the hero, under Ink-only scrims sized to the type.
- Real Indorama photography only, from a single registry, with provenance stated where it is shown.
- Fabric shown as CSS-drawn, pinked-edge swatches rather than stock photos.
- Flat surfaces, hairline rules, 2px corners, no shadows.

## Colors

A restrained Ink-and-white palette, with Deep Teal for action, violet and lavender for numerals and swatches, and Veola teal kept to graphics.

### Primary
- **Deep Veola Teal** (veola-teal-deep): primary and pressed-filter fills, link colour on light grounds, focus ring, the enquiry band ground. Hover deepens to veola-teal-hover.
- **Veola Teal** (veola-teal): graphics only: the spun end of the thread, hover underlines on dark, logo. Never text, never behind text.

### Secondary
- **Viola Violet** (veola-violet): chapter numerals on white (always 24px or larger) and the poplin pinstripe.
- **Lavender** (veola-lavender): chapter, stage and index numerals on Ink; interlock swatch ground; oxford weave yarns. Its tint (veola-lavender-tint) is the tag ground.

### Neutral
- **Ink** (ink): body text; header, footer, page bands, hero ground and the Mill chapter.
- **White** (white): default ground; text on Ink and Deep Teal at 72 to 92% opacity for secondary copy.
- **Warm Grey 30** (warm-grey-30): alternate sections, including the Fabric chapter.
- **Warm Grey** (warm-grey): borders, rules, placeholder bars.
- **Slate** (slate): secondary text, captions, "To be confirmed by Indorama" placeholders, input borders.
- **Teal Tint** (veola-teal-tint), **Cream Tint** (veola-cream-tint): light sections and notices. **Indorama Blue** for links to Indorama only. **Error** for validation.

### Named Rules
**The Teal Is Thread Rule.** Veola teal appears as line, fibre and graphic. Anything a reader must read sits on Ink, white or Deep Teal.

**The One Deep Teal Band Rule.** Dark bands are Ink. Deep Teal as a full-width ground is the enquiry band only, so the call to action is the one coloured stop on the journey.

## Typography

**Display Font:** Noto Sans Display (with Noto Sans, Arial)
**Body Font:** Noto Sans (with Arial)

**Character:** A Light display face set very large and tightly tracked against a plain, sturdy text face. Sentence case throughout; no uppercase, no tracked-out labels.

### Hierarchy
- **Chapter** (300, 68 / 112 / 144px at mobile / 768 / 1200, line-height 1, -0.03em): the four home chapter titles, with the numeral at max(24px, 0.3em), weight 400.
- **Hero** (300, 44 / 64 / 84px): the home H1 only.
- **Display** (300, 38 / 52 / 64px): H1 inside Ink page bands on inner pages.
- **Chapter lead** (300, 26 / 34px): the one-sentence claim under each chapter title, max 24em.
- **Headline** (400, 30 / 36 / 40px): section heads such as "Three units, one standard".
- **Title** (500, 24 / 28px; stage names 22 / 26px): subsection heads.
- **Body** (400, 16 / 17px, 26 / 28px line-height): measure 68ch.
- **Label** (600, 14 / 15px, Deep Teal): small sentence-case headings for spec blocks and side panels; it is the heading, never a line above one.
- **Small** (400, 14px): captions, tags, placeholders.

### Named Rules
**The Light Is Loud Rule.** Scale carries emphasis, not weight. The largest type is the lightest (300); weight 500 is for titles of 28px and below.

## Layout

Content wrap is 1200px with 20 / 32px gutters (below / above 768px). Spacing steps in 8px multiples; sections pad 64px (96px at 1200px), home chapters 72px (128px at 1200px). Breakpoints used: 600, 768, 900, 1024, 1200 and 1280px (plus 1360px for the thread).

On the home page a `.journey` wrapper reserves a left lane for the thread (36px wide on mobile, 64px from 768px) and pushes content right by 20 / 44px; from 1360px the thread moves into the margin outside the wrap and content takes the full width. The hero fills the viewport below the header (at least 600px, at most 900px) with its type anchored to the bottom over a four-chapter index bar. Chapters split text and photo 5fr / 7fr from 900px. Inner pages open with an Ink page band (breadcrumb, optional chapter mark, Display H1, intro at 58ch), which may close on a full-bleed photograph (220 to 520px tall, fluid at 34vw).

Photography follows a few fixed placements:
- **Field strip:** three harvest stills under the chapter photo, three columns at 3:2 from 768px; on mobile the first runs full width at 16:9 and the other two pair below. A single credit line in Slate small closes the strip.
- **Mill stage strip:** on mobile each stage is a row, photo (4:5, 3:2 from 600px) beside numeral, name and text, separated by hairlines; from 1024px the five stages become five columns, each a 4:5 photo over a hairline and its text.
- **Mill band photo:** after the stages a full-bleed mill aisle runs edge to edge, 260 to 600px tall (40vw).
- **Yarn photo:** one wide cones photograph, 4:3 on mobile, 21:9 from 768px.
- **Photo pairs:** inner pages set captioned photographs two-up from 768px, stacked below.
- **Unit gallery:** a 3:2 lead photograph across the top, two smaller below with a "+ Gallery" tile, then a provenance line in Slate small.

The unit strip is three columns from 768px; below it becomes a horizontal, snap-scrolling row with each unit at 82% width so the next one shows.

## Elevation & Depth

Flat. There are no box shadows. Depth comes from ground changes (Ink, white, warm grey, Deep Teal), photography and film under Ink scrims, and hairline rules (1px warm grey on light, white at 16 to 24% on dark). The only lift is a 4px rise of a fabric swatch on hover, for pointer devices that allow motion.

Scrims are Ink and nothing else. The home hero uses a top-to-bottom Ink gradient on mobile (38% to 90%); from 900px a left-to-right Ink fade layered over a bottom Ink fade; from 1280px a lighter variant where the type ends by 55% of the width, so the scrim holds the left and the chapter bar and the right half of the film plays nearly clear. Each step was checked against a pure-white frame: the lead keeps at least 4.5:1 and the headline at least 3:1. Unit heroes use a flat Ink layer at 40% with an Ink fade to 60% at the bottom. Photos in frames sit on a quiet ground while loading (warm grey on light, white at 6% on Ink).

### Named Rules
**The Scrim Follows the Type Rule.** Photography and film darken only with Ink, and only as much as the type over them needs; every scrim step is checked against the brightest frame, and the image stays clear where there is no type.

## Shapes

One radius, 2px, on buttons, inputs, chips, tags, framed photos, the hero film toggle, the photo-to-come tile and placeholder bars. Full-bleed photographs (hero, mill band photo, page-band photo, unit hero) run square to the viewport edge. Rules are straight hairlines; the yarn pair uses a 2px Ink top rule. Fabric swatches are square with pinked (zigzag) top and bottom edges, cut by a CSS mask, like a cut sample.

## Components

### Buttons
- **Shape:** squared (2px), 48px tall, 12px 24px padding, Noto Sans 600 16px, no icons or arrows.
- **Primary:** Deep Teal fill, white text; hover to veola-teal-hover.
- **Secondary:** white with 1.5px Deep Teal border and text; hover fills Teal Tint.
- **Inverse:** white fill with Deep Teal text, for Ink, photo and Deep Teal grounds.
- **Outline light:** transparent with white border at 85%, for the second action on dark.
- **Focus:** 2px Deep Teal outline, 2px offset (white on dark grounds).

### Links
Underlined (1.5px, 4px offset). Deep Teal on light grounds; white on dark with the underline at 55% white, full white on hover. Text links in a section carry weight 600 and 10px vertical padding for the tap target.

### Chips (filters)
- **Style:** white, 1px warm-grey border, 44px tall, ink text 15px.
- **State:** hover border Deep Teal; pressed fills Deep Teal with white text.

### Tags
Lavender tint ground, Ink text, 14px 600, 28px tall. Used for end use and finish on yarns.

### Inputs / Fields
- **Style:** white, 1px slate border, 48px tall, 2px radius; select uses an inline chevron.
- **Focus:** shared focus ring. Hover darkens border to Ink.
- **Error:** 2px error border, error text 14px 600 with an inline icon.

### Navigation
Sticky Ink header (60 / 72px) with the white standalone logo; links white at 88%, full white when current. Mobile menu is an Ink sheet with hairline dividers; current item underlined in Veola teal. Footer is Ink with the white endorsed lock-up and a discreet concept label.

### Placeholders
Missing data renders as "To be confirmed by Indorama" in Slate 14px (white at 72% on dark), or a 12px warm-grey bar with screen-reader text.

### Chapter title and chapter mark
On home, each chapter opens with a violet (lavender on Ink) numeral beside a Light word of 68 to 144px. On inner pages a chapter mark (lavender numeral 40px plus the chapter name 20px) sits above the H1 in the page band to place the page in the journey.

### Thread (signature)
An SVG generated in code, 64 units wide, with eleven loose grey strands and stray fibres that converge into a core filled by a grey-to-teal gradient, crossed by twist grooves. Stops are measured from the Mill and Yarn chapters. A faint copy (20% opacity) shows the full path; the live copy is revealed by a clip to a reading line 62% down the viewport, updated once per frame. Reduced motion shows it complete. Its grey is the fibre grey of the brand reference drawing `brand/patterns/yarn_strand.svg` (#8A8C8C), used only inside this drawing; the twist grooves are Deep Teal. Decorative and hidden from assistive technology.

### Fabric swatches
Square, pinked-edge samples drawn with CSS backgrounds: single jersey (white stitches on Ink), rib (Teal Tint), interlock (lavender), poplin (white with a violet pinstripe), chambray (Deep Teal with slub), oxford (white with lavender basket). Each sits in a card with an underlined Display name and links to its yarn.

### Hero film
The home hero is a full-bleed still, the film's first frame (a cotton picker in an open field), loaded as the priority image. After hydration a muted, looping, inline film loads over it (1280x720 landscape; a 540x960 portrait cut for phones in portrait below 768px) and fades in over 700ms once it is actually playing. It never loads for reduced motion or Save-Data, and is hidden by CSS under reduced motion. A 44px square toggle sits top right (16px inset, 24 / 32px from 768px): white 1px border at 45%, Ink at 45% behind, inline SVG pause or play in currentColor, labelled "Pause / Play the background film"; hover deepens to Ink at 75%. The film itself is hidden from assistive technology. The film is optional data: with no film the still stands alone.

### Photography
All photographs come from one typed registry in the content file, each with its intrinsic size and a literal alt that says only what is in the picture. Provenance:
- **Indonesia** (PT Indo-Rama Synthetics, Purwakarta): the client's "JPEG Edited" mill set and the 2023 drone set.
- **Uzbekistan** (Indorama Kokand Textile): stills taken from IKT's own film, which also supplies the Field chapter's harvest footage and the hero film. Frames were chosen to avoid burned-in subtitles and on-screen figures.
- **Turkey:** none supplied; the unit shows the photo-to-come tile.
- **Excluded:** the certificate-wall photograph, because the certificate names on it are unconfirmed.
Where photographs from one source are grouped, a single provenance line in Slate small states the source (Field strip, each unit gallery).

### Photo figure and photo pair
A framed photograph (2px radius, warm-grey ground while loading) cropped to a fixed ratio (3:2, 16:9, 4:5 or 21:9) with a Slate 14px caption below. Inner pages pair two side by side from 768px.

### Page band photo
The Ink page band can close on a full-bleed photograph directly under the intro, square-edged, 220 to 520px tall; the band's bottom padding moves above the photo.

### Photo to come
Where a unit has no photographs: a 4:3 tile on Warm Grey 30 with the weave pattern at 35%, the words "Photographs of this unit to be supplied by Indorama" in Slate 14px at the bottom left. On Ink it becomes white at 6% with the white weave at 8%. A unit hero without a photograph is plain Ink with the white weave at 7%.

### Unit strip
Each unit's own photo (4:3, 2px radius), or the photo-to-come tile; country in Display 30px, city and entity in Slate, a short definition list, and links. Columns on desktop, sideways snap scroll on mobile.

### Unit gallery
A 3:2 lead photograph across the full width, two smaller photographs and a "+ Gallery" tile below; every photograph opens in a native dialog lightbox with Previous / Next text buttons and arrow keys. The unit's provenance line follows the grid.

### Enquiry band
The one Deep Teal section: the weave pattern at 26% opacity, white headline, inverse button, white flower symbol.

## Do's and Don'ts

### Do:
- **Do** alternate Ink bands with white or warm-grey sections; keep Deep Teal grounds for the enquiry band.
- **Do** set the largest type in Noto Sans Display Light (300) and let size, not weight, carry emphasis.
- **Do** number only what is a real sequence: the four chapters and the mill stages.
- **Do** keep every claim checkable and render missing data as the Slate placeholder.
- **Do** keep the thread the only scroll-linked motion, and draw it complete under reduced motion.
- **Do** give any looping film a pause control, load it after the still, and skip it for reduced motion and Save-Data.
- **Do** darken photographs and film only with Ink, checked against the brightest frame (lead at least 4.5:1, large headline at least 3:1).
- **Do** use only real Indorama photography from the registry, and state its source where a group of photographs is shown.
- **Do** use the white logos on Ink, Deep Teal and photographs.

### Don't:
- **Don't** use Veola teal as text or as a ground behind text.
- **Don't** add shadows, coloured or decorative gradients, or radii other than 2px.
- **Don't** use uppercase, tracked labels, or a small line above a heading.
- **Don't** add arrows or glyph icons to text links or buttons; icon-only controls (film pause, lightbox close) use inline SVG in currentColor with an accessible label.
- **Don't** use stock, posed or generated images, or film frames with burned-in subtitles or on-screen figures.
- **Don't** add scroll-fade or other scroll effects beyond the thread.
- **Don't** use violet as text below 24px.

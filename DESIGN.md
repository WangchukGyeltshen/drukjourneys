---
name: DrukJourneys
description: Bhutan's sacred year walked like a kora; lime-wash softening to timber dusk and kemar night, films feathered into the wall, verses hung like thangkas that unroll as they are reached.
colors:
  wall: "#efeee9"
  wall-shade: "#e3e1da"
  paper: "#f7f6f2"
  ink: "#241a13"
  muted: "#5a4e45"
  kemar: "#6b1a1a"
  kemar-deep: "#4a1010"
  ochre: "#c4892a"
  ochre-text: "#8a5a12"
  parchment: "#e8d9b8"
  timber: "#2e1d14"
  night: "#1a110c"
  malachite: "#2f6b4f"
  vermilion: "#b8321f"
typography:
  display:
    fontFamily: "Marcellus, Jomolhari, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 1.02
  scene-title:
    fontFamily: "Marcellus, Jomolhari, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Marcellus, Jomolhari, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1.05
  story:
    fontFamily: "Marcellus, Jomolhari, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.375
  title:
    fontFamily: "Marcellus, Jomolhari, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.25
  verse:
    fontFamily: "Alegreya, Jomolhari, Georgia, serif"
    fontSize: "clamp(1.8rem, 4.4vw, 4.1rem)"
    fontWeight: 400
    lineHeight: 1.22
  lead:
    fontFamily: "Alegreya Sans, Jomolhari, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Alegreya Sans, Jomolhari, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Alegreya Sans, Jomolhari, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
    letterSpacing: "0.05em"
  label-wide:
    fontFamily: "Alegreya Sans, Jomolhari, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.3em"
  button:
    fontFamily: "Alegreya Sans, Jomolhari, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    letterSpacing: "0.01em"
  dzongkha:
    fontFamily: "Jomolhari, serif"
    fontSize: "0.6em"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  frame: "3px"
  focus: "4px"
  label: "0.75rem"
  panel: "1.5rem"
  pill: "999px"
spacing:
  gutter: "16px"
  gutter-wide: "32px"
  frame: "12px"
  frame-slim: "7px"
  section: "96px"
  section-wide: "128px"
  container: "80rem"
components:
  pill-primary:
    backgroundColor: "{colors.kemar}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3rem"
  pill-primary-hover:
    backgroundColor: "{colors.kemar-deep}"
  pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3rem"
  pill-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  pill-light:
    backgroundColor: "#ffffff"
    textColor: "{colors.kemar}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3rem"
  pill-light-hover:
    backgroundColor: "{colors.parchment}"
  pill-glass:
    backgroundColor: "rgb(255 255 255 / 0.08)"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3rem"
  pill-glass-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.kemar}"
  pill-sm:
    padding: "0 1.15rem"
    height: "2.75rem"
  site-header-solid:
    backgroundColor: "rgb(26 17 12 / 0.9)"
    textColor: "#ffffff"
  window-frame:
    backgroundColor: "{colors.timber}"
    rounded: "{rounded.frame}"
    padding: "{spacing.frame}"
  window-frame-hover:
    backgroundColor: "{colors.kemar}"
  window-frame-slim:
    backgroundColor: "{colors.timber}"
    rounded: "{rounded.frame}"
    padding: "{spacing.frame-slim}"
  season-label:
    backgroundColor: "rgb(247 246 242 / 0.95)"
    textColor: "{colors.ink}"
    rounded: "{rounded.label}"
    padding: "6px 14px"
  now-tag:
    backgroundColor: "{colors.kemar}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  price-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px"
  film-control:
    backgroundColor: "rgb(26 17 12 / 0.45)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    size: "44px"
  film-control-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.kemar}"
  mobile-enquiry-bar:
    backgroundColor: "rgb(247 246 242 / 0.9)"
    rounded: "{rounded.pill}"
    padding: "6px"
---

# Design System: DrukJourneys

## Overview

**Creative North Star: "The Year Walked Like a Kora"**

The page is a slow pilgrimage through Bhutan's sacred calendar. It opens among pilgrims circling the Memorial Chorten, frames the year in a verse, offers four timber windows onto the seasons, then walks the seasons one by one, each arriving as a full-screen scene that rises out of the lime-wash wall and sinks back into it. Autumn's tshechu is the peak, over the cham film. The walk ends on the invitation over young monks at study, with the contact details written out, and the night of that scene runs on into the footer.

The materials are the dzong's, softened: chalk lime-wash with a plaster grain by day, timber and kemar night at the edges of every scene, ochre where the light catches, and rabsel window paint (ochre, malachite, vermilion) kept for the window frames. Nothing ends on a hard edge: dark scenes feather into the wall through long dusk gradients and masks, buttons are soft pills, and motion is slow and inertial. Verses in the place's own voice, set large in Alegreya, hang like thangkas and unroll as the visitor walks on. The world rejects the brochure grid of trip cards and the hard-edged blocks, square plaques and maroon bands of the first build.

The story parts speak as the place itself, in the third person; practical and enquiry copy may say "we". Nothing is invented: no figures, reply times or reviews, and festival months are always "usually".

**Key Characteristics:**
- One continuous ground: the grained lime-wash wall, with every dark scene feathered or dusked into it; no section carries its own background.
- Full-screen scenes (film or photograph) under a night veil, each with a bilingual signboard title and a verse.
- Verses in Alegreya, alternate lines italic, hung between two ochre rods like a thangka and unrolled top to bottom as they are reached; the opening verse turns as a kora ring instead. Nothing is pinned.
- Timber window frames with three painted bands for every framed photograph.
- Soft pill buttons: kemar primary, ghost on the wall, light and glass over dark scenes.
- A floating header, clear over the opening, dark glass once the visitor walks on.

## Colors

A warm, earthen palette that moves from day to night across the page: lime-wash, timber, kemar, and ochre light, with two window pigments held in reserve.

### Primary
- **Kemar Maroon** (#6b1a1a): the primary pill, the Now tag, the "Every journey" shutter pane, window frames on hover, link and title hover colour, Dzongkha in season labels, text selection and `accent-color`. White on kemar is 11.75:1.
- **Kemar Deep** (#4a1010): primary pill hover; the "Every journey" shutter frame on hover.

### Secondary
- **Ochre** (#c4892a): light, not text on the wall. The painted inner band of window panes, the 2px decoration under text links, the diamond markers (gloss, permit, route stops), the dashed route line, the kora ring's dashed path and walker mark, the rods that verses hang from, and glow words over dark scenes.
- **Ochre Text** (#8a5a12): the readable ochre on the wall: place names under journey titles, season names in the index, glow words in wall verses. 5.09:1 on wall.
- **Parchment** (#e8d9b8): light text over night: the journey page's place and length line, contact terms in the invitation, the footer's credits summary; also the light pill's hover fill.

### Tertiary
- **Malachite** (#2f6b4f) and **Vermilion** (#b8321f): window paint only, the 2px (1.5px slim) rings around a `.window-pane`.

### Neutral
- **Lime-wash Wall** (#efeee9): the one page ground, under a fractal-noise plaster grain (an SVG turbulence tile at 5% alpha). Deliberately lime-wash, not cream.
- **Wall Shade** (#e3e1da): the pane placeholder before a framed image loads.
- **Paper** (#f7f6f2): lifted light surfaces: the price panel, season labels (95%), the phone enquiry bar (90%), the skip link.
- **Ink** (#241a13): text and headings on the wall; the focus ring; ruled lines at 15% (row dividers), 20 to 30% (list tops and table heads).
- **Muted** (#5a4e45): descriptions, field terms, notes. 6.92:1 on wall.
- **Timber** (#2e1d14): window frames; the middle of the dusk gradient (40%).
- **Night** (#1a110c): the dark of every scene: scene backgrounds, veils (as `rgb(26 17 12 / a)`), the hero's foot, the start of the dusk, the header glass, the film control and the footer.

### Named Rules
**The One Ground Rule.** The wall and its grain run under the whole page. A section never gets its own light background; depth and change come from scenes that feather in and out of the wall, never from a coloured band.

**The Pigment Rule.** Malachite and vermilion appear only in a window pane's painted rings.

**The Readable Ochre Rule.** Ochre (#c4892a) is a line, marker or dark-scene accent; ochre-coloured text on the wall is Ochre Text (#8a5a12).

## Typography

**Display Font:** Marcellus (Georgia fallback), a flared face like lettering cut in stone or timber, single weight 400, for headings, titles, the story and contact values.
**Verse Font:** Alegreya (Georgia fallback), 400 and 500, roman and italic: the calligraphic serif drawn beside Alegreya Sans, so verse and body read as one hand. Used for verses and the hero's one italic line.
**Body Font:** Alegreya Sans (system-ui fallback), 400, 500, 700.
**Dzongkha Font:** Jomolhari, Tibetan subset only, not preloaded; it sits in every stack so Dzongkha falls through to it.

### Hierarchy
- **Display** (Marcellus 400, 2.9rem, 4.5rem at sm, 6rem at lg, line-height 1.02, balanced): the home hero h1; the journey page h1 runs 3rem to 6rem.
- **Scene title** (Marcellus 400, 3.75rem, 6rem at sm, line-height 1): season names over their scenes; the invitation heading uses 3rem to 6rem at 1.02.
- **Headline** (Marcellus 400, 2.25rem, 3.75rem at sm, line-height 1.05 to 1.25, balanced): section headings ("Four windows onto the year", "Every journey, on one sheet", "Before you ask"); sub-sections at 1.875rem to 2.25rem.
- **Story** (Marcellus 400, 1.5rem, 2rem at sm, line-height 1.375, pretty): each season's story and the journey page's opening description.
- **Title** (Marcellus 400, 1.875rem, 2.25rem at sm, line-height 1.25): journey titles; index and row titles 1.25rem to 1.5rem; note titles 1.5rem to 1.875rem; contact values 1.5rem.
- **Verse** (Alegreya 400, opening clamp(1.8rem, 4.4vw, 4.1rem) at 1.22; season scenes clamp(1.5rem, 3.2vw, 2.75rem) at 1.25; journey page clamp(1.6rem, 3.4vw, 3rem)): odd lines roman, even lines italic.
- **Lead** (Alegreya Sans 400, 1.25rem, line-height 1.625, muted): section intros.
- **Body** (Alegreya Sans 400, 1.125rem, line-height 1.6): running text; 1rem for notes; captions 0.875rem at 70 to 75% white over scenes.
- **Label** (Alegreya Sans 700, 0.875rem, uppercase, 0.05em): field terms (`dt`), table heads, the Now tag, "Also runs in" list heads.
- **Label wide** (Alegreya Sans 700, 0.75 to 0.875rem, uppercase, 0.2 to 0.3em): season months set below the season name, the scroll cue, contact terms, the credits summary.
- **Dzongkha line** (Jomolhari 400, 0.6em of its heading, line-height 1.7, heading colour): the upper line of a signboard heading. Other `:lang(dz)` text gets line-height 1.9.
- **Kora ring** (Alegreya italic 27 units on a 520 viewBox, kemar, text on a circular path, letter-spaced to fill it): the opening verse's season lines run clockwise around the year's first line, inside a dashed ochre path circle, with a fixed ochre diamond at the top where the walker stands; aria-hidden, with the same lines given to screen readers as text.

### Named Rules
**The Signboard Rule.** Dzongkha appears only as one half of a pair with English, like a Bhutanese signboard: above the English in a heading (`BilingualHeading`: scene titles and the invitation; the hero's Druk Yul line above its h1), or before the English in a season label. In headings it is `lang="dz"` and `aria-hidden`, because the English carries the meaning for screen readers.

**The No Kicker Rule.** Nothing small and uppercase sits above a heading. Wide-tracked labels may follow a heading (season months) or name a field; they never introduce one.

## Layout

One centred container (80rem) with 16px gutters, 32px from sm. Sections breathe on 96px vertical padding (128px from sm); season chapter bodies use 16px top and 112px (144px) bottom, since the scene above supplies the arrival. Breakpoints are Tailwind defaults: sm 40rem, md 48rem, lg 64rem (two-column layouts, the five-window grid areas, the phone enquiry bar hides).

The home page runs: hero (100svh), dusk, opening verse (the kora ring), four windows, four season chapters (each opening in its own form, then story, gloss, facts and journeys), the journey index, "Before you ask", the invitation (min 100svh), the footer.

Season windows: text 0.8fr beside a 1.4fr window grid at lg (38rem tall, columns 1.1fr 1fr 1fr, two rows). The current season (from `data-now` on `<html>`, set before first paint; autumn without JavaScript) takes the tall first column and opens first; the others follow in year order; "Every journey, on one sheet" fills the last cell. Below lg, two columns with the current window spanning both (17rem, 23rem at sm; others 10rem, 15rem).

**Chapter forms** (`form` in `lib/seasons.ts`), so the year has a shape: spring is a full **scene** (100svh); summer is **brief** (78svh, smaller heading and verse), the quiet monsoon; autumn is the **peak** (125svh, heading up to 9.5rem, verse up to 3.1rem, its journeys side by side in a two-column grid of stacked panels at lg); winter is **framed**, its heading and verse in ink on the wall beside a 4:5 window frame (max 78svh), as the year turns inward.

Chapter bodies: story 1.3fr beside facts 1fr at lg. Journey panels: framed picture 5fr beside text 7fr from sm. Journey page: article beside a 24rem sticky price panel at lg (top 7rem). Pages without a full-screen opening pad `main` by 5.5rem to clear the floating header.

### Seamless transitions
- The hero's foot darkens to night over its lowest 40%; the **Dusk** below (10rem, 14rem at sm) runs night, timber at 40%, transparent, into the wall.
- Season scenes are masked by `.scene-feather` (transparent at 0%, opaque 14% to 80%, transparent at 100%), so the night scene rises out of the wall and sinks back.
- The invitation fades in with `.scene-feather-top` (transparent to opaque over 22%) and ends on night, which the footer continues.
- Veils over scene media: radial ellipse from night at 35 to 38% to 72 to 78%; the invitation a linear night from 55% to 90%; the journey page hero 45%, 15%, 80% top to bottom.

**The No Seam Rule.** A dark scene meets the wall only through a feathered mask or a dusk gradient, never a hard edge.

## Elevation & Depth

Depth is soft and warm: long, low-opacity shadows tinted with night or kemar, glass over scenes, and no hard or offset shadows.

**Shadow Vocabulary**
- **Primary pill** (`0 12px 28px -14px rgb(74 16 16 / 0.8)`): the kemar pill's glow.
- **Window frame** (`0 24px 48px -28px rgb(26 17 12 / 0.55)`): frames sit slightly off the wall.
- **Painted rings** (`0 0 0 2px #c4892a, 0 0 0 4px #2f6b4f, 0 0 0 6px #b8321f`; slim 1.5px, 3px, 4.5px): the window pane's bands.
- **Header glass** (`0 10px 30px -18px rgb(0 0 0 / 0.6)`, with `backdrop-filter: blur(14px) saturate(1.2)` over night at 90%).
- **Price panel** (`0 30px 60px -34px rgb(26 17 12 / 0.45)`).
- **Phone enquiry bar** (`0 18px 40px -16px rgb(26 17 12 / 0.45)`, `backdrop-filter: blur(12px)`).
- **Glass on scenes**: the glass pill, the film control and season labels (`blur(8px)`).

## Shapes

Soft but not bubbly. Pills (999px) for every button, the Now tag, the film control and the phone bar. Window frames are nearly square (3px), so the timber and painted bands still read as joinery. The season label rounds only its top-right corner (0.75rem) where it sits in the frame's corner. The price panel is the one rounded panel (1.5rem). Rules are hairlines in ink at 15 to 30%; markers are 10 to 14px squares turned 45 degrees in ochre (filled, or a 2px ochre border on wall for route stops); the route between stops is a 1px dashed ochre line (6px on, 6px off).

## Components

### Pills (buttons)
Soft, warm buttons that lift slightly to the touch. Inline-flex, 3rem tall, 1.6rem horizontal padding, Alegreya Sans 600 at 1.0625rem, 0.01em, no wrap; small (header) 2.75rem tall, 1.15rem padding, 1rem. Hover lifts 2px (0.45s), active returns; colours ease over 0.35s. Links that leave the site (WhatsApp, email) carry a small outward arrow and say where they go to screen readers.
- **Primary** (kemar, white text, kemar glow; hover kemar deep): one per decision point, "Ask on WhatsApp", "Ask about this journey", "See this season's journeys".
- **Ghost** (1px ink border at 35%, ink text; hover fills ink, white text): the email alternative on the wall.
- **Light** (white, kemar text; hover parchment): the primary over dark scenes and in the header.
- **Glass** (1px white border at 45%, white at 8%, 8px blur, white text; hover white with kemar text): the alternative over dark scenes, the header's "Journeys", the journey page's "All journeys".

### Focus
3px ink outline at 3px offset on the wall; white inside `.on-dark` (header, scenes, invitation, footer). The ring follows the pill's shape.

### Site header
Fixed, floating. Wordmark in Marcellus (1.25rem, 1.5rem at sm) left; glass "Journeys" and light "Plan your journey" ("Plan" on phones) pills right. Clear over a `[data-hero]` opening; once the visitor scrolls past the hero's end less 96px it gains `data-solid` and turns to dark glass over 0.6s. Pages without a hero always show the glass.

### Window frame (signature)
A photograph in timber (12px; slim 7px, used for journey and related pictures at 4:3) with the three painted rings around the pane. Pane falls back to wall shade. Hover: the picture scales to 1.045 over 1.4s; season windows also turn the frame kemar over 500ms. The **season label** (paper at 95% with blur, Marcellus 1.25rem, Dzongkha in kemar before the English, top-right corner rounded) sits in the bottom-left corner and carries the **Now tag** (kemar pill, white Label "NOW") on the current season, rendered only in the browser so nothing shifts. The last cell is a kemar pane, "Every journey, on one sheet", whose frame turns kemar deep on hover.

### Scene
A section on night (height by chapter form): media in a `data-zoom` layer, the veil, a caption chip at the top right (alt text in sr-only), and content at the lower left: signboard title, months in Label wide, verse. Media is a film or a photograph. The FilmControl is the scene's last child.

### Films
Muted, looping, `playsInline`, `aria-hidden`, out of the tab order, over their poster still, which is a real image underneath so the scene is complete without JavaScript or motion. Only the hero film preloads (its still loads with priority); others preload nothing. Films play only while at least 12% in view and pause when they leave; a visitor's pause is kept. On first play a film fades in over its still (1.4s). Under reduced motion no film starts by itself. Every film has a **FilmControl** above the scene's veil and text: a 44px round button, white border at 55%, night at 45% with blur, pause or play icon, sr-only label, hover white with kemar icon. Every film and photograph carries caption, credit, licence, licence URL and source (`lib/videos.ts`, `lib/photos.ts`); the footer lists them in a folding "Film and photo credits".

### Verse
`Verse` hangs its lines like a thangka: a 2px ochre rod with 9px diamond ends above and below, real text between (1.4rem padding on the sheet), odd lines roman, even lines italic, listed glow words in Ochre Text on the wall or Ochre on dark. On season scenes the signboard heading and verse stand at the lower left (max 42rem) over a veil darkest at the lower left, with the caption at the top right; on journey pages the season's verse hangs left-aligned on the wall. Nothing is pinned.

### Caption chip
`.media-caption` sits every caption over a photograph or film on a small chip: night at 50% with 8px blur, 0.875rem white at 92%, 0.6rem radius, fit to its text (right-aligned chips push to the right edge). Captions stay readable over any picture.

### Season marker
At xl only, a fixed rail at the left edge in night glass: four diamond links with season names, the current season's diamond filled ochre with `aria-current="location"`. It shows only while the season chapters cross the middle 40% of the screen.

### Ruled lists and the journey index
Facts, journey labels (When, Days, From), the journey page details and the index share one anatomy: ink rule at 25% on top, ink at 15% between rows, a Label term and a body value, tabular figures, price in bold. Index rows tint white at 50% on hover; titles turn kemar and underline at 6px. The index also carries a Style column (md and up; under the title on phones), a filled ochre diamond with "Permit" where a special permit is needed, and an Ask column whose 44px link opens WhatsApp with the journey named.

### Journey panel
Slim-framed picture beside the title (Marcellus, hover kemar and underline), places in Ochre Text, a muted description, the ruled label, the permit marker when needed, then a primary pill and "The whole journey" link (2px ochre underline at 7px, hover kemar). It carries `data-journey` (the journey's short title) and `data-journey-season` so the phone bar can name it; its actions carry `data-ask`. The `stacked` variant puts a 16:10 picture above the text, for the autumn grid.

### Price panel
Paper, 1.5rem radius, 28px padding, soft shadow, sticky at lg: "From" label, price in Marcellus 3rem, the visitor-fee note, then the enquiry pair (primary and ghost).

### Phone enquiry bar
Below lg only: a floating pill 12px from the sides and bottom (respecting the safe area), paper at 90% with blur, a hairline ink border at 10%, holding a primary pill "Ask about [short journey name]" (or "Ask on WhatsApp") and a plain "Email" pill. A journey is named only after its panel has held the middle of the screen for 320ms, the label fades in (200ms), and the name clears when the visitor leaves that journey's season. It slides out of view (140%, with opacity, 500ms ease-out-soft) over the opening, from the invitation down, and while any `data-ask` element (a panel's buttons, the price panel, an empty season's invitation) is on screen, so it never doubles a visible button; it is `inert` when hidden, never appears without JavaScript, and does not animate under reduced motion.

### Invitation and footer
The invitation is a scene over the monks film: signboard heading, a plain paragraph, the light and glass enquiry pair, and WhatsApp and email written out in Marcellus 1.5rem under parchment Label-wide terms. The footer continues the night: wordmark, the price and student-project notes, and the folding credits.

### Motion
One system (`MotionRoot`), all on `--ease-out-soft` cubic-bezier(0.16, 1, 0.3, 1):
- **Inertial scroll**: Lenis, lerp 0.13, anchor offset -8px, anchor jumps 0.9s.
- **Rise** (opening lines): from 32px down and 10px blur, 1.6s, delays 200, 380, 640, 1000ms.
- **Reveal**: from 28px down and 8px blur when 10% in view (6% bottom margin); opacity and blur 1.1s, movement 1.3s; siblings stagger by 110 to 160ms.
- **Unroll**: `--unroll` runs 0 to 1 as a verse's top rises from 88% to 38% of the viewport; the lower rod travels down and the sheet is clipped to it (`clip-path: inset(0 -1rem calc((1 - var(--unroll)) * (100% - 2px)) -1rem)`), like the great thangka let down at dawn.
- **Zoom**: scene media settle from scale 1.14 to 1 across their pass through the viewport.
- **Turn**: the kora ring rotates clockwise, -60° to +90°, as it passes through the viewport (`data-turn`).
- **Shutters**: window panes open from the centre (clip-path inset(-8px 50%) to inset(-8px)), 1.1s, 120ms apart from 200ms, the current season first.
- **Scroll cue**: a 1px line that keeps falling, 2.4s loop.
- **State**: pill lift and colour, header glass (0.6s), film fade (1.4s), window picture scale (1.4s), phone bar slide (500ms).

**The Still Walk Rule.** Under `prefers-reduced-motion: reduce` there is no Lenis, no zoom, ring turn or unroll (verses hang fully open), no film autoplay, and every animation and transition runs at 0.01ms. Reveal and verse hiding exist only under `no-preference`, so nothing is ever hidden from a visitor who asked for less motion.

## Do's and Don'ts

### Do:
- **Do** let every dark scene meet the wall through `.scene-feather`, `.scene-feather-top`, a foot gradient to night or the Dusk (night, timber at 40%, transparent).
- **Do** keep the wall (#efeee9) and its plaster grain as the only ground; let night (#1a110c) carry the dark.
- **Do** set verses in Alegreya, alternate lines italic, hung between ochre rods; let them unroll, never pin them or resolve them word by word.
- **Do** keep films muted, looping, in view only, over a real poster still, with a FilmControl placed last in the scene, and credited in `lib/videos.ts`.
- **Do** set framed photographs in a window frame (12px or 7px timber, ochre, malachite and vermilion rings).
- **Do** use soft pills: primary kemar on the wall, light and glass over dark scenes, ghost as the wall's alternative.
- **Do** run all motion on cubic-bezier(0.16, 1, 0.3, 1) through MotionRoot, and keep reduced motion a complete, still page.
- **Do** write the story parts as the place in the third person; let practical and enquiry copy say "we"; write festival months as "usually".
- **Do** keep every Dzongkha string in `lib/dzongkha.ts` or the season data, paired with English, marked `lang="dz"`, for the owner to check.

### Don't:
- **Don't** end a section on a hard edge or give a section its own background colour or band.
- **Don't** put eyebrow kickers or numbered labels above headings.
- **Don't** use Dzongkha alone or as ornament; it is only ever the signboard half of an English pair.
- **Don't** autoplay sound, autoplay films for reduced-motion visitors, or ship a film without its pause control and credit.
- **Don't** use malachite or vermilion outside a window pane's rings.
- **Don't** use hard or offset shadows; shadows are long, soft and night- or kemar-tinted.
- **Don't** return to the first build's square plaques, kemar bands or brochure grid of trip cards.
- **Don't** use brand blue, blue-sky hero treatments or contour-line decoration.
- **Don't** use sacred or national emblems as decoration.

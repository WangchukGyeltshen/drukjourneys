# DrukJourneys frontend plan

Where the Next.js frontend (`web/`) stands and what the owner wants it to become. Updated as decisions are made. Last updated 2026-12-11.

## Design language (decided)

- **Soft and rounded.** Large rounded cards and photos, pill-shaped buttons and badges, brand blue for actions and accents, glacier and white page backgrounds, dark ink used for the header on hover and for photo badges.
- **Minimal decoration.** Thin single-colour line art in the brand blue at low opacity. Chosen: topographic contour lines in the margins and, blurred, behind the hero, fading out at the top and bottom so nothing ends in a hard edge. Tried and dropped: strings of prayer flags, dzong drawings and a pinned scroll-scene hero.
- **Motion, used sparingly.** Scroll reveals, card hover lifts and image zoom, underline draw-in on links, a split-text headline, a clip-path photo reveal on package pages, a short ease-in on booking pages. Only opacity and transform animate, everything honours reduced motion, and lighter versions apply on phones.
- **Navigation.** The header is transparent at rest and fills with the dark ink colour on hover or keyboard focus.
- **Wide screens.** Content is capped at 72rem. From about 1400 px wide the margins carry the contour lines.
- **Voice (to apply as chapters are built).** Editorial section headings with one word in italics, and numbered labels (01, 02, 03) as a repeating detail.

## Home page as a story (planned, in this order)

Inspired by the way a friend's site moves from mood to proof to practical detail to booking. We take the structure only. Wording, photos and layout stay our own, and nothing is invented: figures, reviews and facts must come from real data or a named source.

1. **Hero (done).** Interactive trip picker with a photo that changes with the chosen type, and a link to the package list.
2. **Packages (done).** Rounded cards with category and length badges, price row and permit badge; incomplete last row is centred.
3. **Contour lines continued behind the package list (done).** Fainter than in the hero, so the page reads as one piece.
4. **How it works (done).** A dark journey section: four chapters along one path that draws as you scroll, each with a photo or a small picture of the real screen.
5. **Know your fee (parked until the backend is ready).** A plain explanation of the Sustainable Development Fee with a public estimator. The estimator needs backend work first, so it waits (see "Backend items found while on the frontend"). A text-only explanation can be built earlier if wanted.
6. **Why Bhutan.** A short editorial statement in large type with one or two big photos. Drafted by Claude, edited by the owner.
7. **Reviews.** A strip of real traveller reviews from the system. Check what review data the API returns before designing it.
8. **Traveller's guide.** Documents we require (passport, visa, photo), permits, practical tips. Seasons and similar facts need a named source before they are written.
9. **Closing call to action.** One last prompt that sends the visitor back to the picker.

Also considered, not scheduled: a day-by-day timeline on package pages (only if packages store an itinerary), a newsletter sign-up (needs backend work), and a full-width video band.

## Backend items found while on the frontend (not started)

- **SDF age boundary bug.** `server/src/sdf/rates.ts` gives half rate up to and including age 12. Public sources say the full rate starts at 12 and the half rate is for ages 6 to 11. Needs a one-character fix and a test update.
- **Public group estimate endpoint.** `POST /sdf/calculate` handles one traveller. The estimator needs one call for several ages, using the existing group function.
- **Unconfirmed rates.** Bangladeshi and Maldivian rates (Nu 1,200 in the table) are not confirmed by a source yet. The rate table is documented as placeholders. Leave these categories out of any public estimator until confirmed.
- **Discount end date.** Public sources disagree (August 2027 or December 2029). The site must not state an end date.

## Assets and open questions

- **Photos.** Only four package photos exist. The Cultural package photo is two pictures side by side, so it is not used in the hero and looks like a collage on its card. Wanted: a single Cultural photo (for example Tiger's Nest), and photos for Pilgrimage, Adventure and Wellness so each hero choice shows its own picture. Each needs a named source for a credit line.
- **Photo credits** shown under photos once the sources are known.
- **Video.** Not required. A short, muted, looping clip could later sit in the "Why Bhutan" band or the closing call to action. If used: about 10 to 15 seconds, compressed to a few megabytes (NFR-9), with a still poster image and no sound. The footage must be the owner's own or licensed, with the source recorded. The hero stays photo-based because its photo changes with the visitor's choice.
- Custom browser-tab icon and removal of the unused default images in `web/public`.
- Set `experimental.agentUpgrade: false` in `web/next.config.ts` so `next dev` stops rewriting `web/AGENTS.md`.

## Done

- Browse page with filters, pagination, photo cards; package detail page with reviews list; per-package page titles.
- Register, sign in, sign out; sessions in httpOnly cookies; automatic refresh through a proxy; visitor IP forwarded so rate limits stay per visitor.
- Dzongkha font as an on-demand fallback and a `<Dzongkha>` wrapper (no Dzongkha content yet).
- Booking journey: book a trip, per-traveller Sustainable Development Fee, travel documents (passport, visa, photo), staff guide assignment, Stripe test card payment, confirmation with guide and vehicle, My bookings, and safe cancel for unpaid bookings. The journey is split into guided pages with a progress bar.
- Home page redesign: interactive hero (type tiles, length, dzongkhag, photo that changes), restyled package cards and section header, contour-line decoration, transparent header, motion pass.
- Next.js upgraded to 16.5.1 (fixes the critical advisories reported by `npm audit`).

## Still planned, in the proposed order

1. Finish the home page story above.
2. Staff console: manage packages, guides and vehicles; assign guides; review documents; release a guide and vehicle when a trip ends. Staff work is currently done through API scripts.
3. Reviews: writing a review for a confirmed booking; paginating the list.
4. FAQ and support contact form, then footer links to them.
5. Notifications inbox for travellers.
6. Admin: reports and the document access log.
7. Refunds, so paid bookings can be cancelled online (backend work first).
8. Style pass over the remaining pages (fee, documents, payment, sign in, register) to match the new design language.
9. End checks: accessibility and phone-width review of every page (NFR-7, NFR-8), a Content-Security-Policy header, remaining `npm audit fix` items, security notes update.

## Standing rules for this frontend

- Mobile first, works without JavaScript where it reasonably can, visible focus, targets of at least 44 px, reduced motion respected.
- The browser never calls the API directly; tokens stay in httpOnly cookies. No CORS rule is needed.
- Check this Next.js version's own docs in `web/node_modules/next/dist/docs/` before writing Next.js code (see `web/AGENTS.md`).
- Decoration is faint, aria-hidden and never carries meaning. No invented numbers, reviews or credits.

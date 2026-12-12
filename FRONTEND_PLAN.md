# DrukJourneys frontend plan

Where the Next.js frontend (`web/`) stands and what the owner wants it to become. Updated as decisions are made. Last updated 2026-12-12.

## Direction (decided 2026-12-12)

DrukJourneys becomes a **static, story-driven showcase site** for a Bhutan tour agency. It is a starting point, so it stays simple.

- **No online booking.** Visitors enquire, they do not book or pay on the site.
- **No accounts.** No sign up, no sign in, no user menu.
- **No personal documents.** Passports, visas and photos are never collected, so there is no personal data to protect.
- **No backend.** Package information lives in a data file inside `web/`. The backend has been removed from the main branch.
- **Enquiries by WhatsApp and email links.** Buttons open WhatsApp or an email with the trip name already filled in. No form service, no server.
- **The effort goes into design.** The story-driven home page, motion, photography and video are the product.
- **The old booking system is preserved**, not deleted: the git tag `v1-booking-system` marks the last version that had it, and its documents are in `docs/v1-booking-system/`.

## Design language (decided)

- **Soft and rounded.** Large rounded cards and photos, pill-shaped buttons and badges, brand blue for actions and accents, glacier and white page backgrounds, dark ink for the header on hover, for photo badges and for the dark story scenes.
- **Minimal decoration.** Thin single-colour line art in the brand blue at low opacity: topographic contour lines in the margins and, blurred, behind the hero. Tried and dropped: strings of prayer flags, dzong drawings, a pinned scroll-scene hero, a scrolling ticker, fades between sections.
- **Motion, used sparingly.** Scroll reveals, card hover lifts and image zoom, underline draw-in on links, split-text headline, a path that draws itself as you scroll, a slowly zooming still behind the video. Only opacity and transform animate, reduced motion is honoured, and infinite animations only run when the visitor has not asked for less motion.
- **Navigation.** The header is transparent at rest and fills with the dark ink colour on hover or keyboard focus.
- **Wide screens.** Content is capped at 72rem. From about 1400 px wide the margins carry the contour lines.
- **Voice.** Editorial headings with one emphasised word, numbered labels (01, 02, 03) as a repeating detail, general wording with no invented figures, reviews or credits.

## Home page story (in order on the page)

1. **Hero (done).** Interactive trip picker with a photo that changes with the chosen type.
2. **Packages (done).** Rounded cards with category and length badges, price and permit badge, contour lines behind.
3. **How it works (done).** Dark journey section with a path that draws itself: choose a trip, tell us your plans, we shape the trip, meet your guide.
4. **Why Bhutan (done).** Dark video scene (13 seconds cut from four stock clips) with a headline, then three photo cards, all on one dark background.
5. **Good to know (done).** Four notes: visitor fees, special permits, guide and vehicle, what to send us. No fee amounts or discount end dates.
6. **Closing call to action (done).** Headline over a faded still with the WhatsApp and email buttons.

Removed from the story: the Sustainable Development Fee estimator and the reviews strip (both needed the backend). The fee can be explained in words with a link to the official source.

## Work for the static pivot

Done:
1. Tagged the booking system in git as `v1-booking-system`.
2. Packages moved into `web/src/lib/packages.ts`, API calls removed.
3. Account and booking pages and code removed. WhatsApp and email enquiry buttons added (placeholder contact details in `web/src/lib/contact.ts`).
4. "How it works" and the other wording rewritten for enquiries.
5. Story finished: "Good to know" and the closing call to action.
6. Backend removed from the main branch: `server/`, the database setup, backups, Stripe packages and old settings. The requirement documents moved to `docs/v1-booking-system/` and the README rewritten.

7. Home page made fully static: the trip picker and filters now work in the browser, and the build shows `/` as static.

Hosting decision: **Netlify or Vercel**. No static export is needed, and image resizing stays on.

Still to do, in this order:
1. **Polish that needs no input:** custom favicon, stop `next dev` rewriting `web/AGENTS.md` (`experimental.agentUpgrade: false`), `npm audit fix`, and an accessibility and phone-width review of every page.
2. **Real contact details** in `web/src/lib/contact.ts` (WhatsApp number and email).
3. **Real content review:** package text, prices, lengths and permit notes in `web/src/lib/packages.ts`.
4. **Real media:** replace stand-in photos and the film if needed, with credits.
5. **Deploy** to Netlify or Vercel and test on a real phone.

## Assets and open questions

- **Photos.** Only four package photos exist and the Cultural one is a two-picture collage. Wanted: a single Cultural photo and photos for Pilgrimage, Adventure and Wellness. Each needs a named source for a credit line before launch.
- **Video.** The Why Bhutan video is cut from stock clips the owner supplied. Record the source of each clip before launch.
- **Contact details.** WhatsApp number and email address are placeholders in `web/src/lib/contact.ts`.
- **Package data.** Titles, descriptions, prices and permit notes are copied from the current database. The owner should review them, since they become the content of the site.
- **Project documents.** The SRS, PRD and SDD now live in `docs/v1-booking-system/` as the record of version 1. They do not describe the current site.
- Set `experimental.agentUpgrade: false` in `web/next.config.ts` so `next dev` stops rewriting `web/AGENTS.md`.

## Standing rules for this frontend

- Mobile first, works without JavaScript where it reasonably can, visible focus, targets of at least 44 px, reduced motion respected.
- Check this Next.js version's own docs in `web/node_modules/next/dist/docs/` before writing Next.js code (see `web/AGENTS.md`).
- Decoration is faint, aria-hidden and never carries meaning. No invented numbers, reviews or credits.

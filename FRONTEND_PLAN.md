# DrukJourneys frontend plan

Where the Next.js frontend (`web/`) stands and what the owner wants it to become. Updated as decisions are made. Last updated 2026-12-12.

## Direction (decided 2026-12-12)

DrukJourneys becomes a **static, story-driven showcase site** for a Bhutan tour agency. It is a starting point, so it stays simple.

- **No online booking.** Visitors enquire, they do not book or pay on the site.
- **No accounts.** No sign up, no sign in, no user menu.
- **No personal documents.** Passports, visas and photos are never collected, so there is no personal data to protect.
- **No backend needed to run the site.** Package information lives in a data file inside `web/`. The site can be hosted as plain static pages.
- **Enquiries by WhatsApp and email links.** Buttons open WhatsApp or an email with the trip name already filled in. No form service, no server.
- **The effort goes into design.** The story-driven home page, motion, photography and video are the product.
- **The old booking system is preserved**, not deleted: a git tag marks the last version that had it (`v1-booking-system`), and the `server/` folder stays in the repository, unused by the website.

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
3. **How it works (done, needs rewriting).** Dark journey section with a path that draws itself. It still describes the old booking flow (upload documents, pay, meet your guide). Rewrite it as the enquiry journey: choose a trip, tell us your plans, we shape the trip, meet your guide.
4. **Why Bhutan (done).** Dark video scene (13 seconds cut from four stock clips) with a headline, then three photo cards, all on one dark background.
5. **Traveller's guide (next).** What to expect and prepare. Use only facts from our own site or with a named source. Do not state fee amounts or discount end dates.
6. **Closing call to action.** One last prompt with the WhatsApp and email buttons.

Removed from the story: the Sustainable Development Fee estimator and the reviews strip (both needed the backend). The fee can be explained in words with a link to the official source.

## Work to do for the static pivot (in this order)

1. Tag the current state in git: `v1-booking-system`.
2. Move the packages into a local data file and replace the API calls in `web/src/lib/api.ts`. Packages keep the same fields so the cards and pages keep working.
3. Remove account and booking pages and code: `login`, `register`, `bookings`, the booking panel, fee summary, documents and payment helpers, the session and proxy code, the user menu.
4. Add the contact action: WhatsApp and email buttons with the trip name filled in, on each package page, in the header and in the closing section. Needs the real WhatsApp number and email address from the owner.
5. Rewrite "How it works" for enquiries and remove the booking wording across the site (hero promises, package page, footer).
6. Finish the story: traveller's guide, closing call to action.
7. Make the site fully static: remove the need for the API at build time and for runtime server features, so it can be exported as plain pages.
8. Final polish: photo credits for the real photos, favicon and unused default images in `web/public`, accessibility and phone-width review, performance check of the video and images.

## Assets and open questions

- **Photos.** Only four package photos exist and the Cultural one is a two-picture collage. Wanted: a single Cultural photo and photos for Pilgrimage, Adventure and Wellness. Each needs a named source for a credit line before launch.
- **Video.** The Why Bhutan video is cut from stock clips the owner supplied. Record the source of each clip before launch.
- **Contact details.** WhatsApp number and email address, needed for step 4.
- **Package data.** Titles, descriptions, prices and permit notes are copied from the current database. The owner should review them, since they become the content of the site.
- **Project documents.** The SRS, PRD and SDD describe the booking system and will no longer match the website. Decide later whether to update them or keep them as the record of version 1.
- Set `experimental.agentUpgrade: false` in `web/next.config.ts` so `next dev` stops rewriting `web/AGENTS.md`.

## Standing rules for this frontend

- Mobile first, works without JavaScript where it reasonably can, visible focus, targets of at least 44 px, reduced motion respected.
- Check this Next.js version's own docs in `web/node_modules/next/dist/docs/` before writing Next.js code (see `web/AGENTS.md`).
- Decoration is faint, aria-hidden and never carries meaning. No invented numbers, reviews or credits.

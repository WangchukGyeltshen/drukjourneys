# DrukJourneys frontend plan

Where the Next.js frontend (`web/`) stands and what the owner wants it to become. Updated as decisions are made. Last updated 2026-12-12 (the sacred year, walked; critique round 2).

## Direction (decided 2026-12-12)

DrukJourneys becomes a **static, story-driven showcase site** for a Bhutan tour agency. It is a starting point, so it stays simple.

- **No online booking.** Visitors enquire, they do not book or pay on the site.
- **No accounts.** No sign up, no sign in, no user menu.
- **No personal documents.** Passports, visas and photos are never collected, so there is no personal data to protect.
- **No backend.** Package information lives in a data file inside `web/`. The backend has been removed from the main branch.
- **Enquiries by WhatsApp and email links.** Buttons open WhatsApp or an email with the trip name already filled in. No form service, no server.
- **The effort goes into design.** The story-driven home page, motion, photography and video are the product.
- **The old booking system is preserved**, not deleted: the git tag `v1-booking-system` marks the last version that had it, and its documents are in `docs/v1-booking-system/`.

## Design language (evolved 2026-12-12: "the sacred year, walked")

The Dzong walls materials, softened into a slow pilgrimage. `DESIGN.md` describes it in full. In short:

- **A walk, not a brochure.** The page is walked like a kora: full-screen films and photographs dissolve into each other through feathered edges and dusk gradients (lime-wash paper, timber, kemar night), so no section ends in a hard line.
- **Verses.** Short verses in Alegreya, alternating upright and italic lines, hang between two ochre rods like a thangka and unroll top to bottom as the visitor reaches them, the way the great thangka is let down at dawn. Nothing is pinned. The opening verse is a kora ring: its season lines run clockwise around "Here the year is walked, not counted." and the ring turns as the visitor scrolls.
- **Bilingual signboard headings.** Dzongkha (Jomolhari) sits above the English heading (Marcellus). Body text is Alegreya Sans. The Dzongkha strings live in `web/src/lib/dzongkha.ts` and the owner checks them.
- **Pills and glass.** Buttons are soft pills. The header floats: clear over a full-screen opening, dark glass once the visitor walks on. Photographs of journeys keep the timber window frames.
- **Plain words for culture.** Each season explains its words (dzong, tshechu, cham, lhakhang, drubchen) in a short gloss marked with an ochre diamond.
- **Voice.** The story parts speak as the place itself, in the third person. The practical and enquiry parts may say "we". No invented figures; festival months are given as "usually".
- **Motion** (`web/src/components/motion-root.tsx`): Lenis smooth scrolling, content arriving out of a soft blur, scene media settling from a slight zoom, verses unrolling like a thangka, the opening kora ring turning, the season windows opening like shutters with the current season first. Films play only while in view and have a pause button. Visitors who ask for less motion get plain scrolling, stills instead of films, and everything already in place.

## Home page story (in order on the page)

1. **Opening.** A full-screen film of the kora at the Memorial Chorten, the Dzongkha name, "Walk the sacred year of Bhutan" and a scroll cue.
2. **Opening verse.** "Here the year is walked, not counted…", with a line explaining what a kora is.
3. **Four windows onto the year.** One window per season plus a maroon one for every journey. The current season is marked "Now"; a small script in the layout picks it before the first paint.
4. **Four season scenes** (`web/src/lib/seasons.ts`). Each opens with a full-screen film or photograph, its signboard heading and verse, then the story, a plain-words gloss, a few facts and the journeys of that season, each with "Ask about this journey". Each season has its own form: spring a full scene, summer brief, autumn the peak (taller, larger, its journeys side by side, with the cham film), winter framed on the wall. A season with no journey of its own invites a custom trip. On wide screens a season marker at the left shows where the visitor is in the year. The windows' button goes to this season's journeys, or to the next season that has some.
5. **Every journey, on one sheet.** A ruled table of every journey, in the order of the year, with its style, a permit marker and an Ask link.
6. **Before you ask.** Four practical notes: visitor fees (linking to the current rates, `VISITOR_FEE_URL` in `web/src/lib/contact.ts`), special permits, guide and vehicle, what to send.
7. **Invitation.** "Plan your journey" over a film of young monks at study, with the WhatsApp and email buttons and the contact details written out.
8. **Footer** with the film and photo credits the licences require, folded under "Film and photo credits".

Each journey page (`web/src/app/packages/[id]/page.tsx`) is a chapter of the same walk: a full-screen photograph, its own verse (treks have their own; others fall back to the season's), the description, the route, the facts, the price, related journeys and "Begin this journey". On phones a floating bar keeps "Ask on WhatsApp" and "Email" in reach and names the journey in view.

Each trip in `web/src/lib/packages.ts` lists its `seasons` and a `when` line. Its full panel sits in the first season listed; in its other seasons it is a short row linking to that panel. A new trip appears in its chapters and in the table without other changes.

Removed from the story earlier: the Sustainable Development Fee estimator and the reviews strip (both needed the backend).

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

- **Photos.** All photos in `web/public/photos/`, for seasons and journeys, are licensed stand-ins from Wikimedia Commons, credited in the footer (`web/src/lib/photos.ts`). The old uncredited package photos were removed. Replace them with the agency's own photos when there are some.
- **Films.** The four films in `web/public/video/` (kora, cham, courtyard dance, young monks) are short, muted, trimmed clips from Wikimedia Commons under CC BY and CC BY-SA, each with a poster image and credited in the footer (`web/src/lib/videos.ts`). The owner should check they are respectful to show. The older video in `web/public/story/` is unused: delete it, or record its sources if it comes back.
- **Glosses and verses.** The plain-words glosses and the verses in `web/src/lib/seasons.ts`, and the journey verses in `web/src/lib/packages.ts`, are marked OWNER TO CHECK.
- **Trek details.** `difficulty`, `highestPoint` and the day-by-day `outline` in `web/src/lib/packages.ts` are empty and marked OWNER TO FILL; each shows on the journey page once filled.
- **Visitor fee link.** `VISITOR_FEE_URL` points to bhutan.travel; the owner should confirm the exact page with current rates.
- **Left for later (from the critique):** say what the "From" price covers, and who replies to enquiries and how fast.
- **To check (owner):** the Dzongkha in `web/src/lib/dzongkha.ts`, the festival and crane months in `web/src/lib/seasons.ts`, and each trip's seasons in `web/src/lib/packages.ts`.
- **Contact details.** WhatsApp number and email address are placeholders in `web/src/lib/contact.ts`. A production build prints a warning while they are still placeholders.
- **Package data.** Titles, descriptions, prices and permit notes are copied from the current database. The owner should review them, since they become the content of the site.
- **Project documents.** The SRS, PRD and SDD now live in `docs/v1-booking-system/` as the record of version 1. They do not describe the current site.

## Standing rules for this frontend

- Mobile first, works without JavaScript where it reasonably can, visible focus, targets of at least 44 px, reduced motion respected.
- Check this Next.js version's own docs in `web/node_modules/next/dist/docs/` before writing Next.js code (see `web/AGENTS.md`).
- Decoration is faint, aria-hidden and never carries meaning. No invented numbers, reviews or credits.

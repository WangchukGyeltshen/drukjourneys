# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

International travellers planning a trip to Bhutan, mostly on a phone or laptop while comparing operators and deciding whether Bhutan is for them. Many are first-timers who do not yet know how travel in Bhutan works (guides, visitor fees, permits, festival dates). A strong secondary group chose Bhutan for its living culture and wants to feel it before they enquire.

Their job on the site: understand what a trip here is like, find one that fits, and start a conversation with the agency.

## Product Purpose

The website of a Bhutan tour agency (DrukJourneys). It presents the agency's trips and makes the case for travelling in Bhutan, then hands the visitor to a WhatsApp message or an email with the trip name filled in. Success is a visitor who sends an enquiry.

It is built to work as a real agency's site. It is currently also a student project at the College of Science and Technology, Royal University of Bhutan; the footer says so, and that note is temporary.

## Positioning

A Bhutanese agency telling Bhutan's story from the inside: the country's culture, seasons and places come first, and the trips are presented as part of that story rather than as a catalogue.

## Operating Context

- Visitors arrive from search or a shared link, read on a phone or laptop, and leave to WhatsApp or their email app to enquire.
- The agency replies by WhatsApp or email and plans the trip with the traveller. Nothing is booked or paid on the site.

## Capabilities and Constraints

- Static site: Next.js 16, React 19, Tailwind CSS 4, in `web/`. Hosting planned on Netlify or Vercel.
- No booking, payments, accounts, forms or backend. No personal data collected.
- Trips live in `web/src/lib/packages.ts` (title, description, dzongkhags in route order, category, length, price, permit flag, photo). The trip list will grow and change; design for more than four.
- Enquiries go through `web/src/lib/contact.ts` (WhatsApp link and mailto, with the trip name pre-filled).
- Dzongkha text is supported: strings live in `web/src/lib/dzongkha.ts` and the seasons, always marked `lang="dz"` and set in Jomolhari (loaded without preloading); bilingual headings use `BilingualHeading`.
- Terminology: "dzongkhag" is the district; "tshechu" the religious festival. Explain both in plain words where visitors meet them.
- Open: the real WhatsApp number and email are placeholders. Package text, prices and lengths are sample content to be reviewed.

## Brand Commitments

- Name: DrukJourneys.
- The owner's brief (binding): the site is **story-driven** and **feels very Bhutanese**.
- Narrative voice: the place itself. An editorial, documentary third person in the story parts, with no "I" or "we" there. Practical and enquiry copy may speak as the agency.
- Honesty: no invented figures, reply times, reviews, credits or claims. Fees and permits are disclosed, never hidden.
- Cultural care: Dzongkha text, festival dates, symbols, colours with sacred meaning and photos of ritual are checked by the owner, who reads Dzongkha, before launch. Avoid clichés ("last Shangri-La", "happiest country") and avoid using sacred or national emblems as decoration.

## Evidence on Hand

- Photos: four package photos in `web/public/packages/` (one, `paro-thimphu-cultural.jpg`, is a two-picture collage; the location of `snowman-trek.jpg` is unverified). A stock stand-in video and poster in `web/public/story/`.
- Licensed stand-in photos may be used until the agency has its own, each with its source, licence and location recorded.
- No testimonials, reviews, guide names or portraits, licence number or address yet. Do not fabricate them.

## Product Principles

1. Bhutan first, catalogue second: every trip is introduced through the place and the season it belongs to.
2. Tell the truth plainly: say what is known, mark what is approximate, and never invent.
3. One clear next step: when a visitor is ready, enquiring is obvious and carries the trip with it.
4. Respect what is sacred: culture is shown with care, captioned and checked, never used as ornament.

## Accessibility & Inclusion

- WCAG 2.2 AA as the target: readable contrast, full keyboard use, visible focus, meaningful alt text for content images.
- Reduced motion honoured everywhere, and looping motion can be paused.
- Works on slow mobile connections: heavy media is optional and never blocks reading.

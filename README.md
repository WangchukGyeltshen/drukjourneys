# DrukJourneys

A story-driven website for a Bhutan tour agency. Visitors browse the trips, read why Bhutan is worth the journey, and send an enquiry by WhatsApp or email. There are no accounts, bookings or payments, and no personal data is collected.

Built as a student project for the Bachelor of Engineering in Software Engineering program at the College of Science and Technology (CST), Royal University of Bhutan.

## What is on the site

- **Home page**, told as a story: an interactive trip picker, the packages, how an enquiry works, a short film and photos on why Bhutan, practical notes, and a closing call to action.
- **A page for each package**, with an enquiry box that opens WhatsApp or an email with the trip name already filled in.

## Tech stack

| Part | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org/) 16 with React 19 |
| Styling | Tailwind CSS 4 |
| Fonts | Bricolage Grotesque and Source Sans 3 (loaded through `next/font`) |
| Content | Plain TypeScript data files, no database or API |

## Running it locally

You need Node.js (LTS). From the repository root:

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:3001. To check a production build:

```bash
npm run build
```

## Where to change things

| To change | Edit |
|---|---|
| The trips (titles, text, prices, photos) | `web/src/lib/packages.ts` |
| WhatsApp number and email address | `web/src/lib/contact.ts` |
| Photos and the film | `web/public/packages/` and `web/public/story/` |
| Colours and motion | `web/src/app/globals.css` |
| The home page sections | `web/src/components/` (`how-it-works.tsx`, `why-bhutan.tsx`, `traveller-guide.tsx`, `closing-cta.tsx`) |

## Before launch

- Replace the **placeholder** WhatsApp number and email in `contact.ts`.
- Review the sample package text, prices and lengths in `packages.ts`.
- Replace the stand-in photos and film in `web/public/` with ones the agency owns or is licensed to use, and credit their sources.
- Add a custom browser-tab icon.

See [`FRONTEND_PLAN.md`](./FRONTEND_PLAN.md) for the design decisions and the remaining plan.

## History

Version 1 was a full booking platform (Hono, PostgreSQL, Stripe, document uploads). It is kept in the git tag `v1-booking-system`, and its requirements, design and security documents are in [`docs/v1-booking-system/`](./docs/v1-booking-system/).

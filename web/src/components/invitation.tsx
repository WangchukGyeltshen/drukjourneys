import { BilingualHeading } from '@/components/bilingual-heading'
import { FilmControl, SceneVideo } from '@/components/scene-video'
import { EnquiryButtons } from '@/components/enquiry-buttons'
import { CONTACT_EMAIL, VISITOR_FEE_URL, WHATSAPP_NUMBER } from '@/lib/contact'
import { DZ } from '@/lib/dzongkha'
import { VIDEOS } from '@/lib/videos'

/**
 * The close of the year: the invitation to ask. This is the agency speaking,
 * so it may say "we". The practical notes are only things true of every trip,
 * with no amounts or rules that would need a source.
 */
const NOTES = [
  {
    title: 'Visitor fees',
    text: 'Most visitors pay a daily government fee for each night in Bhutan, with lower rates for children. It is not part of the journey price. We explain the amounts for your dates.',
    link: { href: VISITOR_FEE_URL, label: 'Current rates from the Department of Tourism' },
  },
  {
    title: 'Special permits',
    text: 'Some journeys, such as treks in remote regions, need a special permit. They are marked, and we arrange the permit with you.',
  },
  {
    title: 'Guide and vehicle',
    text: 'Every journey comes with a licensed local guide and a vehicle, so you are never working out the roads or the customs alone.',
  },
  {
    title: 'What to send us',
    text: 'Your dates, how many people are travelling and what you would like to see. That is enough to start.',
  },
] as const

/** "97517123456" reads as "+975 17123456". */
function formatPhone(digits: string): string {
  return `+${digits.slice(0, 3)} ${digits.slice(3)}`
}

type InvitationProps = {
  /** On a journey's own page, the buttons name that journey. */
  trip?: { title: string; durationDays: number }
}

/**
 * The end of the walk: the invitation to ask, over young monks at their
 * texts. The page closes here, with the contact details written out.
 */
export function Invitation({ trip }: InvitationProps) {
  const film = VIDEOS.monks
  return (
    <section id="plan" aria-labelledby="plan-heading" className="on-dark relative scroll-mt-0 overflow-hidden text-white">
      <figure className="scene-feather-top absolute inset-0 bg-night">
        <div data-zoom suppressHydrationWarning className="absolute inset-0 will-change-transform">
          <SceneVideo video={film} id="film-plan" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(26_17_12/0.55),rgb(26_17_12/0.82)_45%,rgb(26_17_12/0.9))]" />
        <figcaption className="media-caption absolute bottom-7 left-4 z-10 max-w-[55%] sm:left-8">
          <span className="sr-only">{film.alt}. </span>
          {film.caption}
        </figcaption>
      </figure>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-5xl flex-col items-center justify-center px-4 py-32 text-center">
        <BilingualHeading
          id="plan-heading"
          level="h2"
          dzongkha={DZ.greeting}
          className="reveal text-5xl leading-[1.02] sm:text-8xl"
        >
          {trip ? 'Begin this journey' : 'Plan your journey'}
        </BilingualHeading>
        <p suppressHydrationWarning className="reveal mt-8 max-w-xl text-pretty text-xl leading-relaxed text-white/90" style={{ ['--d' as string]: '120ms' }}>
          Tell us your dates and who is travelling. We reply with a route, your guide and vehicle, and the visitor fees
          for those dates, so you know the whole cost before anything is fixed.
        </p>
        <div suppressHydrationWarning className="reveal mt-10" style={{ ['--d' as string]: '220ms' }}>
          <EnquiryButtons tone="dark" trip={trip} label={trip ? 'Ask about this journey' : 'Ask on WhatsApp'} />
        </div>
        <dl suppressHydrationWarning className="reveal mt-14 grid gap-6 text-lg sm:grid-cols-2 sm:gap-16" style={{ ['--d' as string]: '320ms' }}>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.25em] text-parchment">WhatsApp</dt>
            <dd className="mt-1 font-display text-2xl tabular-nums">{formatPhone(WHATSAPP_NUMBER)}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.25em] text-parchment">Email</dt>
            <dd className="mt-1 font-display text-2xl break-all">{CONTACT_EMAIL}</dd>
          </div>
        </dl>
      </div>
      <FilmControl filmId="film-plan" className="bottom-6 right-4 sm:right-8" />
    </section>
  )
}

/** The four practical notes, just before the invitation, so the page ends on the ask. */
export function BeforeYouAsk() {
  return (
    <section aria-labelledby="before-heading">
      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-8 sm:px-8 sm:pb-36">
        <h2 id="before-heading" suppressHydrationWarning className="reveal font-display text-4xl leading-tight text-balance sm:text-6xl">
          Before you ask
        </h2>
        <dl className="mt-12 grid gap-x-16 sm:grid-cols-2">
          {NOTES.map((note, index) => (
            <div key={note.title} suppressHydrationWarning className="reveal border-t border-ink/20 py-8" style={{ ['--d' as string]: `${(index % 2) * 120}ms` }}>
              <dt className="font-display text-2xl sm:text-3xl">{note.title}</dt>
              <dd className="mt-3 max-w-prose text-pretty text-lg text-muted">
                {note.text}
                {'link' in note && note.link ? (
                  <a
                    href={note.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex min-h-11 w-fit items-center font-semibold text-ink underline decoration-ochre decoration-2 underline-offset-[6px] hover:text-kemar"
                  >
                    {note.link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

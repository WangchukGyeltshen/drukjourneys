import { PHOTOS } from '@/lib/photos'
import { VIDEOS } from '@/lib/videos'

const CREDITS = [...Object.values(VIDEOS), ...Object.values(PHOTOS)]

/**
 * The foot of the page, in the dusk after the invitation. The credits are
 * required by the licences of the stand-in films and photographs; they fold
 * away so the page still ends on the invitation, but stay one click away.
 */
export function SiteFooter() {
  return (
    <footer className="on-dark bg-night text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 text-base text-pretty sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-3">
          <p className="font-display text-2xl text-white">DrukJourneys</p>
          <p>Prices are in US dollars. Government visitor fees are not included.</p>
          <p>DrukJourneys is a student project at the College of Science and Technology, Royal University of Bhutan.</p>
        </div>
        <details className="credits self-start">
          <summary className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-parchment hover:text-white">
            Film and photo credits
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 transition-transform [details[open]_&]:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </summary>
          <ul className="mt-4 space-y-1.5 text-sm">
            {CREDITS.map((item) => (
              <li key={item.src}>
                {item.caption}: {item.credit},{' '}
                <a href={item.licenceUrl} className="underline underline-offset-4 hover:text-white" rel="license noopener noreferrer" target="_blank">
                  {item.licence}
                </a>
                , via{' '}
                <a href={item.source} className="underline underline-offset-4 hover:text-white" rel="noopener noreferrer" target="_blank">
                  Wikimedia Commons
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}

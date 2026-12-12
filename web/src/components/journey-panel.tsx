import Link from 'next/link'
import { LeaveIcon } from '@/components/arrow-icon'
import { WindowFrame } from '@/components/window-frame'
import { enquiryFor } from '@/lib/contact'
import { formatDuration, formatPlaces, formatPrice } from '@/lib/format'
import type { TourPackage } from '@/lib/packages'

/**
 * One journey inside its season: a framed picture and a ruled label that
 * puts when, how long, the price and any permit in the same places on every
 * journey, so they compare at a glance. Stacked, the picture sits above the
 * label, for panels set side by side. The data attributes tell the phone
 * enquiry bar which journey is on screen, and where its own buttons are.
 */
export function JourneyPanel({ pkg, stacked = false }: { pkg: TourPackage; stacked?: boolean }) {
  const ask = enquiryFor(pkg)
  return (
    <article
      id={`journey-${pkg.id}`}
      data-journey={pkg.shortTitle}
      data-journey-title={pkg.title}
      data-journey-days={pkg.durationDays}
      data-journey-season={pkg.seasons[0]}
      className={`grid scroll-mt-24 gap-7 ${stacked ? '' : 'sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-12'}`}
    >
      {pkg.photo ? (
        <Link href={`/packages/${pkg.id}`} tabIndex={-1} aria-hidden="true" suppressHydrationWarning className="reveal group block self-start">
          <WindowFrame
            photo={pkg.photo}
            decorative
            sizes={stacked ? '(min-width: 1024px) 600px, 100vw' : '(min-width: 1024px) 460px, (min-width: 640px) 40vw, 100vw'}
            className={`slim ${stacked ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
          />
        </Link>
      ) : null}
      <div suppressHydrationWarning className="reveal" style={{ ['--d' as string]: '120ms' }}>
        <h4 className="font-display text-3xl leading-tight text-balance sm:text-4xl">
          <Link href={`/packages/${pkg.id}`} className="inline-block py-1 underline-offset-[6px] hover:text-kemar hover:underline">
            {pkg.title}
          </Link>
        </h4>
        <p className="mt-1.5 font-medium text-ochre-text">{formatPlaces(pkg.dzongkhags)}</p>
        <p className="mt-4 max-w-prose text-pretty text-muted">{pkg.description}</p>
        <dl className="mt-6 grid grid-cols-2 border-t border-ink/25 text-base sm:grid-cols-[1.6fr_0.7fr_1fr]">
          <div className="col-span-2 border-b border-ink/15 py-3 pr-4 sm:col-span-1">
            <dt className="text-sm font-bold uppercase tracking-wider text-muted">When</dt>
            <dd className="text-pretty">{pkg.when}</dd>
          </div>
          <div className="border-b border-ink/15 py-3 pr-4">
            <dt className="text-sm font-bold uppercase tracking-wider text-muted">Days</dt>
            <dd className="tabular-nums">{formatDuration(pkg.durationDays)}</dd>
          </div>
          <div className="border-b border-ink/15 py-3">
            <dt className="text-sm font-bold uppercase tracking-wider text-muted">From</dt>
            <dd className="font-bold tabular-nums">{formatPrice(pkg.basePrice, pkg.currency)}</dd>
          </div>
        </dl>
        {pkg.requiresSpecialPermit ? (
          <p className="mt-4 flex items-center gap-3 text-base font-medium">
            <span aria-hidden="true" className="inline-block size-2.5 rotate-45 bg-ochre" />
            Needs a special permit. We arrange it with you.
          </p>
        ) : null}
        <div data-ask className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={ask.whatsapp} target="_blank" rel="noopener noreferrer" className="pill pill-primary">
            Ask about this journey
            <LeaveIcon />
            <span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
          </a>
          <Link
            href={`/packages/${pkg.id}`}
            className="inline-flex min-h-11 items-center font-semibold underline decoration-ochre decoration-2 underline-offset-[7px] hover:text-kemar"
          >
            The whole journey<span className="sr-only">: {pkg.title}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

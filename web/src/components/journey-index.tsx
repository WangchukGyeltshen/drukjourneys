import Link from 'next/link'
import { PACKAGES } from '@/lib/packages'
import { SEASONS, type SeasonId } from '@/lib/seasons'
import { formatDuration, formatPrice } from '@/lib/format'

/** "Spring and Autumn", or "All year" for a journey that runs in every season. */
function seasonNames(ids: readonly SeasonId[]): string {
  if (ids.length === SEASONS.length) return 'All year'
  const names = SEASONS.filter((season) => ids.includes(season.id)).map((season) => season.name)
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]
}

/**
 * Every journey on one sheet, in the order of the year, for the visitor who
 * wants to compare. Each title opens that journey's own page. It grows with
 * the list of trips.
 */
export function JourneyIndex() {
  const rows = SEASONS.flatMap((season) => PACKAGES.filter((pkg) => pkg.seasons[0] === season.id))

  return (
    <section id="journeys" aria-labelledby="journeys-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-8 sm:py-32">
        <div suppressHydrationWarning className="reveal">
          <h2 id="journeys-heading" className="font-display text-4xl leading-tight text-balance sm:text-6xl">
            Every journey, on one sheet
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-lg text-muted">
            Prices are in US dollars, before government visitor fees.
          </p>
        </div>

        <table suppressHydrationWarning className="reveal mt-12 w-full border-collapse text-left" style={{ ['--d' as string]: '150ms' }}>
          <caption className="sr-only">Every journey, its seasons, length and starting price</caption>
          <thead>
            <tr className="border-b border-ink/30 text-sm font-bold uppercase tracking-wider text-muted">
              <th scope="col" className="py-3 pr-4 font-bold">Journey</th>
              <th scope="col" className="hidden py-3 pr-4 font-bold sm:table-cell">Seasons</th>
              <th scope="col" className="py-3 pr-4 text-right font-bold">Days</th>
              <th scope="col" className="py-3 text-right font-bold">From</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((pkg) => (
              <tr key={pkg.id} className="border-b border-ink/15 align-baseline transition-colors hover:bg-white/50">
                <th scope="row" className="py-5 pr-4 font-normal">
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="inline-flex min-h-11 items-center font-display text-xl leading-snug underline-offset-[6px] hover:text-kemar hover:underline sm:text-2xl"
                  >
                    {pkg.title}
                  </Link>
                  <span className="block text-base text-ochre-text sm:hidden">{seasonNames(pkg.seasons)}</span>
                </th>
                <td className="hidden py-5 pr-4 text-ochre-text sm:table-cell">{seasonNames(pkg.seasons)}</td>
                <td className="py-5 pr-4 text-right tabular-nums whitespace-nowrap">{formatDuration(pkg.durationDays)}</td>
                <td className="py-5 text-right font-bold tabular-nums whitespace-nowrap">
                  {formatPrice(pkg.basePrice, pkg.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

import Link from 'next/link'
import { NowLink, NowTag } from '@/components/now-tag'
import { WindowFrame } from '@/components/window-frame'
import { PACKAGES } from '@/lib/packages'
import { PHOTOS, type Photo } from '@/lib/photos'
import { SEASONS, getSeason, type SeasonId } from '@/lib/seasons'

// Which picture each season shows in its window. The window of the current
// season is the tall one and opens first; globals.css arranges the grid from
// the data-now mark that the script in the root layout puts on <html>.
const WINDOWS: { season: SeasonId; photo: Photo; focus?: string }[] = [
  { season: 'spring', photo: PHOTOS.paroTshechu, focus: '70% 50%' },
  { season: 'summer', photo: PHOTOS.phobjikhaGreen },
  { season: 'autumn', photo: PHOTOS.rinpungDzong, focus: '62% 50%' },
  { season: 'winter', photo: PHOTOS.cranes, focus: '50% 40%' },
]

/** The season's "good for" line, so the windows say which season suits which trip. */
function goodFor(facts: readonly { label: string; text: string }[]) {
  return facts.find((fact) => fact.label === 'Good for')?.text
}

export function SeasonWindows() {
  // Which seasons hold the full panel of at least one journey.
  const stops = SEASONS.map((season) => ({
    id: season.id,
    name: season.name,
    hasJourneys: PACKAGES.some((pkg) => pkg.seasons[0] === season.id),
  }))
  return (
    <section id="windows" aria-labelledby="windows-heading" className="relative">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pb-24 pt-10 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:items-center lg:gap-16 lg:pb-36">
        <div suppressHydrationWarning className="reveal">
          <h2 id="windows-heading" className="font-display text-4xl leading-[1.05] text-balance sm:text-6xl">
            Four windows onto the year
          </h2>
          <p className="mt-6 max-w-md text-pretty text-xl leading-relaxed text-muted">
            Each season opens onto its own valleys, its own festival and the journeys that run in it. Step through the one
            you want to travel in.
          </p>
          <div className="mt-8">
            <NowLink className="pill pill-primary" seasons={stops} />
          </div>
        </div>

        <nav aria-label="Seasons">
          <ul className="season-windows grid grid-cols-2 gap-4 sm:gap-5 lg:h-[38rem] lg:grid-cols-[1.1fr_1fr_1fr] lg:grid-rows-2">
            {WINDOWS.map((w, index) => {
              const season = getSeason(w.season)
              return (
                <li key={w.season} data-season={w.season} className="season-window">
                  <Link href={`#${season.id}`} className="group relative block h-full">
                    <WindowFrame
                      photo={w.photo}
                      decorative
                      focus={w.focus}
                      shutter={index + 1}
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="h-full transition-colors duration-500 group-hover:bg-kemar"
                    />
                    <span className="absolute bottom-0 left-0 rounded-tr-xl bg-paper/95 px-3.5 py-1.5 font-display text-xl text-ink backdrop-blur-sm">
                      <span lang="dz" className="mr-2 font-dz text-lg text-kemar">
                        {season.dzongkha}
                      </span>
                      {season.name}
                      <NowTag months={season.monthNumbers} />
                      {goodFor(season.facts) ? (
                        <span className="hidden max-w-[16rem] pb-0.5 font-sans text-sm leading-snug text-muted sm:block">
                          {goodFor(season.facts)}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              )
            })}
            <li data-season="journeys" className="season-window">
              <Link href="#journeys" className="window-frame group flex h-full flex-col justify-end transition-colors duration-500 hover:bg-kemar-deep">
                <span className="window-pane flex flex-col justify-end bg-kemar p-4 text-white">
                  <span className="font-display text-xl leading-tight text-balance sm:text-3xl">Every journey, on one sheet</span>
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  )
}

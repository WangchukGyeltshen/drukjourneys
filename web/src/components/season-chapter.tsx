import Image from 'next/image'
import Link from 'next/link'
import { LeaveIcon } from '@/components/arrow-icon'
import { BilingualHeading } from '@/components/bilingual-heading'
import { JourneyPanel } from '@/components/journey-panel'
import { FilmControl, SceneVideo } from '@/components/scene-video'
import { Verse } from '@/components/verse'
import { whatsappLink } from '@/lib/contact'
import { formatDuration, formatPrice } from '@/lib/format'
import type { TourPackage } from '@/lib/packages'
import type { Season } from '@/lib/seasons'

type SeasonChapterProps = {
  season: Season
  journeys: readonly TourPackage[]
}

/**
 * One season of the year. It opens as a full-screen scene, a film or a
 * photograph feathered into the wall above and below, with the season's name
 * and its verse; then its story, the plain meaning of its Bhutanese words,
 * its facts and its journeys.
 */
export function SeasonChapter({ season, journeys }: SeasonChapterProps) {
  const headingId = `${season.id}-heading`
  const scene = season.scene

  return (
    <section id={season.id} aria-labelledby={headingId} className="relative scroll-mt-0">
      <div className="relative">
        <div className="on-dark relative h-[100svh] min-h-[40rem] overflow-hidden text-white">
          <figure className="scene-feather absolute inset-0 bg-night">
            <div data-zoom suppressHydrationWarning className="absolute inset-0 will-change-transform">
              {scene.kind === 'video' ? (
                <SceneVideo video={scene.media} id={`film-${season.id}`} />
              ) : (
                <Image
                  src={scene.media.src}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                  style={scene.focus ? { objectPosition: scene.focus } : undefined}
                />
              )}
            </div>
            {/* Darkest where the signboard and verse stand, at the lower left. */}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_17_12/0.6),transparent_65%),linear-gradient(to_right,rgb(26_17_12/0.72),rgb(26_17_12/0.3)_60%,rgb(26_17_12/0.18))]" />
            <figcaption className="absolute right-4 top-[8.5rem] z-10 sm:top-24 max-w-[16rem] text-right text-sm text-white/75 sm:right-8">
              <span className="sr-only">{scene.media.alt}. </span>
              {scene.media.caption}
            </figcaption>
          </figure>

          <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-4 pb-[15svh] pt-24 sm:px-8 sm:pb-[20svh]">
            <BilingualHeading
              id={headingId}
              dzongkha={season.dzongkha}
              className="font-display text-5xl leading-none sm:text-8xl lg:text-[7.5rem]"
            >
              {season.name}
            </BilingualHeading>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-white/80">{season.months}</p>
            <div className="mt-5 max-w-2xl sm:mt-8">
              <Verse
                lines={season.verse}
                className="font-verse text-[clamp(1.25rem,2.6vw,2.35rem)] leading-[1.28] text-white"
              />
            </div>
          </div>
          {scene.kind === 'video' ? <FilmControl filmId={`film-${season.id}`} className="right-4 top-20 sm:bottom-[16%] sm:right-8 sm:top-auto" /> : null}
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-4 sm:px-8 sm:pb-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
          <div suppressHydrationWarning className="reveal">
            <p className="text-pretty font-display text-2xl leading-snug sm:text-[2rem]">{season.story}</p>
            {season.gloss ? (
              <p className="mt-8 flex max-w-2xl gap-4 text-pretty text-lg text-muted">
                <span aria-hidden="true" className="mt-2.5 inline-block size-2.5 shrink-0 rotate-45 bg-ochre" />
                <span>
                  <span className="sr-only">In plain words: </span>
                  {season.gloss}
                </span>
              </p>
            ) : null}
          </div>
          <Facts season={season} />
        </div>
        <div className="mt-20">
          <JourneysIn season={season} journeys={journeys} />
        </div>
      </div>
    </section>
  )
}

/** The season's practical facts as a ruled list. */
function Facts({ season }: { season: Season }) {
  const hasFestival = season.facts.some((fact) => fact.label.startsWith('Festival'))
  return (
    <div suppressHydrationWarning className="reveal self-start" style={{ ['--d' as string]: '160ms' }}>
      <dl className="border-t border-ink/25">
        {season.facts.map((fact) => (
          <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/15 py-4">
            <dt className="text-sm font-bold uppercase tracking-wider text-muted">{fact.label}</dt>
            <dd className="text-pretty">{fact.text}</dd>
          </div>
        ))}
      </dl>
      {hasFestival ? (
        <p className="mt-4 text-base text-pretty text-muted">
          Festival dates follow the lunar calendar and move each year. We confirm them when you ask.
        </p>
      ) : null}
    </div>
  )
}

/**
 * The journeys of one season. A journey has its full panel in the first
 * season it runs in; in its other seasons it is a short row that opens its
 * own page, so chapters stay short as the list of trips grows.
 */
function JourneysIn({ season, journeys }: { season: Season; journeys: readonly TourPackage[] }) {
  const main = journeys.filter((pkg) => pkg.seasons[0] === season.id)
  const also = journeys.filter((pkg) => pkg.seasons[0] !== season.id)
  const seasonWord = season.name.toLowerCase()
  return (
    <div>
      <h3 suppressHydrationWarning className="reveal font-display text-3xl sm:text-4xl">Journeys in {seasonWord}</h3>
      {main.length > 0 ? (
        <div className="mt-10 space-y-16">
          {main.map((pkg) => (
            <JourneyPanel key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : null}
      {also.length > 0 ? (
        <div suppressHydrationWarning className={`reveal ${main.length > 0 ? 'mt-16' : 'mt-8'}`}>
          <h4 className="text-sm font-bold uppercase tracking-wider text-muted">Also runs in {seasonWord}</h4>
          <ul className="mt-3 border-t border-ink/25">
            {also.map((pkg) => (
              <li key={pkg.id} className="border-b border-ink/15">
                <Link
                  href={`/packages/${pkg.id}`}
                  className="group grid min-h-14 gap-x-6 gap-y-1 py-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)_auto] sm:items-baseline"
                >
                  <span className="font-display text-xl underline-offset-[6px] group-hover:text-kemar group-hover:underline sm:text-2xl">
                    {pkg.title}
                  </span>
                  <span className="text-pretty text-muted">{pkg.when}</span>
                  <span className="tabular-nums whitespace-nowrap">
                    {formatDuration(pkg.durationDays)} · <strong>{formatPrice(pkg.basePrice, pkg.currency)}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {main.length === 0 ? (
        <div suppressHydrationWarning className="reveal mt-8 max-w-2xl">
          <p className="text-pretty text-lg">
            {season.emptyNote ??
              (also.length > 0
                ? `No journey is built around ${seasonWord} alone yet. Ask us, and we will plan one.`
                : `No journey is set in ${seasonWord} yet. Ask us, and we will plan one.`)}
          </p>
          <a
            href={whatsappLink(`Hello DrukJourneys, I would like to plan a trip to Bhutan in ${seasonWord}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-primary mt-6"
          >
            Plan a {seasonWord} trip
            <LeaveIcon />
            <span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
          </a>
        </div>
      ) : null}
    </div>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { LeaveIcon } from '@/components/arrow-icon'
import { BilingualHeading } from '@/components/bilingual-heading'
import { JourneyPanel } from '@/components/journey-panel'
import { FilmControl, SceneVideo } from '@/components/scene-video'
import { Verse } from '@/components/verse'
import { WindowFrame } from '@/components/window-frame'
import { whatsappLink } from '@/lib/contact'
import { formatDuration, formatPrice } from '@/lib/format'
import type { TourPackage } from '@/lib/packages'
import type { ChapterForm, Season } from '@/lib/seasons'

type SeasonChapterProps = {
  season: Season
  journeys: readonly TourPackage[]
}

type SceneForm = Exclude<ChapterForm, 'framed'>

// How tall each form's opening scene is, and how large its signboard and verse are set.
const SCENE: Record<SceneForm, { height: string; heading: string; verse: string }> = {
  scene: {
    height: 'h-[100svh] min-h-[40rem]',
    heading: 'text-5xl sm:text-8xl lg:text-[7.5rem]',
    verse: 'max-w-2xl text-[clamp(1.25rem,2.6vw,2.35rem)]',
  },
  brief: {
    height: 'h-[78svh] min-h-[34rem]',
    heading: 'text-5xl sm:text-7xl lg:text-8xl',
    verse: 'max-w-xl text-[clamp(1.2rem,2.2vw,2rem)]',
  },
  peak: {
    height: 'h-[125svh] min-h-[46rem]',
    heading: 'text-6xl sm:text-9xl lg:text-[9.5rem]',
    verse: 'max-w-3xl text-[clamp(1.4rem,3.2vw,3.1rem)]',
  },
}

/**
 * One season of the year: its opening, then its story, the plain meaning of
 * its Bhutanese words, its facts and its journeys. Each season takes its own
 * form (see ChapterForm in lib/seasons.ts) so the walk does not repeat
 * itself, and autumn, the tshechu season, stands as the summit of the year.
 */
export function SeasonChapter({ season, journeys }: SeasonChapterProps) {
  const headingId = `${season.id}-heading`
  // A framed opening needs a photograph; a film always fills the screen.
  const form: ChapterForm = season.form === 'framed' && season.scene.kind !== 'photo' ? 'scene' : (season.form ?? 'scene')

  return (
    <section id={season.id} aria-labelledby={headingId} className="relative scroll-mt-0">
      {form === 'framed' ? (
        <FramedOpening season={season} headingId={headingId} />
      ) : (
        <SceneOpening season={season} headingId={headingId} form={form} />
      )}

      <div className={`mx-auto w-full max-w-7xl px-4 pt-4 sm:px-8 ${form === 'brief' ? 'pb-20 sm:pb-28' : 'pb-28 sm:pb-36'}`}>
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
        <div className={form === 'brief' ? 'mt-14' : 'mt-20'}>
          <JourneysIn season={season} journeys={journeys} form={form} />
        </div>
      </div>
    </section>
  )
}

/** The full-screen opening: a film or photograph, with the signboard and verse at its lower left. */
function SceneOpening({ season, headingId, form }: { season: Season; headingId: string; form: SceneForm }) {
  const scene = season.scene
  const size = SCENE[form]
  return (
    <div className={`on-dark relative overflow-hidden text-white ${size.height}`}>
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
        <figcaption className="media-caption absolute right-4 top-[8.5rem] z-10 max-w-[16rem] text-right sm:right-8 sm:top-24">
          <span className="sr-only">{scene.media.alt}. </span>
          {scene.media.caption}
        </figcaption>
      </figure>

      <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-4 pb-[15svh] pt-24 sm:px-8 sm:pb-[20svh]">
        <BilingualHeading id={headingId} dzongkha={season.dzongkha} className={`font-display leading-none ${size.heading}`}>
          {season.name}
        </BilingualHeading>
        <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-white/80">{season.months}</p>
        <div className={`mt-5 sm:mt-8 ${size.verse}`}>
          <Verse lines={season.verse} className="font-verse leading-[1.28] text-white" />
        </div>
      </div>
      {scene.kind === 'video' ? (
        <FilmControl filmId={`film-${season.id}`} className="right-4 top-20 sm:bottom-[16%] sm:right-8 sm:top-auto" />
      ) : null}
    </div>
  )
}

/** The quiet opening: the signboard and verse on the wall, beside the photograph in a timber window. */
function FramedOpening({ season, headingId }: { season: Season; headingId: string }) {
  const scene = season.scene
  if (scene.kind !== 'photo') return null
  return (
    <div className="mx-auto grid w-full max-w-7xl items-end gap-10 px-4 pb-16 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-2 lg:gap-20 lg:pb-24">
      <div suppressHydrationWarning className="reveal lg:pb-10">
        <BilingualHeading id={headingId} dzongkha={season.dzongkha} className="font-display text-5xl leading-none sm:text-8xl lg:text-[7.5rem]">
          {season.name}
        </BilingualHeading>
        <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-muted">{season.months}</p>
        <div className="mt-6 max-w-xl sm:mt-8">
          <Verse lines={season.verse} className="font-verse text-[clamp(1.25rem,2.4vw,2.2rem)] leading-[1.28] text-ink" />
        </div>
      </div>
      <figure suppressHydrationWarning className="reveal" style={{ ['--d' as string]: '140ms' }}>
        <WindowFrame
          photo={scene.media}
          focus={scene.focus}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-[4/5] max-h-[78svh] w-full"
        />
        <figcaption className="mt-3 text-sm text-muted">{scene.media.caption}</figcaption>
      </figure>
    </div>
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
 * own page, so chapters stay short as the list of trips grows. At the summit
 * of the year the panels stand side by side.
 */
function JourneysIn({ season, journeys, form }: { season: Season; journeys: readonly TourPackage[]; form: ChapterForm }) {
  const main = journeys.filter((pkg) => pkg.seasons[0] === season.id)
  const also = journeys.filter((pkg) => pkg.seasons[0] !== season.id)
  const seasonWord = season.name.toLowerCase()
  const sideBySide = form === 'peak' && main.length > 1
  return (
    <div>
      <h3 suppressHydrationWarning className="reveal font-display text-3xl sm:text-4xl">
        {main.length > 0 ? `Journeys in ${seasonWord}` : `Travelling in ${seasonWord}`}
      </h3>
      {main.length > 0 ? (
        <div className={sideBySide ? 'mt-10 grid gap-16 lg:grid-cols-2 lg:gap-12' : 'mt-10 space-y-16'}>
          {main.map((pkg) => (
            <JourneyPanel key={pkg.id} pkg={pkg} stacked={sideBySide} />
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
        <div suppressHydrationWarning data-ask className="reveal mt-8 max-w-2xl">
          <p className="text-pretty text-lg">
            {season.emptyNote ??
              (also.length > 0
                ? `Or ask us for a journey built around ${seasonWord} itself, and we will plan one.`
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

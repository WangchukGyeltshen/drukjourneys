import Image from 'next/image'
import Link from 'next/link'
import { ScrollStage } from '@/components/scroll-stage'
import { SplitText } from '@/components/split-text'

const PROMISES = [
  'A licensed local guide and a vehicle on every trip',
  'Your Sustainable Development Fee is calculated before you pay',
  'Packages that need a special permit are flagged up front',
]

/**
 * The photos are decoration, so they have no alt text. Each scene is one photo
 * plus one line of text. The first scene is the introduction; the others
 * describe the kinds of trip people can book.
 */
const SCENES = [
  { image: '/packages/snowman-trek.jpg', label: null, line: null },
  {
    image: '/packages/paro-thimphu-cultural.jpg',
    label: 'Culture',
    line: 'Dzongs, temples and old towns, with a local guide to explain them.',
  },
  {
    image: '/packages/thimphu-tshechu.jpg',
    label: 'Festivals',
    line: 'Masked dances and prayer flags during the tshechu season.',
  },
  {
    image: '/packages/druk-path-trek.jpg',
    label: 'Treks',
    line: 'Multi-day walks through high passes and alpine lakes.',
  },
]

/**
 * Photos cross-fade smoothly, but the words must never overlap. Text is only
 * visible while its scene is more than half shown, so at the midpoint of a
 * change both pieces of text are gone before the next one appears. CSS clamps
 * opacity to the range 0 to 1, so the negative values are harmless.
 */
const TEXT_OPACITY = (index: number, fallback: number) =>
  `calc((var(--o${index}, ${fallback}) - 0.5) * 2)`

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-ink text-white">
      {/* The wrapper is tall so there is room to scroll while the stage inside
          stays pinned. Visitors who prefer reduced motion get a normal,
          single-scene banner instead. */}
      <ScrollStage
        count={SCENES.length}
        className="relative h-[360svh] motion-reduce:h-auto"
      >
        <div className="sticky top-0 isolate flex h-svh flex-col justify-end overflow-hidden motion-reduce:static motion-reduce:min-h-[34rem]">
          {SCENES.map((scene, index) => (
            <Image
              key={scene.image}
              src={scene.image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className={`-z-20 object-cover object-center ${index > 0 ? 'motion-reduce:hidden' : ''}`}
              style={{
                opacity: `var(--o${index}, ${index === 0 ? 1 : 0})`,
                transform: `scale(calc(1.08 - 0.08 * var(--o${index}, ${index === 0 ? 1 : 0})))`,
              }}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/60 to-ink/40 sm:bg-linear-to-r sm:from-ink/90 sm:via-ink/70 sm:to-ink/20"
          />

          <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center px-4 py-10 sm:px-6">
            {SCENES.map((scene, index) =>
              index === 0 ? (
                <div
                  key="intro"
                  className="col-start-1 row-start-1 max-w-2xl"
                  style={{ opacity: TEXT_OPACITY(0, 1) }}
                >
                  <p className="text-base font-semibold uppercase tracking-wide text-white/85">
                    Guided tours across Bhutan
                  </p>
                  <h1
                    id="hero-heading"
                    className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                  >
                    <SplitText text="Find a trip in Bhutan" />
                  </h1>
                  <p className="mt-4 max-w-xl text-lg text-white/90">
                    Choose a cultural tour, a festival or a high-altitude trek. Book online, upload
                    your travel documents and pay securely, all in one place.
                  </p>
                </div>
              ) : (
                <div
                  key={scene.image}
                  className="col-start-1 row-start-1 max-w-2xl motion-reduce:hidden"
                  style={{ opacity: TEXT_OPACITY(index, 0) }}
                >
                  <p className="text-base font-semibold uppercase tracking-wide text-white/85">
                    {scene.label}
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                    {scene.line}
                  </p>
                </div>
              ),
            )}
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
            <Link
              href="#packages"
              className="inline-flex min-h-11 items-center bg-white px-6 py-2 text-base font-semibold text-ink hover:bg-glacier"
            >
              Browse packages
            </Link>
            <ul className="mt-6 grid max-w-4xl gap-3 border-t border-white/30 pt-5 text-base text-white/90 sm:grid-cols-3 sm:gap-6">
              {PROMISES.map((promise) => (
                <li key={promise}>{promise}</li>
              ))}
            </ul>
            <p
              aria-hidden="true"
              className="mt-5 text-sm uppercase tracking-widest text-white/70 motion-reduce:hidden"
              style={{ opacity: TEXT_OPACITY(0, 1) }}
            >
              Scroll to explore
            </p>
          </div>
        </div>
      </ScrollStage>
    </section>
  )
}

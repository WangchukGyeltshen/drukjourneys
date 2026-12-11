import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { SideContours } from '@/components/contour-lines'

/**
 * The opening statement of the story: why come at all. Words are general on
 * purpose, with no figures or claims that would need a source.
 *
 * Media lives in public/story. These are stand-ins, so replace them (and record
 * where each came from) before launch.
 * - why-bhutan.mp4: looping clip behind the headline, cut from four stock clips
 *   (still frame: why-bhutan-poster.jpg). If the file is missing, or the visitor
 *   prefers reduced motion, the still frame is shown instead. Keep it short,
 *   muted and under about 8 MB.
 */
const BACKDROP_PHOTO = '/story/why-bhutan-poster.jpg'
const BACKDROP_VIDEO = '/story/why-bhutan.mp4'

const SCENES = [
  {
    src: '/packages/thimphu-tshechu.jpg',
    number: '01',
    title: 'Festivals and monasteries',
    text: 'Masked dances in courtyards, prayers at dawn, and a calendar that still follows the seasons of the valley.',
  },
  {
    src: '/packages/druk-path-trek.jpg',
    number: '02',
    title: 'Trails between valleys',
    text: 'Ridges, forests and passes walked at the pace of the group, with a guide who knows each turn.',
  },
  {
    src: '/packages/snowman-trek.jpg',
    number: '03',
    title: 'High country',
    text: 'Long views, thin air and quiet camps for those who want the mountains for themselves.',
  },
] as const

// Each picture sits at a different height so the group reads as a collage.
const COLUMNS = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3'] as const
const SHAPES = [
  'h-[26rem] sm:h-[34rem]',
  'h-[24rem] sm:h-[30rem] lg:mt-24',
  'h-[24rem] sm:h-[26rem] lg:mt-8',
] as const

export function WhyBhutan() {
  const hasVideo = existsSync(join(process.cwd(), 'public', BACKDROP_VIDEO))

  return (
    <section aria-labelledby="why-heading" className="bg-ink text-white">
      {/* The opening scene: a moving backdrop under a large statement. */}
      <div className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-ink text-white sm:min-h-[44rem]">
        <Image
          src={BACKDROP_PHOTO}
          alt=""
          fill
          sizes="100vw"
          className="kenburns -z-30 object-cover"
        />
        {hasVideo ? (
          <video
            className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
            src={BACKDROP_VIDEO}
            poster={BACKDROP_PHOTO}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/35" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-14 pt-32 sm:px-6 sm:pb-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Why Bhutan</p>
            <h2
              id="why-heading"
              className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl"
            >
              A country best seen{' '}
              <span className="underline decoration-white/50 decoration-4 underline-offset-[0.18em]">slowly</span>
              , with someone who knows the way.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
              Bhutan is not a place to tick off in a weekend. The roads wind, the valleys change from one
              bend to the next, and the best moments tend to arrive without warning. That is why every
              trip here comes with a licensed local guide.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Same dark colour as the scene above, so there is no edge between them.
          The faint contour lines fill the side margins on wide screens. */}
      <div className="relative overflow-hidden bg-ink">
        <SideContours strength="quiet" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6 sm:pb-24">
          <ul className="grid items-start gap-x-6 gap-y-8 lg:grid-cols-12">
            {SCENES.map((scene, index) => (
              <li key={scene.number} className={COLUMNS[index]}>
                <Reveal delay={index * 120}>
                  <div className={`group relative overflow-hidden rounded-3xl shadow-xl ${SHAPES[index]}`}>
                    <Image
                      src={scene.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, 90vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span aria-hidden="true" className="font-display text-sm font-semibold tracking-widest text-white/70">
                        {scene.number}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-semibold">{scene.title}</h3>
                      <p className="mt-2 text-white/80">{scene.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-14 flex flex-wrap items-center gap-4 sm:mt-16">
            <Link
              href="/#packages"
              className="inline-flex min-h-12 items-center rounded-full bg-brand px-8 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              See the trips
            </Link>
            <p className="text-white/70">Every trip includes a licensed guide and a vehicle.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'

/**
 * The opening statement of the story: why come at all. Words are general on
 * purpose, with no figures or claims that would need a source.
 *
 * To change a picture, edit the paths below. They are stand-ins for now, so
 * replace them (and record where each came from) before launch.
 */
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
const LAYOUT = [
  'h-80 sm:h-[30rem] lg:h-[34rem]',
  'h-72 sm:h-[26rem] lg:mt-28 lg:h-[28rem]',
  'h-72 sm:h-[22rem] lg:mt-10 lg:h-[24rem]',
] as const

export function WhyBhutan() {
  return (
    <section aria-labelledby="why-heading" className="bg-paper">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Why Bhutan</p>
          <h2
            id="why-heading"
            className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl"
          >
            A country best seen <span className="text-brand">slowly</span>, with someone who knows the way.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
            Bhutan is not a place to tick off in a weekend. The roads wind, the valleys change from one
            bend to the next, and the best moments tend to arrive without warning. That is why every
            trip here comes with a licensed local guide.
          </p>
        </Reveal>

        <ul className="mt-14 grid items-start gap-x-6 gap-y-14 sm:mt-20 lg:grid-cols-12">
          {SCENES.map((scene, index) => (
            <li key={scene.number} className={COLUMNS[index]}>
              <Reveal delay={index * 110}>
                <div className={`relative overflow-hidden rounded-3xl shadow-xl ${LAYOUT[index]}`}>
                  <Image
                    src={scene.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex gap-4">
                  <span aria-hidden="true" className="font-display text-2xl font-semibold text-brand/40">
                    {scene.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{scene.title}</h3>
                    <p className="mt-1 text-muted">{scene.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-16 flex flex-wrap items-center gap-4 sm:mt-20">
          <Link
            href="/#packages"
            className="inline-flex min-h-12 items-center rounded-full bg-brand px-8 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            See the trips
          </Link>
          <p className="text-muted">Every trip includes a licensed guide and a vehicle.</p>
        </Reveal>
      </div>
    </section>
  )
}

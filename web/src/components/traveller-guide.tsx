import { Reveal } from '@/components/reveal'
import { SideContours } from '@/components/contour-lines'

/**
 * The practical chapter. Only things that are true of every trip on this site,
 * with no amounts, dates or rules that would need a source. Exact fees and
 * permit details are given to each traveller when they enquire.
 */
const NOTES = [
  {
    title: 'Visitor fees',
    text: 'Most visitors pay a daily government fee for each night in Bhutan, with lower rates for children. It is not part of the package price. We explain the exact amounts for your dates when you enquire.',
  },
  {
    title: 'Special permits',
    text: 'Some trips, such as treks in remote regions, need a special permit. Those trips are marked on their card and page, and we tell you what is needed.',
  },
  {
    title: 'Guide and vehicle',
    text: 'Every trip comes with a licensed local guide and a vehicle, so you are never working out the roads or the customs alone.',
  },
  {
    title: 'What to send us',
    text: 'Your dates, how many people are travelling and what you would like to see. That is enough to start, and we take it from there.',
  },
] as const

export function TravellerGuide() {
  return (
    <section aria-labelledby="guide-heading" className="relative overflow-hidden bg-glacier">
      <SideContours strength="quiet" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-12 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Good to know</p>
          <h2
            id="guide-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl"
          >
            Four things before you <span className="text-brand">ask</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Planning a trip to Bhutan is simpler than it looks. This is what most people want to know first.
          </p>
        </Reveal>

        <ol className="divide-y divide-line border-y border-line">
          {NOTES.map((note, index) => (
            <li key={note.title}>
              <Reveal className="flex gap-6 py-8 sm:gap-10 sm:py-10" delay={index * 80}>
                <span aria-hidden="true" className="font-display text-4xl font-semibold text-brand/30 sm:text-5xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    <span className="sr-only">{index + 1}. </span>
                    {note.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-lg text-muted">{note.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

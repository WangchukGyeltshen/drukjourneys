import { SplitText } from '@/components/split-text'

const PROMISES = [
  'A licensed local guide and a vehicle on every trip',
  'Fee calculated before you pay',
  'Special permits flagged up front',
]

// The words at the top left of the hero.
export function HeroCopy() {
  return (
    <div>
      <p className="text-base font-semibold uppercase tracking-wide text-brand">Guided tours across Bhutan</p>
      <h1
        id="hero-heading"
        className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
      >
        <SplitText text="Find a trip in Bhutan" />
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Choose a cultural tour, a festival or a high-altitude trek. Book online, upload your travel
        documents and pay securely, all in one place.
      </p>
    </div>
  )
}

// Short promises shown as small badges under the photo.
export function HeroPromises() {
  return (
    <ul className="mt-6 flex flex-wrap gap-3">
      {PROMISES.map((promise) => (
        <li
          key={promise}
          className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 shrink-0 text-brand"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M3 8.5l3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {promise}
        </li>
      ))}
    </ul>
  )
}

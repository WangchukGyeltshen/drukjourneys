import Image from 'next/image'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { SideContours } from '@/components/contour-lines'

/**
 * The booking journey told as four chapters along one path, in the order a
 * traveller meets them. Only things the site really does are promised, and the
 * small pictures are drawn from the real screens, with no invented names or
 * numbers.
 */

function Tick() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-brand" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.18" />
      <path d="m6 10.2 2.7 2.7L14 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const PANEL = 'w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm'

function PhotoScene({ src, children }: { src: string; children: ReactNode }) {
  return (
    <div className="relative w-full max-w-md">
      <div className="relative h-72 overflow-hidden rounded-3xl shadow-2xl sm:h-80">
        <Image src={src} alt="" fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
      </div>
      <div className="absolute -bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-72">{children}</div>
    </div>
  )
}

const STEPS: {
  title: string
  text: string
  scene: ReactNode
}[] = [
  {
    title: 'Choose a trip',
    text: 'Pick a package, then say who is travelling and when. Your Sustainable Development Fee is worked out for each traveller before you pay anything.',
    scene: (
      <PhotoScene src="/packages/snowman-trek.jpg">
        <div className="rounded-2xl bg-paper p-4 text-ink shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Before you pay</p>
          <p className="mt-1 font-display text-lg font-semibold">Fee worked out per traveller</p>
        </div>
      </PhotoScene>
    ),
  },
  {
    title: 'Upload your documents',
    text: 'Add a passport page, your visa and a photo for each traveller. Files are kept private and only the staff handling your booking can open them.',
    scene: (
      <div className={PANEL}>
        <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Documents for each traveller</p>
        <ul className="mt-4 space-y-3">
          {['Passport page', 'Visa', 'Photo'].map((name) => (
            <li key={name} className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-ink">
              <Tick />
              <span className="font-medium">{name}</span>
              <span className="ml-auto text-sm text-muted">Uploaded</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: 'Pay securely',
    text: 'Pay by card on a secure payment page. Your booking is confirmed as soon as the payment goes through.',
    scene: (
      <div className={PANEL}>
        <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Card payment</p>
        <div className="mt-4 space-y-3" aria-hidden="true">
          <div className="h-11 rounded-xl bg-paper/90" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-11 rounded-xl bg-paper/90" />
            <div className="h-11 rounded-xl bg-paper/90" />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white">
          Pay now
        </div>
        <p className="mt-3 text-center text-sm text-white/60">Booking confirmed once payment goes through</p>
      </div>
    ),
  },
  {
    title: 'Meet your guide',
    text: 'Your confirmation shows your licensed guide and your vehicle, so you know who is meeting you before you arrive.',
    scene: (
      <PhotoScene src="/packages/druk-path-trek.jpg">
        <div className="rounded-2xl bg-paper p-4 text-ink shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">On your confirmation</p>
          <ul className="mt-2 space-y-1.5 font-medium">
            <li className="flex items-center gap-2"><Tick />Licensed guide</li>
            <li className="flex items-center gap-2"><Tick />Vehicle for the trip</li>
          </ul>
        </div>
      </PhotoScene>
    ),
  },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="relative overflow-hidden bg-ink text-white">
      <SideContours strength="quiet" />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/60">How it works</p>
          <h2 id="how-heading" className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            From choosing a trip to <span className="text-white/60">meeting your guide</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 sm:mt-24">
          {/* The path. It draws itself as the section scrolls past, where the
              browser supports it, and is simply drawn in full elsewhere. */}
          <div
            aria-hidden="true"
            className="journey-line absolute bottom-0 left-6 top-0 w-px -translate-x-1/2 bg-linear-to-b from-white/10 via-white/40 to-white/10 lg:left-1/2"
          />
          <ol className="space-y-20 sm:space-y-28">
            {STEPS.map((step, index) => {
              const textOnLeft = index % 2 === 0
              return (
                <li
                  key={step.title}
                  className="relative grid gap-x-10 gap-y-10 pl-16 lg:grid-cols-[1fr_3rem_1fr] lg:items-center lg:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 z-10 flex size-12 items-center justify-center rounded-full bg-brand font-display text-lg font-semibold text-white ring-8 ring-ink lg:static lg:col-start-2 lg:row-start-1"
                  >
                    {index + 1}
                  </span>
                  <Reveal
                    className={`relative ${textOnLeft ? 'lg:col-start-1 lg:text-right' : 'lg:col-start-3'} lg:row-start-1`}
                    delay={0}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-10 select-none font-display text-[8rem] font-semibold leading-none text-white/[0.05] sm:-top-14 sm:text-[11rem] ${textOnLeft ? 'lg:right-0' : 'left-0'}`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="relative font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                      <span className="sr-only">Step {index + 1}: </span>
                      {step.title}
                    </h3>
                    <p className={`relative mt-4 max-w-md text-lg text-white/70 ${textOnLeft ? 'lg:ml-auto' : ''}`}>
                      {step.text}
                    </p>
                  </Reveal>
                  <Reveal
                    className={`flex ${textOnLeft ? 'lg:col-start-3 lg:justify-start' : 'lg:col-start-1 lg:justify-end'} lg:row-start-1`}
                    delay={120}
                  >
                    {step.scene}
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { EnquiryButtons } from '@/components/enquiry-buttons'
import { Reveal } from '@/components/reveal'

/** The last scene of the story: one clear next step. */
export function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/story/why-bhutan-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/80" />
      <div className="mx-auto w-full max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
        <Reveal>
          <h2
            id="cta-heading"
            className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl"
          >
            Tell us where you want to go.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
            Send a message with your dates and who is travelling, and we will take it from there.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6">
            <EnquiryButtons tone="dark" />
            <Link
              href="/#packages"
              className="font-medium text-white/80 underline underline-offset-4 hover:text-white"
            >
              Or look through the trips again
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

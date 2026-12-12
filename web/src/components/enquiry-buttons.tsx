import { enquiryFor } from '@/lib/contact'

type EnquiryButtonsProps = {
  trip?: { title: string; durationDays: number }
  /** "light" for pale backgrounds, "dark" for the dark story sections. */
  tone?: 'light' | 'dark'
}

/** The two ways to ask about a trip: WhatsApp first, email as the alternative. */
export function EnquiryButtons({ trip, tone = 'light' }: EnquiryButtonsProps) {
  const links = enquiryFor(trip)
  const secondary =
    tone === 'dark'
      ? 'border-white/40 text-white hover:bg-white/10'
      : 'border-line text-ink hover:border-ink'
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
      >
        Ask on WhatsApp
      </a>
      <a
        href={links.email}
        className={`inline-flex min-h-12 items-center justify-center rounded-full border px-7 text-base font-semibold transition-colors ${secondary}`}
      >
        Send an email
      </a>
    </div>
  )
}

import { LeaveIcon } from '@/components/arrow-icon'
import { enquiryFor } from '@/lib/contact'

type EnquiryButtonsProps = {
  trip?: { title: string; durationDays: number }
  /** "light" on the lime-wash wall, "dark" over a film or a dark scene. */
  tone?: 'light' | 'dark'
  /** Label for the WhatsApp button. */
  label?: string
  className?: string
}

/** The two ways to ask: WhatsApp first, email as the alternative. Both leave the page, and say so. */
export function EnquiryButtons({ trip, tone = 'light', label = 'Ask on WhatsApp', className = '' }: EnquiryButtonsProps) {
  const links = enquiryFor(trip)
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`pill ${tone === 'dark' ? 'pill-light' : 'pill-primary'}`}
      >
        {label}
        <LeaveIcon />
        <span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
      </a>
      <a href={links.email} className={`pill ${tone === 'dark' ? 'pill-glass' : 'pill-ghost'}`}>
        Email us
        <LeaveIcon />
        <span className="sr-only"> (opens your email app)</span>
      </a>
    </div>
  )
}

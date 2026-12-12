'use client'

import { useEffect, useState } from 'react'
import { LeaveIcon } from '@/components/arrow-icon'
import { enquiryFor } from '@/lib/contact'

type Trip = { title: string; durationDays: number }
type Named = Trip & { short: string; season?: string }

// How long a journey must hold the middle of the screen before the bar names it,
// so a quick scroll past does not flick the label (or send the wrong trip).
const SETTLE_MS = 320

/**
 * On phones and small tablets, a bar at the bottom of the screen keeps the
 * enquiry within thumb reach on a long page. It stays out of the way over the
 * opening scene, from the invitation down, and whenever a journey's own
 * buttons are on screen, so the same button never shows twice. On the home
 * page it names the journey being read, by its short name, and keeps that
 * name until the visitor leaves the journey's season; on a journey's page, it
 * names that journey. Without JavaScript it never appears, and nothing is lost.
 */
export function MobileEnquiryBar({ trip }: { trip?: Trip & { shortTitle?: string } }) {
  const [visible, setVisible] = useState(false)
  const [inView, setInView] = useState<Named | undefined>(undefined)

  useEffect(() => {
    const hero = document.querySelector('[data-hero]')
    const closing = document.getElementById('plan')
    if (!hero || !closing) return

    let heroInView = true
    let closingReached = false
    const asksInView = new Set<Element>()
    const update = () => setVisible(!heroInView && !closingReached && asksInView.size === 0)

    const edges = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroInView = entry.isIntersecting
        else closingReached = entry.isIntersecting || entry.boundingClientRect.top < 0
      }
      update()
    })
    edges.observe(hero)
    edges.observe(closing)

    // A journey's own enquiry buttons (marked data-ask) take over while they are on screen.
    const asks = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) asksInView.add(entry.target)
        else asksInView.delete(entry.target)
      }
      update()
    })
    document.querySelectorAll('[data-ask]').forEach((el) => asks.observe(el))

    // A journey counts as being read while it crosses the middle band of the screen.
    let settle = 0
    const panels = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          window.clearTimeout(settle)
          settle = window.setTimeout(() => {
            setInView({
              title: el.dataset.journeyTitle ?? '',
              short: el.dataset.journey ?? '',
              durationDays: Number(el.dataset.journeyDays),
              season: el.dataset.journeySeason,
            })
          }, SETTLE_MS)
        }
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )
    document.querySelectorAll('[data-journey]').forEach((el) => panels.observe(el))

    // Leaving the named journey's season clears the name again.
    const seasons = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = entry.target.id
          setInView((named) => (named && named.season !== id ? undefined : named))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('#seasons > section[id]').forEach((el) => seasons.observe(el))

    return () => {
      window.clearTimeout(settle)
      edges.disconnect()
      asks.disconnect()
      panels.disconnect()
      seasons.disconnect()
    }
  }, [])

  const named: Named | undefined = trip ? { ...trip, short: trip.shortTitle ?? trip.title } : inView
  const links = enquiryFor(named)
  const label = named ? `Ask about ${named.short}` : 'Ask on WhatsApp'

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 rounded-full border border-ink/10 bg-paper/90 p-1.5 shadow-[0_18px_40px_-16px_rgb(26_17_12/0.45)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[140%] opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-xl items-center gap-1.5">
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="pill pill-primary min-w-0 flex-1 px-4">
          {/* Keyed, so a new name fades in rather than snapping. */}
          <span key={label} className="label-in whitespace-nowrap">
            {label}
          </span>
          <LeaveIcon />
          <span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
        </a>
        <a href={links.email} className="pill px-4 text-ink hover:bg-ink/5">
          Email
          <span className="sr-only"> us (opens your email app)</span>
        </a>
      </div>
    </div>
  )
}

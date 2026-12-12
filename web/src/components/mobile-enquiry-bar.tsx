'use client'

import { useEffect, useState } from 'react'
import { LeaveIcon } from '@/components/arrow-icon'
import { enquiryFor } from '@/lib/contact'

type Trip = { title: string; durationDays: number }

/**
 * On phones and small tablets, a bar at the bottom of the screen keeps the
 * enquiry within thumb reach on a long page. It stays out of the way over the
 * opening scene and from the invitation down, which carry the same buttons.
 * On the home page it names the journey on screen; on a journey's page, that
 * journey. Without JavaScript it never appears, and nothing is lost.
 */
export function MobileEnquiryBar({ trip }: { trip?: Trip }) {
  const [visible, setVisible] = useState(false)
  const [inView, setInView] = useState<Trip | undefined>(undefined)

  useEffect(() => {
    const hero = document.querySelector('[data-hero]')
    const closing = document.getElementById('plan')
    if (!hero || !closing) return

    let heroInView = true
    let closingReached = false
    const edges = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroInView = entry.isIntersecting
        else closingReached = entry.isIntersecting || entry.boundingClientRect.top < 0
      }
      setVisible(!heroInView && !closingReached)
    })
    edges.observe(hero)
    edges.observe(closing)

    // A journey counts as on screen while it crosses the middle band of the screen.
    const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-journey]'))
    const current = new Set<HTMLElement>()
    const journeys = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting) current.add(el)
          else current.delete(el)
        }
        const el = [...current][0]
        setInView(el ? { title: el.dataset.journey ?? '', durationDays: Number(el.dataset.journeyDays) } : undefined)
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )
    panels.forEach((panel) => journeys.observe(panel))

    return () => {
      edges.disconnect()
      journeys.disconnect()
    }
  }, [])

  const named = trip ?? inView
  const links = enquiryFor(named)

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
          <span className="truncate">{named ? `Ask about ${named.title}` : 'Ask on WhatsApp'}</span>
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

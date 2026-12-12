'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { seasonForMonth } from '@/lib/seasons'

// The month does not change while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {}
const currentMonth = () => new Date().getMonth() + 1
const noMonth = () => 0

/**
 * A small "Now" marker on the season the visitor is reading in. The page is
 * built ahead of time, so the month is read in the browser; until then, and
 * without JavaScript, nothing shows and nothing moves.
 */
export function NowTag({ months }: { months: readonly number[] }) {
  // On the server and during hydration the month is 0, so no season is marked.
  const month = useSyncExternalStore(subscribe, currentMonth, noMonth)
  if (!months.includes(month)) return null
  return (
    <span className="ml-2 inline-block rounded-full bg-kemar px-2.5 py-0.5 align-middle font-sans text-sm font-bold uppercase tracking-wider text-white">
      Now
    </span>
  )
}

/**
 * A link to the chapter of the season it is now. Before the month is known,
 * and without JavaScript, it goes to the start of the seasons.
 */
export function NowLink({ className, children }: { className?: string; children: ReactNode }) {
  const month = useSyncExternalStore(subscribe, currentMonth, noMonth)
  return (
    <a href={month ? `#${seasonForMonth(month)}` : '#seasons'} className={className}>
      {children}
    </a>
  )
}

'use client'

import { useSyncExternalStore } from 'react'
import { seasonForMonth, type SeasonId } from '@/lib/seasons'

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

type SeasonStop = { id: SeasonId; name: string; hasJourneys: boolean }

/**
 * A link to the journeys of the season it is now. When this season has no
 * journey of its own, it goes on round the year to the next season that has,
 * and says so, so the main way in never ends on an empty chapter. Before the
 * month is known, and without JavaScript, it goes to the start of the seasons.
 */
export function NowLink({ className, seasons }: { className?: string; seasons: readonly SeasonStop[] }) {
  const month = useSyncExternalStore(subscribe, currentMonth, noMonth)
  if (!month) {
    return (
      <a href="#seasons" className={className}>
        See the journeys of the year
      </a>
    )
  }
  const now = seasons.findIndex((season) => season.id === seasonForMonth(month))
  const ahead = seasons.map((_, step) => seasons[(now + step) % seasons.length])
  const target = ahead.find((season) => season.hasJourneys) ?? seasons[now]
  const isNow = target.id === seasons[now].id
  return (
    <a href={`#${target.id}`} className={className}>
      {isNow ? 'See this season\u2019s journeys' : `See journeys from ${target.name.toLowerCase()}`}
    </a>
  )
}

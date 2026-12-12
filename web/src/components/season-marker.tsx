'use client'

import { useEffect, useState } from 'react'
import type { SeasonId } from '@/lib/seasons'

type Stop = { id: SeasonId; name: string }

/**
 * A quiet guide at the left edge of wide screens while the seasons are being
 * walked: four diamonds, the season being read filled in ochre and named,
 * each one a link to its chapter. It shows where the visitor is in a long
 * page and lets them step between seasons. Phones have the enquiry bar
 * instead, and without JavaScript it never appears.
 */
export function SeasonMarker({ seasons }: { seasons: readonly Stop[] }) {
  const [current, setCurrent] = useState<SeasonId | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const walk = document.getElementById('seasons')
    if (!walk) return
    const area = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '-30% 0px -30% 0px',
    })
    area.observe(walk)
    const chapters = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id as SeasonId)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    walk.querySelectorAll(':scope > section[id]').forEach((el) => chapters.observe(el))
    return () => {
      area.disconnect()
      chapters.disconnect()
    }
  }, [])

  return (
    <nav
      aria-label="Seasons on this page"
      inert={!visible}
      className={`fixed left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-night/55 px-2 py-4 text-white shadow-[0_18px_40px_-20px_rgb(26_17_12/0.6)] backdrop-blur-md transition-opacity duration-500 xl:block ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ol className="flex flex-col items-center gap-1">
        {seasons.map((season) => {
          const here = season.id === current
          return (
            <li key={season.id}>
              <a
                href={`#${season.id}`}
                aria-current={here ? 'location' : undefined}
                className="group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 rounded-full px-1"
              >
                <span
                  aria-hidden="true"
                  className={`block size-2.5 rotate-45 border border-ochre transition-colors duration-300 ${here ? 'bg-ochre' : 'bg-transparent group-hover:bg-ochre/50'}`}
                />
                <span
                  className={`text-[0.7rem] font-bold uppercase tracking-[0.18em] transition-opacity duration-300 ${here ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}
                >
                  {season.name}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

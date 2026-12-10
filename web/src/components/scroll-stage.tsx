'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type ScrollStageProps = {
  /** How many scenes the stage cross-fades between. */
  count: number
  className?: string
  children: ReactNode
}

/**
 * A tall wrapper for a pinned scene. As the visitor scrolls through it, this
 * writes one CSS variable per scene (--o0, --o1, ...) holding that scene's
 * opacity from 0 to 1, so neighbouring scenes cross-fade. The scenes
 * themselves are server-rendered children that read those variables.
 *
 * Nothing here runs for visitors who prefer reduced motion. Without the
 * variables the first scene stays visible and the rest stay hidden.
 */
export function ScrollStage({ count, className, children }: ScrollStageProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      if (distance <= 0) return
      const progress = Math.min(1, Math.max(0, -rect.top / distance))
      const position = progress * (count - 1)
      for (let index = 0; index < count; index += 1) {
        const opacity = Math.min(1, Math.max(0, 1 - Math.abs(position - index)))
        element.style.setProperty(`--o${index}`, opacity.toFixed(3))
      }
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [count])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

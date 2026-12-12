'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * The page's one motion system, mounted once in the layout:
 * - smooth, inertial scrolling (Lenis);
 * - elements marked .reveal arrive out of a soft blur as they are reached;
 * - scene media marked data-zoom settle from a slight zoom as they pass;
 * - rings marked data-turn turn clockwise as they pass, like a kora walked;
 * - verses marked data-unroll open top to bottom like a thangka let down;
 * - the floating header turns to dark glass once the opening is passed.
 * Visitors who ask for less motion get plain scrolling and everything
 * already in place; the CSS never hides anything from them.
 */
export function MotionRoot() {
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = reduce ? null : new Lenis({ autoRaf: true, lerp: 0.13, anchors: { offset: -8, duration: 0.9 } })

    const header = document.querySelector<HTMLElement>('.site-header')
    const hero = document.querySelector<HTMLElement>('[data-hero]')

    // The page's own elements are touched only once the page has loaded and
    // gone idle, so most of it has hydrated first. Streamed parts can hydrate
    // later still, so every element changed here also carries
    // suppressHydrationWarning in its component.
    let reveals: IntersectionObserver | null = null
    let zooms: HTMLElement[] = []
    let turns: SVGElement[] = []
    let unrolls: HTMLElement[] = []
    const begin = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in')
              observer.unobserve(entry.target)
            }
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
      )
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
      reveals = observer
      zooms = Array.from(document.querySelectorAll<HTMLElement>('[data-zoom]'))
      turns = Array.from(document.querySelectorAll<SVGElement>('[data-turn]'))
      unrolls = Array.from(document.querySelectorAll<HTMLElement>('[data-unroll]'))
      update()
    }
    // Idle-callback and timer ids share numbers, so each is cancelled only by its own kind.
    const hasIdle = 'requestIdleCallback' in window
    let pending = 0
    const schedule = () => {
      pending = hasIdle ? window.requestIdleCallback(begin, { timeout: 400 }) : window.setTimeout(begin, 60)
    }

    let queued = false
    const update = () => {
      queued = false
      const viewport = window.innerHeight

      if (header) {
        const heroEnd = hero ? hero.offsetTop + hero.offsetHeight - 96 : 0
        header.toggleAttribute('data-solid', !hero || window.scrollY > heroEnd)
      }
      if (reduce) return

      for (const el of zooms) {
        const r = el.getBoundingClientRect()
        if (r.bottom < 0 || r.top > viewport) continue
        const p = clamp((viewport - r.top) / (viewport + r.height))
        el.style.transform = `scale(${(1.14 - 0.14 * p).toFixed(4)})`
      }
      for (const el of turns) {
        const r = el.getBoundingClientRect()
        if (r.bottom < 0 || r.top > viewport) continue
        const p = clamp((viewport - r.top) / (viewport + r.height))
        el.style.transform = `rotate(${(p * 150 - 60).toFixed(2)}deg)`
      }
      for (const el of unrolls) {
        const r = el.getBoundingClientRect()
        // Opens between the lower and the upper middle of the screen.
        const p = clamp((viewport * 0.88 - r.top) / (viewport * 0.5))
        el.style.setProperty('--unroll', p.toFixed(4))
      }
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(update)
      }
    }

    lenis?.on('scroll', onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      window.removeEventListener('load', schedule)
      if (hasIdle) window.cancelIdleCallback(pending)
      else window.clearTimeout(pending)
      reveals?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      lenis?.destroy()
    }
  }, [pathname])

  return null
}

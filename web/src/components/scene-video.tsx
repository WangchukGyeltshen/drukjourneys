'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Video } from '@/lib/videos'

type SceneVideoProps = {
  video: Video
  /** The id its FilmControl uses to find it. */
  id: string
  /** The opening film: its still loads first and the film starts at once. */
  priority?: boolean
}

/**
 * A muted film loop that fills its scene. Its still is a real image underneath,
 * so the scene is complete before the film arrives, without JavaScript, and for
 * visitors who ask for less motion (they can still start it with FilmControl).
 * Films only play while on screen, and every film can be paused.
 *
 * The film sits inside the scene's zooming layer, under its veil and text, so
 * its pause button is a separate FilmControl placed last in the scene, above
 * everything, where it can be seen and clicked.
 */
export function SceneVideo({ video, id, priority }: SceneVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  // Whether the film has started once (it then fades in over its still).
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Visitors who ask for less motion see the still; the button can start the film.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && el.dataset.userPaused !== 'true') el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Image src={video.poster} alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      <video
        ref={ref}
        id={id}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'none'}
        poster={video.poster}
        aria-hidden="true"
        tabIndex={-1}
        data-playing={started ? '' : undefined}
        onPlaying={() => setStarted(true)}
        className="scene-video absolute inset-0 h-full w-full object-cover"
      >
        <source src={video.src} type="video/mp4" />
      </video>
    </>
  )
}

type FilmControlProps = {
  /** The id given to the SceneVideo it controls. */
  filmId: string
  /** Places the button inside the scene. */
  className?: string
}

/** The pause and play button for one SceneVideo (WCAG 2.2.2). */
export function FilmControl({ filmId, className = 'bottom-5 right-5' }: FilmControlProps) {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const film = document.getElementById(filmId)
    if (!(film instanceof HTMLVideoElement)) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    film.addEventListener('playing', onPlay)
    film.addEventListener('pause', onPause)
    return () => {
      film.removeEventListener('playing', onPlay)
      film.removeEventListener('pause', onPause)
    }
  }, [filmId])

  const toggle = () => {
    const film = document.getElementById(filmId)
    if (!(film instanceof HTMLVideoElement)) return
    if (film.paused) {
      film.dataset.userPaused = 'false'
      film.play().catch(() => {})
    } else {
      film.dataset.userPaused = 'true'
      film.pause()
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-controls={filmId}
      className={`absolute z-20 inline-flex size-11 items-center justify-center rounded-full border border-white/55 bg-night/45 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-kemar ${className}`}
    >
      <span className="sr-only">{playing ? 'Pause the film' : 'Play the film'}</span>
      {playing ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      )}
    </button>
  )
}

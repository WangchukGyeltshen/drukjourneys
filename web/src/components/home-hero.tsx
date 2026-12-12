import { FilmControl, SceneVideo } from '@/components/scene-video'
import { DZ } from '@/lib/dzongkha'
import { VIDEOS } from '@/lib/videos'

// The opening: pilgrims walking kora around the Memorial Chorten, and the
// promise of the page, a year walked the same slow way.
export function HomeHero() {
  const film = VIDEOS.kora
  return (
    <section id="hero" data-hero aria-labelledby="hero-heading" className="on-dark relative h-[100svh] min-h-[36rem] overflow-hidden bg-night text-white">
      <figure className="absolute inset-0">
        <div data-zoom suppressHydrationWarning className="absolute inset-0 will-change-transform">
          <SceneVideo video={film} id="film-hero" priority />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(26_17_12/0.35),rgb(26_17_12/0.72))]" />
        {/* The foot of the opening darkens to night, where the dusk below begins, so there is no seam. */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-night" />
        <figcaption className="absolute right-4 top-20 z-10 max-w-[14rem] text-right text-sm text-white/75 sm:bottom-7 sm:left-8 sm:right-auto sm:top-auto sm:max-w-[60%] sm:text-left">
          <span className="sr-only">{film.alt}. </span>
          {film.caption}
        </figcaption>
      </figure>

      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <p lang="dz" aria-hidden="true" className="rise font-dz text-4xl leading-[1.6] text-white/95 sm:text-6xl" style={{ ['--d' as string]: '200ms' }}>
          {DZ.drukYul}
        </p>
        <h1
          id="hero-heading"
          className="rise mt-3 max-w-5xl font-display text-[2.9rem] leading-[1.02] text-balance sm:text-7xl lg:text-[6rem]"
          style={{ ['--d' as string]: '380ms' }}
        >
          Walk the sacred year of Bhutan
        </h1>
        <p className="rise mt-6 max-w-xl font-verse text-xl italic text-white/90 text-balance sm:text-2xl" style={{ ['--d' as string]: '640ms' }}>
          Four seasons, a festival in each, and the old paths between them.
        </p>
      </div>

      <a
        href="#verse"
        className="rise absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-white/85 hover:text-white"
        style={{ ['--d' as string]: '1000ms' }}
      >
        <span aria-hidden="true" className="cue-line block h-12 w-px bg-white/25" />
        <span className="hidden sm:block">Scroll to begin the journey</span>
        <span className="sm:hidden">Begin</span>
      </a>
      <FilmControl filmId="film-hero" className="bottom-6 right-4 sm:right-8" />
    </section>
  )
}

import Link from 'next/link'

// The header floats over the page: clear over a full-screen opening, dark
// glass once the visitor walks on (see .site-header in globals.css and the
// motion root). The name, and two ways on: every journey, or plan one.
export function SiteHeader() {
  return (
    <header className="site-header on-dark fixed inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4">
        <Link href="/" className="font-display text-xl tracking-wide text-white sm:text-2xl">
          DrukJourneys
        </Link>
        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-3">
          <Link href="/#journeys" className="pill pill-glass pill-sm">
            Journeys
          </Link>
          <Link href="/#plan" className="pill pill-light pill-sm hidden sm:inline-flex">
            Plan your journey
          </Link>
          <Link href="/#plan" className="pill pill-light pill-sm sm:hidden">
            Plan
          </Link>
        </nav>
      </div>
    </header>
  )
}

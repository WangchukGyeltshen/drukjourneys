import Link from 'next/link'
import { whatsappLink } from '@/lib/contact'

// Transparent at rest so the header blends into the page, and filled with the
// site's dark ink colour on hover. Keyboard focus does the same, so keyboard
// users get the same dark bar and white focus rings.
export function SiteHeader() {
  return (
    <header className="bg-transparent text-ink transition-colors duration-300 hover:bg-ink hover:text-white focus-within:bg-ink focus-within:text-white focus-within:[&_:focus-visible]:outline-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          DrukJourneys
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/" className="underline-offset-4 hover:underline">
                Packages
              </Link>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
              >
                Enquire
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

import type { ReactNode } from 'react'
import { SideContours } from '@/components/contour-lines'

// The shape of the home hero: words and a photo panel on the left, a card
// that overlaps the photo on the right. The live hero and the placeholder shown
// while the visitor's choices load both use it, so the page does not jump.
export function HeroLayout({
  copy,
  photo,
  promises,
  card,
}: {
  copy: ReactNode
  photo: ReactNode
  promises: ReactNode
  card: ReactNode
}) {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-linear-to-b from-glacier to-paper">
      <SideContours />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="relative">
          <div className="lg:w-[calc(100%-22rem)]">
            {copy}
            <div className="relative isolate mt-8 h-72 overflow-hidden rounded-3xl bg-line shadow-xl sm:h-96 lg:h-[26rem]">
              {photo}
            </div>
            <div className="hidden lg:block">{promises}</div>
          </div>
          <div className="mt-8 lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:w-[30rem]">{card}</div>
          <div className="lg:hidden">{promises}</div>
        </div>
      </div>
    </section>
  )
}

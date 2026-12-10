import Image from 'next/image'
import { HeroCopy, HeroPromises } from '@/components/hero-copy'
import { HeroLayout } from '@/components/hero-layout'
import { TripPicker } from '@/components/trip-picker'
import type { BrowseFilters } from '@/lib/filters'

// The hero reads the visitor's choices from the URL, so it renders behind a
// Suspense boundary on the home page. While it loads, this version shows the
// same words and photo with an empty card, so the page does not jump.
export function HomeHeroFallback() {
  return (
    <HeroLayout
      copy={<HeroCopy />}
      promises={<HeroPromises />}
      photo={
        <Image
          src="/packages/snowman-trek.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 800px, 100vw"
          className="object-cover"
        />
      }
      card={<div aria-hidden="true" className="min-h-96 rounded-3xl border border-line bg-paper shadow-2xl ring-8 ring-white/60" />}
    />
  )
}

export function HomeHero({ filters, showClear }: { filters: BrowseFilters; showClear: boolean }) {
  return <TripPicker filters={filters} showClear={showClear} />
}

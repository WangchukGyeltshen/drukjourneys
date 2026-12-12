'use client'

import Image from 'next/image'
import { HeroCopy, HeroPromises } from '@/components/hero-copy'
import { HeroLayout } from '@/components/hero-layout'
import { useBrowseFilters } from '@/components/package-browser'
import { TripPicker } from '@/components/trip-picker'

// The hero reads the visitor's choices from the address in the browser, so it
// sits behind a Suspense boundary on the home page. The page is built ahead of
// time with this version: the same words and photo with an empty card, so
// nothing jumps when the real picker appears.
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

export function HomeHero() {
  const filters = useBrowseFilters()
  const showClear = Boolean(filters.dzongkhag || filters.category || filters.maxDurationDays)
  return <TripPicker filters={filters} showClear={showClear} />
}

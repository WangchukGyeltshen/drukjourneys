'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { HeroCopy, HeroPromises } from '@/components/hero-copy'
import { HeroLayout } from '@/components/hero-layout'
import type { PackageCategory } from '@/lib/packages'
import type { BrowseFilters } from '@/lib/filters'
import { CATEGORIES, CATEGORY_LABELS, DURATION_OPTIONS, DZONGKHAGS } from '@/lib/format'

const DEFAULT_PHOTO = '/packages/snowman-trek.jpg'

// Which photo fills the hero for each kind of trip. We only have a few photos
// so far, so some kinds share one; new photos can be added here. The cultural
// package photo is two pictures side by side, which looks split at hero size,
// so it is not used here.
const CATEGORY_PHOTO: Record<PackageCategory, string> = {
  CULTURAL: '/packages/thimphu-tshechu.jpg',
  TREKKING: '/packages/druk-path-trek.jpg',
  FESTIVAL: '/packages/thimphu-tshechu.jpg',
  PILGRIMAGE: '/packages/druk-path-trek.jpg',
  ADVENTURE: DEFAULT_PHOTO,
  WELLNESS: DEFAULT_PHOTO,
}

// Simple line icons, drawn on a 24 by 24 grid.
const CATEGORY_ICON: Record<PackageCategory, string> = {
  CULTURAL: 'M3 21h18M5 21v-7h14v7M4 14l8-6 8 6M12 8V3',
  TREKKING: 'M3 20l6-11 4 6 3-4 5 9z',
  FESTIVAL: 'M5 3v18M5 4h13l-3.5 4.5L18 13H5',
  PILGRIMAGE: 'M12 3v3M9.5 6h5M8 10h8M6.5 14h11M5 18h14M4 21h16',
  ADVENTURE: 'M12 3a9 9 0 100 18 9 9 0 000-18zM15.5 8.5l-2 5-5 2 2-5z',
  WELLNESS: 'M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19c3-5 6-8 10-10',
}

const PHOTOS = [...new Set([DEFAULT_PHOTO, ...Object.values(CATEGORY_PHOTO)])]

const selectClass =
  'mt-1 min-h-11 w-full rounded-xl border border-line bg-paper px-3 py-2 text-base text-ink'

// The hero is a plain GET form, so the choices live in the URL and results can
// be shared. Every tile is a native radio button, so the keyboard and screen
// readers work as expected. JavaScript only adds the photo change: picking a
// kind of trip fades the hero photo to match. The key rebuilds the form when
// the active filters change, because defaultChecked is only read when a form
// first appears.
export function TripPicker({ filters, showClear }: { filters: BrowseFilters; showClear: boolean }) {
  const [category, setCategory] = useState<PackageCategory | undefined>(filters.category)
  const activePhoto = category ? CATEGORY_PHOTO[category] : DEFAULT_PHOTO

  return (
    <HeroLayout
      copy={<HeroCopy />}
      promises={<HeroPromises />}
      photo={
        <>
      {/* The photos are decoration, so they have no alt text. All of them are
          loaded up front so the change is smooth, and only the active one is
          visible. */}
      {PHOTOS.map((photo) => (
        <Image
          key={photo}
          src={photo}
          alt=""
          fill
          priority={photo === DEFAULT_PHOTO}
          loading="eager"
          sizes="(min-width: 1024px) 800px, 100vw"
          className={`object-cover object-center transition-[opacity,transform] duration-1000 ease-out ${
            photo === activePhoto ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ))}
      <p
        aria-hidden="true"
        className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm"
      >
        {category ? `${CATEGORY_LABELS[category]} trips` : 'Trips across Bhutan'}
      </p>
        </>
      }
      card={
    <form
      key={`${filters.dzongkhag ?? ''}|${filters.category ?? ''}|${filters.maxDurationDays ?? ''}`}
      action="/#packages"
      method="get"
      autoComplete="off"
      className="rounded-3xl border border-line bg-paper p-6 text-ink shadow-xl ring-8 ring-white/60 sm:p-8"
    >
      <h2 className="text-balance text-center font-display text-2xl font-semibold tracking-tight">
          What kind of trip are you after?
        </h2>

        <fieldset className="mt-6">
          <legend className="sr-only">Type of trip</legend>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((value) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-base font-medium transition-colors duration-200 hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand"
              >
                <input
                  type="radio"
                  name="category"
                  value={value}
                  defaultChecked={filters.category === value}
                  onChange={() => setCategory(value)}
                  className="sr-only"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={CATEGORY_ICON[value]} />
                </svg>
                {CATEGORY_LABELS[value]}
              </label>
            ))}
          </div>
        </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="maxDurationDays" className="text-sm font-medium text-muted">
            Length of trip
          </label>
          <select
            id="maxDurationDays"
            name="maxDurationDays"
            defaultValue={filters.maxDurationDays ? String(filters.maxDurationDays) : ''}
            className={selectClass}
          >
            <option value="">Any length</option>
            {DURATION_OPTIONS.map((days) => (
              <option key={days} value={days}>
                Up to {days} days
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="dzongkhag" className="text-sm font-medium text-muted">
            Where
          </label>
          <select
            id="dzongkhag"
            name="dzongkhag"
            defaultValue={filters.dzongkhag ?? ''}
            className={selectClass}
          >
            <option value="">Anywhere in Bhutan</option>
            {DZONGKHAGS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-7 flex flex-col items-center gap-4">
        <button
          type="submit"
          className="min-h-12 w-full rounded-full bg-brand px-10 py-2 text-base font-semibold text-white transition hover:bg-brand-deep sm:w-auto"
        >
          Show trips
        </button>
        {showClear ? (
          <Link href="/#packages" className="text-base font-medium text-brand underline underline-offset-4">
            Clear choices
          </Link>
        ) : null}
      </div>
    </form>
      }
    />
  )
}

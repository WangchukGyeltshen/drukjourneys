/**
 * The trips on offer. The site is static, so the packages live here instead of
 * in a database. Edit this list to change what the site shows.
 *
 * The text, prices and lengths are the sample content from the original
 * booking system, so review them before launch. The seasons each trip runs in
 * on the home page, and its "when" line, are sample choices too.
 */

import { PHOTOS, type Photo } from '@/lib/photos'
import type { SeasonId } from '@/lib/seasons'

export type PackageCategory =
  | 'CULTURAL'
  | 'TREKKING'
  | 'FESTIVAL'
  | 'PILGRIMAGE'
  | 'ADVENTURE'
  | 'WELLNESS'

export type TourPackage = {
  /** Used in the page address, so keep it short, lowercase and unique. */
  id: string
  title: string
  description: string
  /** Every dzongkhag (district) the trip visits, in the order the trip reaches them. */
  dzongkhags: readonly string[]
  category: PackageCategory
  /** The chapter of the year the trip is told in on the home page. */
  /** Every season the trip runs in. The first is where its full panel sits on the home page. */
  seasons: readonly SeasonId[]
  /** When the trip runs, in plain words. */
  when: string
  durationDays: number
  // Kept as a string, like the money values of the old API, so formatting is unchanged.
  basePrice: string
  currency: string
  requiresSpecialPermit: boolean
  /** A licensed photograph, credited in the footer through lib/photos.ts. */
  photo: Photo | null
}

export const PACKAGES: readonly TourPackage[] = [
  {
    id: 'paro-thimphu-cultural-explorer',
    title: 'Paro & Thimphu Cultural Explorer',
    description:
      "A classic introduction to Bhutan: Tiger's Nest Monastery, Thimphu's dzongs, and local markets.",
    dzongkhags: ['Paro', 'Thimphu'],
    category: 'CULTURAL',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    when: 'All year; clear and quiet in winter',
    durationDays: 5,
    basePrice: '1450',
    currency: 'USD',
    requiresSpecialPermit: false,
    photo: PHOTOS.taktsang,
  },
  {
    id: 'druk-path-trek',
    title: 'Druk Path Trek',
    description:
      'A moderate 6-day trek between Paro and Thimphu, passing high-altitude lakes and yak herder camps.',
    dzongkhags: ['Paro', 'Thimphu'],
    category: 'TREKKING',
    seasons: ['spring', 'autumn'],
    when: 'March to May, and September to November',
    durationDays: 6,
    basePrice: '1800',
    currency: 'USD',
    requiresSpecialPermit: false,
    photo: PHOTOS.jimilangTsho,
  },
  {
    id: 'thimphu-tshechu-festival-tour',
    title: 'Thimphu Tshechu Festival Tour',
    description:
      'Timed to the annual Thimphu Tshechu mask-dance festival, with cultural sightseeing around the capital.',
    dzongkhags: ['Thimphu'],
    category: 'FESTIVAL',
    seasons: ['autumn'],
    when: 'Around the Thimphu Tshechu, usually September or October',
    durationDays: 4,
    basePrice: '1200',
    currency: 'USD',
    requiresSpecialPermit: false,
    photo: PHOTOS.thimphuTshechu,
  },
  {
    id: 'snowman-trek',
    title: 'Snowman Trek',
    description:
      "One of the world's most difficult treks, crossing remote high-altitude passes in northern Bhutan.",
    dzongkhags: ['Gasa'],
    category: 'TREKKING',
    seasons: ['autumn'],
    when: 'Usually September and October',
    durationDays: 25,
    basePrice: '9500',
    currency: 'USD',
    requiresSpecialPermit: true,
    photo: PHOTOS.jomolhari,
  },
]

/** Returns null when there is no package with that id. */
export async function getPackage(id: string) {
  return PACKAGES.find((pkg) => pkg.id === id) ?? null
}

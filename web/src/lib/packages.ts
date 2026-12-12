/**
 * The trips on offer. The site is static, so the packages live here instead of
 * in a database. Edit this list to change what the site shows.
 *
 * The text, prices and lengths are the sample content from the original
 * booking system, so review them before launch.
 */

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
  dzongkhag: string
  category: PackageCategory
  durationDays: number
  // Kept as a string, like the money values of the old API, so formatting is unchanged.
  basePrice: string
  currency: string
  requiresSpecialPermit: boolean
  imageUrl: string | null
}

export type Pagination = {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type PackageFilters = {
  dzongkhag?: string
  category?: PackageCategory
  maxDurationDays?: number
  maxPrice?: number
  page?: number
  pageSize?: number
}

export const PACKAGES: readonly TourPackage[] = [
  {
    id: 'paro-thimphu-cultural-explorer',
    title: 'Paro & Thimphu Cultural Explorer',
    description:
      "A classic introduction to Bhutan: Tiger's Nest Monastery, Thimphu's dzongs, and local markets.",
    dzongkhag: 'Paro',
    category: 'CULTURAL',
    durationDays: 5,
    basePrice: '1450',
    currency: 'USD',
    requiresSpecialPermit: false,
    imageUrl: '/packages/paro-thimphu-cultural.jpg',
  },
  {
    id: 'druk-path-trek',
    title: 'Druk Path Trek',
    description:
      'A moderate 6-day trek between Paro and Thimphu, passing high-altitude lakes and yak herder camps.',
    dzongkhag: 'Paro',
    category: 'TREKKING',
    durationDays: 6,
    basePrice: '1800',
    currency: 'USD',
    requiresSpecialPermit: false,
    imageUrl: '/packages/druk-path-trek.jpg',
  },
  {
    id: 'thimphu-tshechu-festival-tour',
    title: 'Thimphu Tshechu Festival Tour',
    description:
      'Timed to the annual Thimphu Tshechu mask-dance festival, with cultural sightseeing around the capital.',
    dzongkhag: 'Thimphu',
    category: 'FESTIVAL',
    durationDays: 4,
    basePrice: '1200',
    currency: 'USD',
    requiresSpecialPermit: false,
    imageUrl: '/packages/thimphu-tshechu.jpg',
  },
  {
    id: 'snowman-trek',
    title: 'Snowman Trek',
    description:
      "One of the world's most difficult treks, crossing remote high-altitude passes in northern Bhutan.",
    dzongkhag: 'Gasa',
    category: 'TREKKING',
    durationDays: 25,
    basePrice: '9500',
    currency: 'USD',
    requiresSpecialPermit: true,
    imageUrl: '/packages/snowman-trek.jpg',
  },
]

/** The packages that match the filters, one page at a time. */
export async function listPackages(filters: PackageFilters = {}) {
  const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 12
  const page = filters.page && filters.page > 0 ? filters.page : 1

  const matches = PACKAGES.filter(
    (pkg) =>
      (!filters.dzongkhag || pkg.dzongkhag === filters.dzongkhag) &&
      (!filters.category || pkg.category === filters.category) &&
      (!filters.maxDurationDays || pkg.durationDays <= filters.maxDurationDays) &&
      (!filters.maxPrice || Number(pkg.basePrice) <= filters.maxPrice),
  )

  const total = matches.length
  const start = (page - 1) * pageSize
  return {
    packages: matches.slice(start, start + pageSize),
    pagination: { page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) },
  }
}

/** Returns null when there is no package with that id. */
export async function getPackage(id: string) {
  return PACKAGES.find((pkg) => pkg.id === id) ?? null
}

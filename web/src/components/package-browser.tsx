'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { PackageCard } from '@/components/package-card'
import { PaginationNav } from '@/components/pagination-nav'
import { Reveal } from '@/components/reveal'
import { PAGE_SIZE, parseFilters, toQuery, type BrowseFilters } from '@/lib/filters'
import { listPackages } from '@/lib/packages'

/**
 * The visitor's choices live in the address (for example ?category=TREKKING),
 * so results can be shared. The home page itself is plain static HTML, and the
 * choices are applied here, in the browser.
 */
export function useBrowseFilters(): BrowseFilters {
  const searchParams = useSearchParams()
  return useMemo(() => parseFilters(Object.fromEntries(searchParams.entries())), [searchParams])
}

function matching(filters: BrowseFilters) {
  return listPackages({
    dzongkhag: filters.dzongkhag,
    category: filters.category,
    maxDurationDays: filters.maxDurationDays,
    page: filters.page,
    pageSize: PAGE_SIZE,
  })
}

/** The pill next to the section heading. */
export function PackageCount() {
  const filters = useBrowseFilters()
  const { pagination } = matching(filters)
  return (
    <p role="status" className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-medium text-muted">
      {pagination.total} {pagination.total === 1 ? 'package' : 'packages'}
    </p>
  )
}

/** The cards for a given set of choices. Also used, unfiltered, before the browser has read the address. */
export function PackageGrid({ filters }: { filters: BrowseFilters }) {
  const { packages, pagination } = matching(filters)

  return (
    <div className="mt-10 space-y-8">
      {packages.length === 0 ? (
        <div className="rounded-3xl border border-line bg-paper p-8">
          <h2 className="font-display text-xl font-semibold">No packages match these filters</h2>
          <p className="mt-2 text-muted">
            Try a different dzongkhag or type of trip, or{' '}
            <Link href="/#packages" className="font-medium text-brand underline underline-offset-4">
              clear the filters
            </Link>
            .
          </p>
        </div>
      ) : (
        /* Flex, not a grid, so a last row with fewer cards is centred instead of
            leaving one card alone on the left. Each card takes one half or one
            third of the row, minus its share of the 1.5rem gaps. */
        <ul className="flex flex-wrap justify-center gap-6">
          {packages.map((pkg, index) => (
            <li key={pkg.id} className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <Reveal className="flex w-full" delay={(index % 3) * 90}>
                <PackageCard pkg={pkg} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
      <PaginationNav pagination={pagination} query={toQuery(filters)} />
    </div>
  )
}

/** The cards for whatever choices are in the address. */
export function PackageGridFromAddress() {
  return <PackageGrid filters={useBrowseFilters()} />
}

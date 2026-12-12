import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { HomeHero, HomeHeroFallback } from "@/components/home-hero";
import { PackageCard } from "@/components/package-card";
import { PaginationNav } from "@/components/pagination-nav";
import { Reveal } from "@/components/reveal";
import { SideContours } from "@/components/contour-lines";
import { HowItWorks } from "@/components/how-it-works";
import { WhyBhutan } from "@/components/why-bhutan";
import { TravellerGuide } from "@/components/traveller-guide";
import { ClosingCta } from "@/components/closing-cta";
import { listPackages } from "@/lib/packages";
import { PAGE_SIZE, parseFilters, toQuery, type RawSearchParams } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Tour packages in Bhutan",
};

export default function HomePage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <>
      {/* The hero reads the visitor's choices from the URL, so it streams in
          behind its own boundary, like the package list below it. */}
      <Suspense fallback={<HomeHeroFallback />}>
        <Hero searchParams={searchParams} />
      </Suspense>
      {/* The same contour lines as the hero, fainter, so the page reads as one piece. */}
      <div className="relative overflow-hidden">
        <SideContours strength="quiet" />
        <section
          id="packages"
          aria-labelledby="packages-heading"
          className="relative mx-auto w-full max-w-6xl scroll-mt-4 px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <h2 id="packages-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Tour packages
              </h2>
              <p className="mt-3 max-w-xl text-lg text-muted">
                The price shown is for the package. Government visitor fees are not included, and we
                explain them when you enquire.
              </p>
            </div>
            {/* The count needs the same request data as the list, so it streams in
                behind its own boundary while the heading renders at once. */}
            <Suspense fallback={<span aria-hidden="true" className="h-6 w-24 rounded-full bg-line motion-safe:animate-pulse" />}>
              <PackageCount searchParams={searchParams} />
            </Suspense>
          </div>
          {/* searchParams is only known per request, so everything that reads it
              streams in behind this boundary while the heading renders at once. */}
          <Suspense fallback={<BrowseSkeleton />}>
            <Browse searchParams={searchParams} />
          </Suspense>
        </section>
      </div>
      <HowItWorks />
      <WhyBhutan />
      <TravellerGuide />
      <ClosingCta />
    </>
  );
}

async function Hero({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const filters = parseFilters(await searchParams);
  const hasFilters = Boolean(filters.dzongkhag || filters.category || filters.maxDurationDays);
  return <HomeHero filters={filters} showClear={hasFilters} />;
}

async function PackageCount({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const filters = parseFilters(await searchParams);
  const { pagination } = await listPackages({
    dzongkhag: filters.dzongkhag,
    category: filters.category,
    maxDurationDays: filters.maxDurationDays,
    page: filters.page,
    pageSize: PAGE_SIZE,
  });
  return (
    <p role="status" className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-medium text-muted">
      {pagination.total} {pagination.total === 1 ? "package" : "packages"}
    </p>
  );
}

async function Browse({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const filters = parseFilters(await searchParams);
  const { packages, pagination } = await listPackages({
    dzongkhag: filters.dzongkhag,
    category: filters.category,
    maxDurationDays: filters.maxDurationDays,
    page: filters.page,
    pageSize: PAGE_SIZE,
  });

  return (
    <div className="mt-10 space-y-8">
      {packages.length === 0 ? (
        <div className="rounded-3xl border border-line bg-paper p-8">
          <h2 className="font-display text-xl font-semibold">No packages match these filters</h2>
          <p className="mt-2 text-muted">
            Try a different dzongkhag or type of trip, or{" "}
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
  );
}

function BrowseSkeleton() {
  return (
    <div className="mt-10 space-y-8">
      <p role="status" className="sr-only">
        Loading packages
      </p>
      <ul aria-hidden="true" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index} className="h-96 rounded-3xl border border-line bg-paper motion-safe:animate-pulse" />
        ))}
      </ul>
    </div>
  );
}

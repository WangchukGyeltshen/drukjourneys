import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeHero, HomeHeroFallback } from "@/components/home-hero";
import { PackageCount, PackageGrid, PackageGridFromAddress } from "@/components/package-browser";
import { SideContours } from "@/components/contour-lines";
import { HowItWorks } from "@/components/how-it-works";
import { WhyBhutan } from "@/components/why-bhutan";
import { TravellerGuide } from "@/components/traveller-guide";
import { ClosingCta } from "@/components/closing-cta";

export const metadata: Metadata = {
  title: "Tour packages in Bhutan",
};

export default function HomePage() {
  return (
    <>
      {/* The hero and the package list read the visitor's choices from the
          address in the browser, so the page itself stays plain static HTML.
          Until the browser has read the address, the list shows every package. */}
      <Suspense fallback={<HomeHeroFallback />}>
        <HomeHero />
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
            <Suspense fallback={<span aria-hidden="true" className="h-6 w-24 rounded-full bg-line" />}>
              <PackageCount />
            </Suspense>
          </div>
          <Suspense fallback={<PackageGrid filters={{ page: 1 }} />}>
            <PackageGridFromAddress />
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

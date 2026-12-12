import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EnquiryButtons } from "@/components/enquiry-buttons";
import { PACKAGES, getPackage } from "@/lib/packages";
import {
  CATEGORY_LABELS,
  formatDuration,
  formatPrice,
} from "@/lib/format";

// Search engines show about 160 characters, so cut the description there,
// at a word boundary.
function shortDescription(text: string): string {
  if (text.length <= 160) {
    return text;
  }
  return `${text.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

// Every package page is built ahead of time from the list in lib/packages.
export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ id: pkg.id }));
}

// The package comes from a cached call, and the rest of the page already
// waits for the request behind a Suspense boundary, so the title streams in
// with it. If the API cannot be reached the page falls back to a generic
// title instead of failing the whole page for the sake of a tab name.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const pkg = await getPackage(id);
    if (!pkg) {
      return { title: "Package not found" };
    }
    return { title: pkg.title, description: shortDescription(pkg.description) };
  } catch {
    return { title: "Package details" };
  }
}

export default function PackagePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <Link href="/" className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">
        All packages
      </Link>
      {/* params is only known per request, so it is read behind this boundary. */}
      <Suspense fallback={<DetailSkeleton />}>
        <PackageDetail params={params} />
      </Suspense>
    </div>
  );
}

async function PackageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = await getPackage(id);
  if (!pkg) {
    notFound();
  }

  return (
    <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_20rem]">
      <article>
        {pkg.imageUrl ? (
          <div className="reveal-window relative mb-6 aspect-[3/2] w-full overflow-hidden bg-line sm:aspect-[2/1]">
            <Image
              src={pkg.imageUrl}
              alt={`${pkg.title}, ${pkg.dzongkhag}`}
              fill
              priority
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <p className="text-base font-semibold text-muted">{CATEGORY_LABELS[pkg.category]}</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {pkg.title}
        </h1>
        <p className="mt-4 max-w-prose text-lg">{pkg.description}</p>

        <dl className="mt-8 grid max-w-prose grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-line pt-6 text-base">
          <dt className="font-semibold">Dzongkhag</dt>
          <dd>{pkg.dzongkhag}</dd>
          <dt className="font-semibold">Length</dt>
          <dd>{formatDuration(pkg.durationDays)}</dd>
          <dt className="font-semibold">Guide and vehicle</dt>
          <dd>A licensed local guide and a vehicle come with every trip.</dd>
          {pkg.requiresSpecialPermit ? (
            <>
              <dt className="font-semibold text-maroon">Permit</dt>
              <dd className="font-medium text-maroon">This package requires a special permit.</dd>
            </>
          ) : null}
        </dl>
      </article>

      <aside className="h-fit border border-line bg-paper p-6">
        <p className="font-display text-3xl font-semibold">
          {formatPrice(pkg.basePrice, pkg.currency)}
        </p>
        <p className="mt-1 text-base text-muted">package price</p>
        <p className="mt-4 text-base">
          Government fees for visitors are not part of this price. We explain them when you enquire.
        </p>
        <div className="mt-6 border-t border-line pt-6">
          <p className="mb-3 font-semibold">Interested in this trip?</p>
          <EnquiryButtons trip={pkg} />
        </div>
      </aside>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="mt-4">
      <p role="status" className="sr-only">
        Loading package
      </p>
      <div aria-hidden="true" className="space-y-4">
        <div className="h-5 w-32 bg-line" />
        <div className="h-10 w-3/4 bg-line" />
        <div className="h-24 max-w-prose bg-line" />
      </div>
    </div>
  );
}

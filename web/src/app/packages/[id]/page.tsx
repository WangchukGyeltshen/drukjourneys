import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EnquiryButtons } from "@/components/enquiry-buttons";
import { Invitation } from "@/components/invitation";
import { MobileEnquiryBar } from "@/components/mobile-enquiry-bar";
import { Dusk } from "@/components/dusk";
import { Verse } from "@/components/verse";
import { WindowFrame } from "@/components/window-frame";
import { VISITOR_FEE_URL } from "@/lib/contact";
import { SEASONS } from "@/lib/seasons";
import { PACKAGES, getPackage } from "@/lib/packages";
import {
  CATEGORY_LABELS,
  formatDuration,
  formatPlaces,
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

// Every journey page is built ahead of time from the list in lib/packages.
export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ id: pkg.id }));
}

// The tab title and description come from the journey itself.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const pkg = await getPackage(id);
    if (!pkg) {
      return { title: "Journey not found" };
    }
    return { title: pkg.title, description: shortDescription(pkg.description) };
  } catch {
    return { title: "Journey details" };
  }
}

export default function PackagePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    // The id is read from the address; this boundary keeps the rest of the
    // page shell ready while it is.
    <Suspense fallback={<div className="h-[88svh] bg-night" aria-hidden="true" />}>
      <PackageDetail params={params} />
    </Suspense>
  );
}

const ROW = "grid grid-cols-[8rem_1fr] gap-4 border-b border-ink/15 py-4";
const TERM = "pt-0.5 text-sm font-bold uppercase tracking-wider text-muted";

async function PackageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = await getPackage(id);
  if (!pkg) {
    notFound();
  }
  const seasons = SEASONS.filter((s) => pkg.seasons.includes(s.id));
  const first = seasons[0];
  const isTrek = pkg.category === "TREKKING";
  // A journey's own verse; otherwise a cultural or festival journey borrows its
  // season's, and a trek, whose season verse would be about festivals, has none.
  const verse = pkg.verse ?? (isTrek || !first ? null : first.verse);
  const related = PACKAGES.filter(
    (other) => other.id !== pkg.id && other.seasons.some((s) => pkg.seasons.includes(s)),
  ).slice(0, 3);

  return (
    <>
      <section data-hero aria-labelledby="journey-heading" className="on-dark relative h-[88svh] min-h-[34rem] overflow-hidden bg-night text-white">
        <figure className="absolute inset-0">
          {pkg.photo ? (
            <div data-zoom suppressHydrationWarning className="absolute inset-0 will-change-transform">
              <Image src={pkg.photo.src} alt={pkg.photo.alt} fill priority sizes="100vw" className="object-cover" />
            </div>
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(26_17_12/0.45),rgb(26_17_12/0.15)_35%,rgb(26_17_12/0.8))]" />
          {pkg.photo ? (
            <figcaption className="media-caption absolute right-4 top-24 z-10 max-w-[45%] text-right sm:right-8">
              {pkg.photo.caption}
            </figcaption>
          ) : null}
        </figure>
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-[14vh] sm:px-8">
          <Link href="/#journeys" className="pill pill-glass pill-sm rise mb-8 self-start">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M10 3 5 8l5 5" />
            </svg>
            All journeys
          </Link>
          <h1 id="journey-heading" className="rise max-w-4xl font-display text-5xl leading-[1.02] text-balance sm:text-8xl" style={{ ["--d" as string]: "150ms" }}>
            {pkg.title}
          </h1>
          <p className="rise mt-5 text-xl text-parchment" style={{ ["--d" as string]: "300ms" }}>
            {formatPlaces(pkg.dzongkhags)} · {formatDuration(pkg.durationDays)}
          </p>
        </div>
      </section>

      <Dusk />
      {verse ? (
        <section aria-label={`${pkg.title}, in a few lines`} className="px-4 pb-10 pt-4 sm:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-3xl">
              <Verse lines={verse} className="font-verse text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.28]" />
            </div>
          </div>
        </section>
      ) : null}

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-4 pb-28 pt-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
        <article>
          <p suppressHydrationWarning className="reveal max-w-3xl text-pretty font-display text-2xl leading-snug sm:text-[2rem]">{pkg.description}</p>

          {pkg.dzongkhags.length > 0 ? (
            <div suppressHydrationWarning className="reveal mt-16">
              <h2 className="font-display text-3xl sm:text-4xl">The way</h2>
              {pkg.dzongkhags.length === 1 ? (
                <p className="mt-3 max-w-xl text-pretty text-muted">
                  The journey keeps to {pkg.dzongkhags[0]}. We plan the exact route with you.
                </p>
              ) : null}
              <ol className="mt-8 flex flex-wrap items-center gap-y-6">
                {pkg.dzongkhags.map((place, index) => (
                  <li key={place} className="flex items-center">
                    <span className="flex flex-col items-center gap-2">
                      <span aria-hidden="true" className="size-3.5 rotate-45 border-2 border-ochre bg-wall" />
                      <span className="font-display text-xl">{place}</span>
                    </span>
                    {index < pkg.dzongkhags.length - 1 ? (
                      <span aria-hidden="true" className="mx-4 mb-8 block h-px w-16 bg-[repeating-linear-gradient(to_right,var(--color-ochre)_0_6px,transparent_6px_12px)] sm:w-28" />
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <dl suppressHydrationWarning className="reveal mt-16 max-w-3xl border-t border-ink/25 text-base">
            <div className={ROW}>
              <dt className={TERM}>{seasons.length > 1 ? "Seasons" : "Season"}</dt>
              <dd className="-my-3 flex flex-wrap items-center gap-x-5">
                {seasons.map((season) => (
                  <span key={season.id}>
                    <span lang="dz" className="mr-1.5 font-dz text-kemar">{season.dzongkha}</span>
                    <a href={`/#${season.id}`} className="inline-flex min-h-11 items-center underline decoration-ochre decoration-2 underline-offset-[6px] hover:text-kemar">
                      {season.name}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
            <div className={ROW}>
              <dt className={TERM}>When</dt>
              <dd className="text-pretty">{pkg.when}</dd>
            </div>
            <div className={ROW}>
              <dt className={TERM}>Days</dt>
              <dd className="tabular-nums">{formatDuration(pkg.durationDays)}</dd>
            </div>
            <div className={ROW}>
              <dt className={TERM}>Style</dt>
              <dd>{CATEGORY_LABELS[pkg.category]}</dd>
            </div>
            {pkg.difficulty ? (
              <div className={ROW}>
                <dt className={TERM}>Difficulty</dt>
                <dd className="text-pretty">{pkg.difficulty}</dd>
              </div>
            ) : null}
            {pkg.highestPoint ? (
              <div className={ROW}>
                <dt className={TERM}>Highest point</dt>
                <dd className="text-pretty">{pkg.highestPoint}</dd>
              </div>
            ) : null}
            <div className={ROW}>
              <dt className={TERM}>Guide</dt>
              <dd className="text-pretty">A licensed local guide and a vehicle come with every journey.</dd>
            </div>
            {pkg.requiresSpecialPermit ? (
              <div className={ROW}>
                <dt className={TERM}>Permit</dt>
                <dd className="flex items-center gap-3 font-medium">
                  <span aria-hidden="true" className="inline-block size-2.5 shrink-0 rotate-45 bg-ochre" />
                  Needs a special permit. We arrange it with you.
                </dd>
              </div>
            ) : null}
          </dl>

          {pkg.outline && pkg.outline.length > 0 ? (
            <div suppressHydrationWarning className="reveal mt-16 max-w-3xl">
              <h2 className="font-display text-3xl sm:text-4xl">Day by day</h2>
              <ol className="mt-6 border-t border-ink/25">
                {pkg.outline.map((line, index) => (
                  <li key={index} className="border-b border-ink/15 py-4 text-pretty">
                    {line}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {isTrek ? (
            <div suppressHydrationWarning className="reveal mt-16 max-w-3xl rounded-3xl bg-paper p-7">
              <h2 className="font-display text-2xl sm:text-3xl">Before you choose this trek</h2>
              <p className="mt-3 text-pretty text-muted">
                Treks in Bhutan cross high passes, often for days away from roads. Tell us how much walking you have done
                at altitude, and we will say honestly whether this trek suits you, or suggest one that does.
              </p>
            </div>
          ) : null}
        </article>

        <aside suppressHydrationWarning data-ask className="reveal h-fit rounded-3xl bg-paper p-7 shadow-[0_30px_60px_-34px_rgb(26_17_12/0.45)] lg:sticky lg:top-28">
          <p className="text-sm font-bold uppercase tracking-wider text-muted">From</p>
          <p className="mt-1 font-display text-5xl tabular-nums">{formatPrice(pkg.basePrice, pkg.currency)}</p>
          <p className="mt-4 text-pretty text-base text-muted">
            Government visitor fees are not part of this price. We explain them for your dates when you ask; current rates
            are published by{" "}
            <a href={VISITOR_FEE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-ochre decoration-2 underline-offset-4 hover:text-kemar">
              Bhutan&rsquo;s Department of Tourism<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <EnquiryButtons trip={pkg} label="Ask about this journey" className="mt-7 !justify-start" />
        </aside>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mx-auto w-full max-w-7xl px-4 pb-28 sm:px-8">
          <h2 id="related-heading" suppressHydrationWarning className="reveal font-display text-3xl sm:text-4xl">
            Journeys in the same seasons
          </h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((other, index) => (
              <li key={other.id} suppressHydrationWarning className="reveal" style={{ ["--d" as string]: `${index * 110}ms` }}>
                <Link href={`/packages/${other.id}`} className="group block">
                  {other.photo ? (
                    <WindowFrame photo={other.photo} decorative sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="slim aspect-[4/3]" />
                  ) : null}
                  <span className="mt-5 block font-display text-2xl group-hover:text-kemar">{other.title}</span>
                  <span className="mt-1 block tabular-nums text-muted">
                    {formatDuration(other.durationDays)} · from {formatPrice(other.basePrice, other.currency)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Invitation trip={pkg} />
      <MobileEnquiryBar trip={pkg} />
    </>
  );
}

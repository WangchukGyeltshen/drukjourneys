import Link from "next/link";
import { PACKAGES } from "@/lib/packages";
import { formatDuration } from "@/lib/format";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-16 sm:px-8">
      <h1 className="font-display text-5xl leading-tight text-balance sm:text-6xl">This path leads nowhere</h1>
      <p className="mt-4 max-w-prose text-pretty text-xl text-muted">
        The page may have moved, or the journey is no longer offered. These are the journeys there are now.
      </p>
      <ul className="mt-10 border-t border-ink/25">
        {PACKAGES.map((pkg) => (
          <li key={pkg.id} className="border-b border-ink/15">
            <Link href={`/packages/${pkg.id}`} className="group flex min-h-16 flex-wrap items-baseline justify-between gap-x-6 py-4">
              <span className="font-display text-2xl group-hover:text-kemar">{pkg.title}</span>
              <span className="tabular-nums text-muted">{formatDuration(pkg.durationDays)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/" className="pill pill-primary mt-10">
        Back to the beginning
      </Link>
    </div>
  );
}

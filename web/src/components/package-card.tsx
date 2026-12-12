import Image from 'next/image'
import Link from 'next/link'
import type { TourPackage } from '@/lib/packages'
import { CATEGORY_LABELS, formatDuration, formatPrice } from '@/lib/format'

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="group relative flex w-full flex-col rounded-3xl border border-line bg-paper shadow-sm transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1">
      {/* The photo sits inside the card with a small margin. The category and
          length are small badges on it, which keeps the text below short. The
          frame is always drawn, so the badges still show without a photo. */}
      <div className="relative m-2.5 aspect-[3/2] overflow-hidden rounded-2xl bg-line">
        {pkg.imageUrl ? (
          <Image
            src={pkg.imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
          />
        ) : null}
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink backdrop-blur-sm">
          {CATEGORY_LABELS[pkg.category]}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {formatDuration(pkg.durationDays)}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
        <h3 className="font-display text-xl font-semibold leading-snug">
          {/* The link covers the whole card, so the card is one large tap target. */}
          <Link href={`/packages/${pkg.id}`} className="link-draw after:absolute after:inset-0">
            {pkg.title}
          </Link>
        </h3>
        <p className="mt-1 text-base text-muted">{pkg.dzongkhag}</p>
        <p className="mt-3 line-clamp-2 text-base text-muted">{pkg.description}</p>
        {pkg.requiresSpecialPermit ? (
          <p className="mt-3">
            <span className="inline-flex rounded-full bg-maroon/10 px-3 py-1 text-xs font-semibold text-maroon">
              Special permit required
            </span>
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <p>
            <span className="font-display text-xl font-semibold">
              {formatPrice(pkg.basePrice, pkg.currency)}
            </span>{' '}
            <span className="block text-sm text-muted">package price</span>
          </p>
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors duration-300 group-hover:bg-brand-deep"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  )
}

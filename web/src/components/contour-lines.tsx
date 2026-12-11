import type { CSSProperties } from 'react'

/**
 * Thin elevation lines, like the contours on a trekking map, in the brand blue.
 * The drawings are static files in public/decor, shown as background pictures
 * because they are decoration only. Every layer fades out at the top and bottom,
 * so the lines never end in a hard edge under the navigation bar or above the
 * next section, and the whole thing stays faint.
 */

// Fades the top and bottom edges of a layer.
const FADE_VERTICAL = 'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)'

// Combines two fades so both apply at once. The unprefixed and -webkit- versions
// are both set, because older browsers only understand the prefixed one.
function maskStyle(horizontal: string): CSSProperties {
  const image = `${horizontal}, ${FADE_VERTICAL}`
  return {
    maskImage: image,
    maskComposite: 'intersect',
    WebkitMaskImage: image,
    WebkitMaskComposite: 'source-in',
  }
}

const MARGIN_CLASS =
  'pointer-events-none absolute inset-y-0 hidden w-[calc((100%-72rem)/2)] bg-cover bg-center min-[1400px]:block'
const CENTRE_CLASS =
  "pointer-events-none absolute inset-y-0 left-1/2 w-[72rem] -translate-x-1/2 bg-cover bg-center blur-[3px] bg-[url('/decor/topo-wide.svg')]"

// Full class names are written out so Tailwind can find them.
// "strong" is for the hero, "quiet" is for sections further down the page.
const STRENGTH = {
  strong: { margin: 'opacity-[0.28]', centre: 'opacity-[0.16]' },
  quiet: { margin: 'opacity-[0.16]', centre: 'opacity-[0.08]' },
} as const

export function SideContours({ strength = 'strong' }: { strength?: keyof typeof STRENGTH }) {
  const level = STRENGTH[strength]
  return (
    <>
      {/* Sharp lines in each side margin, fading out toward the content. */}
      <div
        aria-hidden="true"
        className={`${MARGIN_CLASS} ${level.margin} left-0 bg-[url('/decor/topo-left.svg')]`}
        style={maskStyle('linear-gradient(to right, black 40%, transparent)')}
      />
      <div
        aria-hidden="true"
        className={`${MARGIN_CLASS} ${level.margin} right-0 bg-[url('/decor/topo-right.svg')]`}
        style={maskStyle('linear-gradient(to left, black 40%, transparent)')}
      />
      {/* A softer, blurred layer behind the content itself, fading out at both
          sides so it blends into the sharp lines in the margins. */}
      <div
        aria-hidden="true"
        className={`${CENTRE_CLASS} ${level.centre}`}
        style={maskStyle('linear-gradient(to right, transparent, black 14%, black 86%, transparent)')}
      />
    </>
  )
}

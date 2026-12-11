import { useId } from 'react'

// Five flags in the traditional order: blue, white, red, green, yellow.
// White needs a thin outline to show on the light page.
const FLAGS = [
  { fill: '#2f6fb5', stroke: 'none' },
  { fill: '#ffffff', stroke: '#9aa7b0' },
  { fill: '#c0392b', stroke: 'none' },
  { fill: '#3f8f5a', stroke: 'none' },
  { fill: '#e3b23c', stroke: 'none' },
]

const FLAG_HEIGHT = 30
const FLAG_GAP = 26
const STEP = FLAG_HEIGHT + FLAG_GAP
const TILE_HEIGHT = STEP * FLAGS.length

/**
 * One vertical string of prayer flags: a thin line with a flag hanging off it
 * every few dozen pixels, repeating for as long as the column is tall. The top
 * and bottom fade out so the string blends into the page. Flip it with a CSS
 * class to make the mirror image for the other side.
 */
function FlagString({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`h-full w-14 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] ${className ?? ''}`}
    >
      <defs>
        <pattern id={id} width="56" height={TILE_HEIGHT} patternUnits="userSpaceOnUse">
          <path d={`M10 0 V${TILE_HEIGHT}`} stroke="#9aa7b0" strokeWidth="1.5" />
          {FLAGS.map((flag, index) => {
            const top = index * STEP + FLAG_GAP / 2
            return (
              <path
                key={flag.fill}
                d={`M10 ${top} H46 L39 ${top + FLAG_HEIGHT / 2} L46 ${top + FLAG_HEIGHT} H10 Z`}
                fill={flag.fill}
                stroke={flag.stroke}
                strokeWidth="1"
              />
            )
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/**
 * Prayer flags in the empty margins on each side of the hero. They only appear
 * on screens wide enough to have real margins, and they are hidden from screen
 * readers because they are decoration.
 */
export function SideFlags() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[calc((100%-72rem)/2)] min-[1500px]:block"
      >
        <FlagString className="mx-auto" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[calc((100%-72rem)/2)] min-[1500px]:block"
      >
        <FlagString className="mx-auto -scale-x-100" />
      </div>
    </>
  )
}

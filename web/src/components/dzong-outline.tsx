/**
 * A line drawing of a dzong, the whitewashed fortress-monastery found in every
 * district of Bhutan: sloping walls, a band under the eaves, tiered roofs with
 * upturned corners, a central tower, timber windows, a gateway and cypress trees.
 * It is a single-colour outline in the brand blue, kept as a static file in
 * public/decor and shown as a background picture because it is decoration only.
 * Opacity keeps it faint so it stays behind the content.
 */
function Dzong() {
  return (
    <div
      aria-hidden="true"
      className="h-full max-h-[34rem] w-full max-w-2xl bg-[url('/decor/dzong.svg')] bg-contain bg-bottom bg-no-repeat opacity-50"
    />
  )
}

/**
 * One dzong in the empty margin on each side of the hero, resting on the bottom
 * edge. They only appear on screens wide enough to have real margins, and are
 * hidden from screen readers because they are decoration.
 */
export function SideDzongs() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[calc((100%-72rem)/2)] items-end justify-center px-4 min-[1700px]:flex"
      >
        <Dzong />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[calc((100%-72rem)/2)] items-end justify-center px-4 min-[1700px]:flex"
      >
        <Dzong />
      </div>
    </>
  )
}

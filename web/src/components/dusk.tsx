/**
 * The light returning after a dark opening: night fading into the lime-wash
 * wall, so a full-screen scene never ends on a hard edge.
 */
export function Dusk() {
  return <div aria-hidden="true" className="h-40 bg-linear-to-b from-night via-timber/40 to-transparent sm:h-56" />
}

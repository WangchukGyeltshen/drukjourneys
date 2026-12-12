import { OPENING_VERSE } from '@/lib/seasons'

// The first verse, set as a kora: the seasons run clockwise around a ring,
// and the ring turns as the visitor scrolls, the way a temple or chorten is
// walked around. The year's first line stands at the centre, where the
// chorten would be. A fixed ochre mark at the top is where the walker stands.
//
// The ring is decoration for sighted visitors; the same lines are given to
// screen readers as plain text.
const RADIUS = 236
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function OpeningVerse() {
  const [first, ...seasons] = OPENING_VERSE.lines
  const ring = seasons.map((line) => line.replace(/[,.]$/, '')).join('   ·   ') + '   ·   '

  return (
    <section id="verse" aria-labelledby="verse-heading" className="relative overflow-hidden px-4 pb-24 pt-6 sm:px-8 sm:pb-32 sm:pt-4">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <div suppressHydrationWarning className="reveal relative mx-auto aspect-square w-full max-w-[min(44rem,72svh)]">
          <svg aria-hidden="true" viewBox="0 0 520 520" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <path id="kora-path" d={`M 260,260 m -${RADIUS},0 a ${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a ${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`} />
            </defs>
            {/* The path walked: a dashed ochre circle inside the turning words. */}
            <circle cx="260" cy="260" r="196" fill="none" stroke="var(--color-ochre)" strokeWidth="1.25" strokeDasharray="2 9" strokeLinecap="round" />
            <circle cx="260" cy="260" r="262" fill="none" stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="1" />
            <g data-turn suppressHydrationWarning className="origin-center will-change-transform" style={{ transformBox: 'view-box' }}>
              <text className="fill-kemar font-verse italic" fontSize="27">
                <textPath href="#kora-path" textLength={CIRCUMFERENCE - 6} lengthAdjust="spacing">
                  {ring}
                </textPath>
              </text>
            </g>
            {/* Where the walker stands. */}
            <path d="M260 -10 l8 8 -8 8 -8 -8z" fill="var(--color-ochre)" stroke="var(--color-wall)" strokeWidth="3" paintOrder="stroke" />
          </svg>

          <div className="absolute inset-[22%] flex items-center justify-center text-center">
            <h2 id="verse-heading" className="font-display text-[clamp(1.7rem,5vw,3.3rem)] leading-[1.1] text-balance text-ink">
              {first.split(' ').map((word, index) => (
                <span key={index} className={word.toLowerCase().startsWith(OPENING_VERSE.glow[0]) ? 'text-ochre-text' : undefined}>
                  {index > 0 ? ' ' : null}
                  {word}
                </span>
              ))}
            </h2>
          </div>
          <p className="sr-only">{seasons.join(' ')}</p>
        </div>

        <div suppressHydrationWarning className="reveal max-w-md lg:justify-self-start" style={{ ['--d' as string]: '160ms' }}>
          <p className="font-verse text-2xl leading-snug text-pretty italic text-ink sm:text-[1.75rem]">
            Snow, rain, masks and cranes: each season comes round in its turn.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">{OPENING_VERSE.legend}</p>
        </div>
      </div>
    </section>
  )
}

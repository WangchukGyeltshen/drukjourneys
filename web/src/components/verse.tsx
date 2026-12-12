type VerseProps = {
  lines: readonly string[]
  /** Words set in ochre. */
  glow?: readonly string[]
  className?: string
}

/**
 * A verse hung like a thangka: an ochre rod above, an ochre rod below, and the
 * lines between them. As the visitor reaches it, the lower rod travels down
 * and the verse unrolls behind it, top to bottom, the way the great thangka
 * is let down at dawn on the last day of the Paro Tshechu (the motion root
 * sets --unroll on the element marked data-unroll). Without motion the verse
 * simply hangs, fully open. The text stays real text throughout.
 */
export function Verse({ lines, glow = [], className = '' }: VerseProps) {
  const isGlow = (word: string) => glow.includes(word.replace(/[^\p{L}]/gu, '').toLowerCase())
  return (
    <div data-unroll suppressHydrationWarning className="unroll relative">
      <span aria-hidden="true" className="unroll-rod unroll-rod-top" />
      <p className={`unroll-sheet ${className}`}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${i % 2 === 1 ? 'italic' : ''}`}>
            {line.split(' ').map((word, j) => (
              <span key={j}>
                {j > 0 ? ' ' : null}
                {isGlow(word) ? <span className="verse-glow">{word}</span> : word}
              </span>
            ))}
          </span>
        ))}
      </p>
      <span aria-hidden="true" className="unroll-rod unroll-rod-bottom" />
    </div>
  )
}

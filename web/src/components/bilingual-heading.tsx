import type { ReactNode } from 'react'

type BilingualHeadingProps = {
  /** The Dzongkha line, set above the English like a Bhutanese signboard. */
  dzongkha: string
  children: ReactNode
  id?: string
  level?: 'h1' | 'h2' | 'h3'
  className?: string
  /** Extra classes for the Dzongkha line, which takes the heading colour by default. */
  dzClassName?: string
}

/**
 * A heading stacked like the bilingual signboards across Bhutan: Dzongkha
 * on top, English below. The Dzongkha line is marked lang="dz" for the
 * font, and hidden from screen readers: many have no Dzongkha voice, and the
 * English line carries the meaning, so headings are announced cleanly.
 */
export function BilingualHeading({
  dzongkha,
  children,
  id,
  level = 'h2',
  className = '',
  dzClassName = '',
}: BilingualHeadingProps) {
  const Tag = level
  return (
    // The motion root may add .is-in to a heading marked .reveal before React hydrates it.
    <Tag id={id} suppressHydrationWarning className={`font-display text-balance ${className}`}>
      <span lang="dz" aria-hidden="true" className={`block font-dz text-[0.6em] leading-[1.7] ${dzClassName}`}>
        {dzongkha}
      </span>
      <span className="block">{children}</span>
    </Tag>
  )
}

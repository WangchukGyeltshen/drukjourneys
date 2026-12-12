import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Photo } from '@/lib/photos'

type WindowFrameProps = {
  photo: Pick<Photo, 'src' | 'alt'>
  sizes: string
  /** Sets the frame's height or aspect ratio, for example "aspect-[4/3]" or "h-full". */
  className?: string
  priority?: boolean
  /** Position in the opening sequence of the hero, when the frame opens like a shutter. */
  shutter?: number
  /** Where the picture's subject sits, passed to object-position. */
  focus?: string
  /** Set when a nearby label already says what the picture is, as in a link. */
  decorative?: boolean
}

/** A photograph set in a timber window frame with painted bands. */
export function WindowFrame({ photo, sizes, className = '', priority, shutter, focus, decorative }: WindowFrameProps) {
  return (
    <div className={`window-frame ${className}`}>
      <div
        className={`window-pane bg-wall-shade ${shutter !== undefined ? 'shutter' : ''}`}
        style={shutter !== undefined ? ({ '--i': shutter } as CSSProperties) : undefined}
      >
        <Image
          src={photo.src}
          alt={decorative ? '' : photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={focus ? { objectPosition: focus } : undefined}
        />
      </div>
    </div>
  )
}

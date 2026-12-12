/**
 * The short film loops the story uses: muted, a few seconds each, trimmed
 * from licensed Wikimedia Commons footage. They are stand-ins until the
 * agency films its own. The licences require the credit in the footer, so
 * keep `credit`, `licence` and `source` with each one.
 */
export type Video = {
  src: string
  /** A still from the loop, shown first and whenever motion is reduced. */
  poster: string
  /** Describes what the loop shows, for screen readers. */
  alt: string
  caption: string
  credit: string
  licence: string
  licenceUrl: string
  source: string
  width: number
  height: number
}

export const VIDEOS = {
  kora: {
    src: '/video/kora.mp4',
    poster: '/video/kora.jpg',
    alt: 'Pilgrims in gho and kira walk clockwise around the Memorial Chorten in Thimphu, prayer beads in hand',
    caption: 'Walking kora at the Memorial Chorten, Thimphu',
    credit: 'Arian Zwegers',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Thimphu,_Memorial_Chorten,_paying_respect.webm',
    width: 1600,
    height: 900,
  },
  cham: {
    src: '/video/cham.mp4',
    poster: '/video/cham.jpg',
    alt: 'Masked cham dancers in brocade robes whirl across a dzong courtyard while crowds watch from the galleries',
    caption: 'Masked dances at the Jakar Tshechu, Bumthang',
    credit: 'Arian Zwegers',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Jakar_tshechu,_Guru_Tshengye,_offering_to_the_Guru.webm',
    width: 1280,
    height: 720,
  },
  courtyardDance: {
    src: '/video/courtyard-dance.mp4',
    poster: '/video/courtyard-dance.jpg',
    alt: 'Women in kira and bright jackets dance in a slow circle in a temple courtyard',
    caption: 'Dancing in the courtyard of Chizhi Goenpa, Langdru',
    credit: 'Yaoshiiscool',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Bhutan_Dance.webm',
    width: 1280,
    height: 720,
  },
  monks: {
    src: '/video/monks-study.mp4',
    poster: '/video/monks-study.jpg',
    alt: 'Young monks in maroon robes sit reading their texts against a painted temple wall, their sandals lined up below',
    caption: 'Young monks at study, Tamshing Lhakhang, Bumthang',
    credit: 'Arian Zwegers',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Around_Jakar,_Tamshing_Lhakhang,_young_monks_studying.webm',
    width: 1280,
    height: 720,
  },
} as const satisfies Record<string, Video>

/**
 * Every photograph the story uses, with where it came from. These are licensed
 * stand-ins from Wikimedia Commons until the agency has its own pictures.
 * The licences require the credit shown in the footer, so keep `credit`,
 * `licence` and `source` with each photo, and add the same for new ones.
 */
export type Photo = {
  src: string
  /** Describes what the picture shows, for screen readers. */
  alt: string
  /** Shown under the picture: the place and the moment. */
  caption: string
  credit: string
  licence: string
  licenceUrl: string
  source: string
  width: number
  height: number
}

export const PHOTOS = {
  paroTshechu: {
    src: '/photos/paro-tshechu.jpg',
    alt: 'Masked dancers in yellow and red robes in the courtyard of Paro dzong, under hanging festival banners',
    caption: 'Paro Tshechu, April 2017',
    credit: 'Nimlham',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Paro_Tshechu.jpg',
    width: 1600,
    height: 1200,
  },
  phobjikhaGreen: {
    src: '/photos/phobjikha-valley-green.jpg',
    alt: 'The wide green Phobjikha valley under summer clouds, with forested hills behind',
    caption: 'Phobjikha valley as the monsoon ends, September 2013',
    credit: 'Phuentsho',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:The_Phobjikha_Valley.jpg',
    width: 1600,
    height: 1200,
  },
  punakhaRice: {
    src: '/photos/punakha-rice-terraces.jpg',
    alt: 'Green rice terraces below farmhouses on a hillside at Chuba, Punakha',
    caption: 'Rice terraces at Chuba, Punakha, as the monsoon ends, September 2012',
    credit: 'Christopher Michel',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Chuba,_Punakha,_Bhutan_(14).jpg',
    width: 1280,
    height: 853,
  },
  thimphuTshechu: {
    src: '/photos/thimphu-tshechu-ground.jpg',
    alt: 'Crowds in their finest clothes sit around the festival ground in Thimphu while dancers perform in the centre',
    caption: 'Thimphu Tshechu',
    credit: 'Kheng Singye Dorji',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Bhutan_festivals_05.jpg',
    width: 1600,
    height: 1067,
  },
  phobjikhaFrost: {
    src: '/photos/phobjikha-frost.jpg',
    alt: 'A walker on a frosted ridge above the wide Phobjikha valley, with a small white chorten beside the path',
    caption: 'Frost above the Phobjikha valley at the end of winter, March 2018',
    credit: 'Koshy Koshy',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Phobjikha_(27082568698).jpg',
    width: 1600,
    height: 1200,
  },
  cranes: {
    src: '/photos/black-necked-cranes.jpg',
    alt: 'Two black-necked cranes flying over the misty Phobjikha valley',
    caption: 'Black-necked cranes, Phobjikha, November 2018',
    credit: 'Dibyendu Ash',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Black-necked_Crane_Phobjika_Bhutan_November_2018.jpg',
    width: 718,
    height: 1076,
  },
  rinpungDzong: {
    src: '/photos/rinpung-dzong.jpg',
    alt: 'Rinpung Dzong above the Paro river, with the covered wooden bridge in front',
    caption: 'Rinpung Dzong, Paro, November 2007',
    credit: 'Christopher Fynn',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Rinpung_Dzong_Paro_2007-11-11_CJF.JPG',
    width: 1600,
    height: 1200,
  },
  taktsang: {
    src: '/photos/taktsang.jpg',
    alt: 'Taktsang monastery clinging to a sheer cliff above the forested upper Paro valley',
    caption: 'Taktsang, the Tiger\u2019s Nest, above the Paro valley, June 2018',
    credit: 'Nina R, edited by UnpetitproleX',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg',
    width: 1600,
    height: 1048,
  },
  jimilangTsho: {
    src: '/photos/jimilang-tsho.jpg',
    alt: 'Jimilang Tsho, a dark mountain lake among grassy slopes on the Druk Path',
    caption: 'Jimilang Tsho on the Druk Path',
    credit: 'Dan Nevill',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Jimilang_Tsho.jpg',
    width: 1600,
    height: 1012,
  },
  jomolhari: {
    src: '/photos/jomolhari-jangothang.jpg',
    alt: 'The snow face of Jomolhari rising above the base camp meadow at Jangothang',
    caption: 'Jomolhari from the camp at Jangothang, October 2009',
    credit: 'Christopher Fynn',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Mount_Jomolhari_from_Bhutan_2009-10-11_b.jpg',
    width: 1600,
    height: 1200,
  },
} as const satisfies Record<string, Photo>

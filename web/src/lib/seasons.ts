import { DZ } from '@/lib/dzongkha'
import { PHOTOS, type Photo } from '@/lib/photos'
import { VIDEOS, type Video } from '@/lib/videos'

/**
 * The year the home page is told through. The words are written in the
 * voice of the place: no "we" in the story itself.
 *
 * OWNER TO CHECK: the months given for each festival and for the cranes are
 * the usual ones, but festival dates follow the lunar calendar and move every
 * year. Keep them as "usually" and confirm the real dates with each traveller.
 * Check the glosses (the plain explanations of Bhutanese words) and the verses
 * too: the verses are written for this site in the voice of the place.
 */
export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter'

/**
 * How a chapter is laid out, so the walk does not repeat itself:
 * - scene: a full-screen film or photograph with the verse at its lower left;
 * - brief: a shorter scene and a shorter chapter, for a season with no journey of its own;
 * - peak: the summit of the year, a taller scene with a larger verse and its journeys side by side;
 * - framed: the verse on the wall beside the photograph in a timber window.
 */
export type ChapterForm = 'scene' | 'brief' | 'peak' | 'framed'

export type SceneMedia = { kind: 'video'; media: Video } | { kind: 'photo'; media: Photo; focus?: string }

export type Season = {
  id: SeasonId
  name: string
  dzongkha: string
  months: string
  /** Calendar months (1 to 12) that belong to this season, for the "now" marker. */
  monthNumbers: readonly number[]
  story: string
  facts: readonly { label: string; text: string }[]
  /** A few short lines in the voice of the place, set large as the chapter opens. */
  verse: readonly string[]
  /** The Bhutanese words of the story, explained plainly. */
  gloss?: string
  /** What fills the screen as the chapter opens: a film loop or a photograph. */
  scene: SceneMedia
  /** How the chapter is laid out; a full-screen scene when not given. */
  form?: ChapterForm
  /** Shown when no journey sits in this season yet. */
  emptyNote?: string
}

export const SEASONS: readonly Season[] = [
  {
    id: 'spring',
    name: 'Spring',
    dzongkha: DZ.spring,
    months: 'March to May',
    monthNumbers: [3, 4, 5],
    story:
      'Rhododendrons flower on the high passes and the valleys warm after the dry winter. In Paro the tshechu fills the dzong courtyard with masked dances, and on its last morning a great thangka is unrolled before the sun reaches the valley.',
    facts: [
      { label: 'Festival', text: 'Paro Tshechu, usually March or April' },
      { label: 'Weather', text: 'Mild days, cool nights, clear mornings' },
      { label: 'Good for', text: 'Festivals, flowers and the first treks' },
    ],
    verse: ['The passes loosen their snow.', 'Rhododendron opens on the ridges,', 'and the dzong courtyards fill with drums.'],
    gloss:
      'A dzong is a fortress that houses both a district\u2019s offices and its monks. A tshechu is a festival in honour of Guru Rinpoche, who brought Buddhism to Bhutan in the eighth century. A thangka is a painted scroll; the great one at Paro is shown only at dawn.',
    scene: { kind: 'video', media: VIDEOS.courtyardDance },
  },
  {
    id: 'summer',
    form: 'brief',
    name: 'Summer',
    dzongkha: DZ.summer,
    months: 'June to August',
    monthNumbers: [6, 7, 8],
    story:
      'The monsoon arrives from the south. Rain falls most afternoons, the rice terraces of Punakha turn a deep green, and the roads and monasteries are at their quietest.',
    facts: [
      { label: 'Weather', text: 'Warm and wet, with rain most afternoons' },
      { label: 'Festivals', text: 'Smaller local festivals, in Haa and Bumthang' },
      { label: 'Good for', text: 'Green valleys and few other visitors' },
    ],
    verse: ['Rain walks up the valleys from the south.', 'The rice stands green in its terraces,', 'and the temples keep their quiet.'],
    gloss: 'A lhakhang is a temple. Many village lhakhangs hold small festivals of their own through the year.',
    scene: { kind: 'photo', media: PHOTOS.punakhaRice },
    emptyNote: 'Or ask us for a journey built around the monsoon itself, and we will plan one around the rain.',
  },
  {
    id: 'autumn',
    form: 'peak',
    name: 'Autumn',
    dzongkha: DZ.autumn,
    months: 'September to November',
    monthNumbers: [9, 10, 11],
    story:
      'After the rain the air clears and the high passes open. The Thimphu Tshechu draws the capital to the festival ground beside Tashichho Dzong for days of masked dances, and the long treks set out.',
    facts: [
      { label: 'Festival', text: 'Thimphu Tshechu, usually September or October' },
      { label: 'Weather', text: 'Clear skies and crisp nights' },
      { label: 'Good for', text: 'Festivals and the high treks' },
    ],
    verse: [
      'After the rain the sky is washed clean.',
      'The masks come out of the dzong\u2019s dark rooms,',
      'and the whole valley gathers to watch them dance.',
    ],
    gloss:
      'Tshechu means \u201ctenth day\u201d: the festivals are held around the tenth day of a month in the Bhutanese calendar. The masked dances are called cham, and to watch them is counted a blessing.',
    scene: { kind: 'video', media: VIDEOS.cham },
  },
  {
    id: 'winter',
    form: 'framed',
    name: 'Winter',
    dzongkha: DZ.winter,
    months: 'December to February',
    monthNumbers: [12, 1, 2],
    story:
      'Snow settles on the peaks while the valleys stay dry and bright. Black-necked cranes winter in the marshes of Phobjikha, and at the turn of spring Punakha holds its drubchen and tshechu.',
    facts: [
      { label: 'Wildlife', text: 'Black-necked cranes in Phobjikha, roughly November to February' },
      { label: 'Festival', text: 'Punakha Drubchen and Tshechu, usually February or March' },
      { label: 'Weather', text: 'Cold, dry and clear' },
    ],
    verse: ['Frost on the ridge, smoke above the farmhouse.', 'The cranes come down to Phobjikha', 'and circle the monastery before they settle.'],
    gloss:
      'A drubchen is a gathering of prayer and ritual. At Punakha it also re-enacts a battle from the seventeenth century, and leads into the Punakha Tshechu.',
    scene: { kind: 'photo', media: PHOTOS.phobjikhaFrost },
  },
]

export function getSeason(id: SeasonId): Season {
  return SEASONS.find((season) => season.id === id)!
}

/** The season a calendar month (1 to 12) belongs to. */
export function seasonForMonth(month: number): SeasonId {
  return (SEASONS.find((season) => season.monthNumbers.includes(month)) ?? SEASONS[0]).id
}

/**
 * A tiny script for the top of the page. It marks the current season on the
 * <html> element before the first paint, so the hero gives the tall window to
 * the season it is now without a jump. Without JavaScript, autumn keeps it.
 * It also adds the js class, which lets the reveals hide what they will show.
 */
export const NOW_SCRIPT = `(function(){var m=${JSON.stringify(
  Object.fromEntries(SEASONS.flatMap((season) => season.monthNumbers.map((month) => [month, season.id]))),
)};var d=document.documentElement;d.dataset.now=m[new Date().getMonth()+1];d.classList.add('js')})()`

/** The verse that opens the walk, after the first scene. */
export const OPENING_VERSE = {
  lines: [
    'Here the year is walked, not counted.',
    'Snow on the passes, rain on the rice,',
    'masks in the courtyard when the harvest is in,',
    'cranes in the valley when the frost returns.',
  ],
  /** Words set in ochre. */
  glow: ['walked'],
  legend:
    'A kora is a walk of devotion, made clockwise around a temple, a chorten or a sacred mountain. This page walks the year the same way, one season after another.',
} as const

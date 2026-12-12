import { SeasonMarker } from '@/components/season-marker'
import type { Metadata } from 'next'
import { Dusk } from '@/components/dusk'
import { HomeHero } from '@/components/home-hero'
import { OpeningVerse } from '@/components/opening-verse'
import { SeasonWindows } from '@/components/season-windows'
import { SeasonChapter } from '@/components/season-chapter'
import { JourneyIndex } from '@/components/journey-index'
import { BeforeYouAsk, Invitation } from '@/components/invitation'
import { MobileEnquiryBar } from '@/components/mobile-enquiry-bar'
import { PACKAGES } from '@/lib/packages'
import { SEASONS } from '@/lib/seasons'

export const metadata: Metadata = {
  title: { absolute: 'DrukJourneys: walk the sacred year of Bhutan' },
}

// The page is a walk through the year, made like a kora: it opens among
// pilgrims, frames the year in a verse, offers four windows, then walks the
// seasons one by one, with autumn's tshechu as the high point, and closes on
// the practical notes and the invitation to ask.
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Dusk />
      <OpeningVerse />
      <SeasonWindows />
      <div id="seasons">
        {SEASONS.map((season) => (
          <SeasonChapter
            key={season.id}
            season={season}
            journeys={PACKAGES.filter((pkg) => pkg.seasons.includes(season.id))}
          />
        ))}
      </div>
      <SeasonMarker seasons={SEASONS.map(({ id, name }) => ({ id, name }))} />
      <JourneyIndex />
      <BeforeYouAsk />
      <Invitation />
      <MobileEnquiryBar />
    </>
  )
}

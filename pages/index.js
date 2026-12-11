import Slider from '@/component/HomeSections/Slider/slider'
import Aboute from '@/component/HomeSections/Aboute/Aboute'
import HearOurStories from '@/component/HomeSections/HearOurStories/HearOurStories'
import Founder from '@/component/Founder/Founder'
import Ambassadors from '@/component/Ambassadors/Ambassadors'
import Impact from '@/component/Impact/Impact'
import OurAwards from '@/component/HomeSections/OurAwards/OurAwards'
import UpcomingPrograms from '@/component/HomeSections/UpcomingPrograms/UpcomingPrograms'
import DigitalLibrary from '@/component/HomeSections/DigitalLibrary/DigitalLibrary'
import LatestUpdates from '@/component/HomeSections/LatestUpdates/LatestUpdates'
import MediaNews from '@/component/HomeSections/MediaNews/MediaNews'
import AlumniTestimonials from '@/component/HomeSections/AlumniTestimonials/AlumniTestimonials'

export default function Home() {
  return (
    <div>
      <Slider />
      <Aboute />
      <HearOurStories />
      <Founder />
      <Ambassadors />
      <Impact />
      <OurAwards />
      <UpcomingPrograms />
      <DigitalLibrary />
      <LatestUpdates />
      <MediaNews />
      <AlumniTestimonials />
    </div>
  )
}

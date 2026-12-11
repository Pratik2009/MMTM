import React from 'react'
import Head from 'next/head'
import PosterArchiveSection from '@/component/common/PosterArchiveGrid'
import {
  UPCOMING_PROGRAMS_SECTION,
  PAST_PROGRAMS_SECTION,
} from '@/data/upcomingProgramsPageData'

export default function UpcomingProgramsAndCallForApplicationsPage() {
  return (
    <>
      <Head>
        <title>
          Upcoming Programs and Call For Applications | Merck Foundation More Than A Mother
        </title>
        <meta
          name="description"
          content="Explore upcoming and past Merck Foundation programs, scholarships, summits, and calls for applications."
        />
      </Head>

      <section className="bg-white pb-14 pt-8 md:pt-12">
        <div className="mx-auto max-w-[1140px] px-[15px]">
          <PosterArchiveSection
            heading={UPCOMING_PROGRAMS_SECTION.heading}
            items={UPCOMING_PROGRAMS_SECTION.items}
            perPage={UPCOMING_PROGRAMS_SECTION.perPage}
            shadowColor="#8dc63f"
            captionClassName="text-[#0072BC]"
            showPaginationWhenSingle
          />

          <PosterArchiveSection
            heading={PAST_PROGRAMS_SECTION.heading}
            items={PAST_PROGRAMS_SECTION.items}
            perPage={PAST_PROGRAMS_SECTION.perPage}
            shadowColor="#8dc63f"
            captionClassName="text-[#0072BC]"
            className="mt-12"
          />
        </div>
      </section>
    </>
  )
}

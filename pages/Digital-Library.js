import React from 'react'
import Head from 'next/head'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import PosterArchiveSection from '@/component/common/PosterArchiveGrid'
import {
  DIGITAL_LIBRARY_PAGE_CONFIG,
  DIGITAL_LIBRARY_ITEMS,
} from '@/data/digitalLibraryPageData'

export default function DigitalLibraryPage() {
  return (
    <>
      <Head>
        <title>Digital Library | Merck Foundation More Than A Mother</title>
        <meta
          name="description"
          content="Explore Merck Foundation storybooks, leaflets, impact surveys, and magazines in the Digital Library."
        />
      </Head>

      <section className="relative overflow-hidden bg-white pb-14 pt-8 md:pt-12">
        <DecorativeFlower
          src={DIGITAL_LIBRARY_PAGE_CONFIG.flowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          <PosterArchiveSection
            heading={DIGITAL_LIBRARY_PAGE_CONFIG.heading}
            items={DIGITAL_LIBRARY_ITEMS}
            perPage={DIGITAL_LIBRARY_PAGE_CONFIG.perPage}
            shadowColor="#e61e78"
            captionClassName="text-[#444444]"
          />
        </div>
      </section>
    </>
  )
}

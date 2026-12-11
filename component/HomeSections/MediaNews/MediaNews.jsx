'use client'

import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// MEDIA DATA
// ==========================================

const sectionConfig = {
  heading: 'Media',
  viewMoreUrl: '/Media-News',
  decorationImage:
    'https://merckmorethanamother.com/public/assets/images/testi-flower.png',
}

const mediaNewsData = [
  {
    id: 1,
    title:
      'Dr. Rasha Kelej Recognised Among Africa’s Most Influential Women for…',
    leadLabel: 'Know more',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/merck_in_media/1781085787_106d5119b2e174ee20f7.jpg',
    href: 'https://uzalendonews.co.ke/dr-rasha-kelej-recognised-among-africas-most-influential-women-for-seventh-consecutive-year/?noamp=available',
  },
  {
    id: 2,
    title:
      'Merck Foundation announces 124 Winners from 32 Countries for their…',
    leadLabel: 'Read more',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/merck_in_media/1781243224_72f6d74972debf2f0171.jpg',
    href: 'https://www.indiasnews.net/news/279040447/merck-foundation-announces-124-winners-from-32-countries-for-their-more-than-a-mother-and-diabetes-and-hypertension-media-awards-2025',
  },
  {
    id: 3,
    title:
      'Merck Foundation Declared Ghana First Lady As Ambassador Of “More Than…',
    leadLabel: 'Know more',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/merck_in_media/1781243724_c11e28a48c9d51a892ed.jpg',
    href: 'https://menafn.com/1111178239/Merck-Foundation-Declared-Ghana-First-Lady-As-Ambassador-OfMore-Than-A-Mother-To-Build-Healthcare-Capacity-Break-Infertility-Stigma-And-Support-Girl-Education',
  },
  {
    id: 4,
    title: 'Merck Foundation Chairman and CEO, and 12 First Ladies of…',
    leadLabel: 'Know more',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/merck_in_media/1782125637_adf6b152e6059819e7fe.jpg',
    href: 'https://phwakawaka.home.blog/2026/06/19/press-release-merck-foundation-chairman-and-ceo-and-12-first-ladies-of-africa-and-asia-inaugurate-the-13th-merck-foundation-africa-asia-luminary-2026/',
  },
]

// ==========================================
// MEDIA CARD
// ==========================================

function MediaNewsCard({ item }) {
  return (
    <article className="px-[15px]">
      <div className="flex h-full flex-col bg-[#ffe678] p-3.5 shadow-sm">
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block no-underline"
        >
          <ImageSlot
            src={item.image}
            alt={item.title}
            className="aspect-[16/10] w-full"
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            placeholderClassName="bg-[#fff7cc] border border-dashed border-[#e0b822]"
          />

          <h6 className="mt-3 line-clamp-2 min-h-[38px] text-[13px] font-semibold leading-[19px] text-[#171717] transition-colors group-hover:text-[#0072BC]">
            {item.title}
          </h6>
        </a>

        <p className="mt-2 text-[12px] text-[#333333]">
          {item.leadLabel}{' '}
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0072BC] no-underline hover:underline"
          >
            Read More
          </a>
        </p>
      </div>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function MediaNews() {
  return (
    <section className="relative overflow-hidden bg-white py-10 md:py-14">
      <DecorativeFlower
        src={sectionConfig.decorationImage}
        className="absolute right-4 bottom-2 z-0 hidden w-[150px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          className="mb-8"
          underlineClassName="w-[60px]"
        />

        <HorizontalCarousel
          ariaLabel="Media"
          itemCount={mediaNewsData.length}
          arrowVariant="pink"
          arrowTopClass="top-[48%] -translate-y-1/2"
          prevLabel="Previous media item"
          nextLabel="Next media item"
          trackClassName="flex"
        >
          {mediaNewsData.map((item, index) => (
            <div
              key={item.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${mediaNewsData.length}`}
              className="carousel-slide w-full shrink-0 sm:w-1/2 lg:w-1/3"
            >
              <MediaNewsCard item={item} />
            </div>
          ))}
        </HorizontalCarousel>

        <div className="mt-7">
          <ViewMoreLink href={sectionConfig.viewMoreUrl} />
        </div>
      </div>
    </section>
  )
}

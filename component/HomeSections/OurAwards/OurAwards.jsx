'use client'

import React from 'react'
import Link from 'next/link'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'

// ==========================================
// OUR AWARDS DATA
// ==========================================

const sectionConfig = {
  heading: 'Our Awards',
}

const awardsData = [
  {
    id: 1,
    title: 'Merck Foundation FILM AWARDS “More Than a Mother”',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Awards/1617341136_bb2d229f1cee324a31bd.png',
    href: '/Awards/merck-foundation-film-awards-more-than-a-mother',
    fallbackColor: '#f32685',
  },
  {
    id: 2,
    title: 'Merck Foundation Media Recognition Awards “More Than a Mother”',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Awards/1617341583_234805ea126d9dd3cc83.png',
    href: '/Awards/merck-foundation-media-recognition-awards-more-than-a-mother',
    fallbackColor: '#ef5b0c',
  },
  {
    id: 3,
    title: 'Merck Foundation FASHION AWARDS “More Than a Mother”',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Awards/1617341031_8eafbb30f0884ce60548.png',
    href: '/Awards/merck-foundation-fashion-awards-more-than-a-mother',
    fallbackColor: '#0044ff',
  },
  {
    id: 4,
    title: 'Merck Foundation SONG Awards “More Than a Mother”',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Awards/1617341233_ad3793c2572f9aaea60d.png',
    href: '/Awards/merck-foundation-song-awards-more-than-a-mother',
    fallbackColor: '#7c1fa2',
  },
]

// ==========================================
// AWARD CARD
// ==========================================

function AwardCard({ award }) {
  const cardContent = (
    <ImageSlot
      src={award.image}
      alt={award.title}
      className={
        award.image ? 'w-full' : 'aspect-[16/9] w-full rounded-[24px]'
      }
      imgClassName="h-auto w-full object-contain"
      placeholderClassName="border border-dashed border-white/60"
    >
      <p className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 text-center text-[15px] font-semibold leading-[22px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
        {award.title}
      </p>
    </ImageSlot>
  )

  const linkClass =
    'group relative flex items-center justify-center no-underline transition-transform duration-300 hover:scale-[1.02]'

  return (
    <article className="px-[15px]">
      {award.href?.startsWith('/') ? (
        <Link href={award.href} className={linkClass}>
          {cardContent}
        </Link>
      ) : (
        <a
          href={award.href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {cardContent}
        </a>
      )}
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function OurAwards() {
  return (
    <section className="relative overflow-hidden bg-[#d8f4ff] py-10 md:py-14">
      <div className="mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          className="mb-8"
          underlineClassName="w-[60px]"
        />

        <HorizontalCarousel
          ariaLabel="Our Awards"
          itemCount={awardsData.length}
          arrowVariant="yellow"
          arrowTopClass="top-1/2 -translate-y-1/2"
          prevLabel="Previous award"
          nextLabel="Next award"
          trackClassName="flex items-center"
        >
          {awardsData.map((award, index) => (
            <div
              key={award.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${awardsData.length}`}
              className="carousel-slide w-full shrink-0 sm:w-1/2 lg:w-1/3"
            >
              <AwardCard award={award} />
            </div>
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  )
}

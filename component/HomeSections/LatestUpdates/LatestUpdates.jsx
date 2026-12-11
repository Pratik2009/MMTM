'use client'

import React from 'react'
import Link from 'next/link'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// LATEST UPDATES DATA
// ==========================================

const sectionConfig = {
  heading: 'Latest Updates',
  viewMoreUrl: '/Latest-Updates',
  topFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/about-flower.png',
  bottomFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/lu-flower2.png',
}

const latestUpdatesData = [
  {
    id: 1,
    description:
      'Merck Foundation declared Gabon First Lady as Ambassador of “More than a Mother” to build...',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Newsletter/1776338213_af2f9138bc2b67e6b95a.jpg',
    href: '/Latest-Updates/Merck-Foundation-declared-Gabon-First-Lady-as-Ambassador-of-More-than-a-Mother',
    staggered: false,
  },
  {
    id: 2,
    description:
      'Merck Foundation CEO celebrates 124 Winners from 32 Countries for their Media Awards for Breaking...',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Newsletter/1778476370_1e166132a349649ae843.jpeg',
    href: '/Latest-Updates/Merck-Foundation-announced-Media-Awards-Winners-2025',
    staggered: true,
  },
  {
    id: 3,
    description:
      'Merck Foundation CEO and 12 African and Asian First Ladies share their partnership journey in...',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/Newsletter/1784189226_c06c30ef1d995126b80b.jpg',
    href: '/Latest-Updates/12-First-Ladies-of-Africa-and-Asia-at-Merck-Foundation-Africa-Asia-Luminary-2026',
    staggered: false,
  },
  {
    id: 4,
    description:
      'Dr. Rasha Kelej Shares Leadership Lessons from Creating Merck Foundation’s “More Than a...',
    image:
      'https://merck-foundation.s3.amazonaws.com/Newsletter/3191778e-542e-4e75-bb0f-ab209b08e8e8_Main%20Image_Dr%20Rasha%20Kelej%20during%20her%20visit%20to%20Uganda.jpeg',
    href: '/Latest-Updates/Dr-Rasha-Kelej-Shares-Leadership-Lessons-from-Creating-Merck-Foundations-More-Than-a-Mother-Campaignas-Part-of-her-Mentorship-and-Leadership-Platform-english',
    staggered: true,
  },
]

// ==========================================
// UPDATE CARD
// ==========================================

function UpdateCard({ update }) {
  const isInternal = update.href?.startsWith('/')

  const imageBlock = (
    <ImageSlot
      src={update.image}
      alt={update.description}
      className="aspect-[16/10] w-full"
      imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
      placeholderClassName="bg-[#f0ebf8] border border-dashed border-[#b69ee6]"
    />
  )

  return (
    <article className={`px-[15px] ${update.staggered ? 'md:mt-[20px]' : ''}`}>
      <div className="flex h-full flex-col bg-white p-3 shadow-md">
        {isInternal ? (
          <Link href={update.href} className="block overflow-hidden">
            {imageBlock}
          </Link>
        ) : (
          <a
            href={update.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden"
          >
            {imageBlock}
          </a>
        )}

        <p className="mt-3 text-[12px] leading-[18px] text-[#333333]">
          {update.description}{' '}
          {isInternal ? (
            <Link
              href={update.href}
              className="font-semibold text-[#0072BC] no-underline hover:underline"
            >
              Read more
            </Link>
          ) : (
            <a
              href={update.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0072BC] no-underline hover:underline"
            >
              Read more
            </a>
          )}
        </p>
      </div>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function LatestUpdates() {
  return (
    <section className="relative overflow-hidden bg-[#2a0468] py-10 md:py-14">
      <DecorativeFlower
        src={sectionConfig.topFlowerImage}
        className="absolute -left-6 top-16 z-0 hidden w-[150px] md:block"
      />
      <DecorativeFlower
        src={sectionConfig.bottomFlowerImage}
        className="absolute bottom-2 right-6 z-0 hidden w-[150px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          dark
          className="mb-8"
          underlineClassName="w-[60px]"
        />

        <HorizontalCarousel
          ariaLabel="Latest Updates"
          itemCount={latestUpdatesData.length}
          arrowVariant="pink"
          arrowTopClass="top-[45%] -translate-y-1/2"
          prevLabel="Previous update"
          nextLabel="Next update"
          trackClassName="flex items-start"
        >
          {latestUpdatesData.map((update, index) => (
            <div
              key={update.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${latestUpdatesData.length}`}
              className="carousel-slide w-[85%] shrink-0 sm:w-1/2 lg:w-1/4"
            >
              <UpdateCard update={update} />
            </div>
          ))}
        </HorizontalCarousel>

        <div className="mt-7">
          <ViewMoreLink href={sectionConfig.viewMoreUrl} dark />
        </div>
      </div>
    </section>
  )
}

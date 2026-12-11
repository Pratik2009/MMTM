'use client'

import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import { CURRENT_AMBASSADORS } from '@/data/ambassadorsData'

// ==========================================
// AMBASSADORS DATA
// ==========================================

const COLOR_MAP = {
  blue: '#0072BC',
  yellow: '#FFC400',
  pink: '#F72585',
  green: '#8BC53F',
}

const sectionConfig = {
  heading: 'The Ambassadors of Merck Foundation "More Than a Mother" are:',
  decorationImage:
    'https://merckmorethanamother.com/public/assets/images/ambassador-flower.png',
  viewMoreUrl: '/Merck-Foundation-More-Than-A-Mother-Ambassadors/Home',
}

const ambassadorsData = CURRENT_AMBASSADORS.slice(0, 19)

// ==========================================
// AMBASSADOR CARD
// ==========================================

function AmbassadorCard({ ambassador }) {
  const accentColor = COLOR_MAP[ambassador.variant] || COLOR_MAP.blue

  return (
    <article className="w-full shrink-0 px-[15px]">
      <div className={ambassador.lowered ? 'md:mt-[20px]' : ''}>
        {/* Image with Colored Box-Shadow Frame */}
        <div
          className="relative bg-white"
          style={{
            boxShadow: ambassador.lowered
              ? `-6px -6px 0 0 ${accentColor}`
              : `6px -6px 0 0 ${accentColor}`,
          }}
        >
          <ImageSlot
            src={ambassador.image}
            alt={`${ambassador.name}, ${ambassador.designation}`}
            className="aspect-[4/3] w-full"
            imgClassName="h-full w-full object-cover object-top"
            placeholderClassName="bg-[#eeeeee] border border-dashed border-gray-300"
          />
        </div>

        {/* Name & Designation with Left Vertical Colored Line */}
        <div className="relative mt-4 min-h-[84px] pl-3">
          <span
            aria-hidden="true"
            className="absolute left-0 top-1 h-[42px] w-[3px] rounded-full"
            style={{ backgroundColor: accentColor }}
          />

          <h5 className="text-[13px] font-semibold leading-[18px] text-[#0066B3]">
            {ambassador.name}
          </h5>
          <h6 className="mt-1 text-[12px] font-normal leading-[17px] text-[#F72585]">
            {ambassador.designation}
          </h6>
        </div>
      </div>
    </article>
  )
}

// ==========================================
// MAIN AMBASSADORS COMPONENT
// ==========================================

export default function Ambassadors() {
  return (
    <section className="relative overflow-hidden bg-white py-[45px]">
      <DecorativeFlower
        src={sectionConfig.decorationImage}
        className="absolute right-0 -top-[10px] z-0 hidden w-[190px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          className="mb-[36px]"
          underlineClassName="w-[60px]"
        />

        <HorizontalCarousel
          ariaLabel="Ambassadors of Merck Foundation More Than a Mother"
          itemCount={ambassadorsData.length}
          arrowVariant="yellow"
          arrowTopClass="top-[110px]"
          prevLabel="Previous ambassadors"
          nextLabel="Next ambassadors"
          trackClassName="flex items-start pt-2"
        >
          {ambassadorsData.map((ambassador, index) => (
            <div
              key={ambassador.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${ambassadorsData.length}`}
              className="carousel-slide w-[85%] shrink-0 sm:w-1/2 lg:w-1/4"
            >
              <AmbassadorCard ambassador={ambassador} />
            </div>
          ))}
        </HorizontalCarousel>

        <div className="mt-5">
          <ViewMoreLink href={sectionConfig.viewMoreUrl} label="View more" />
        </div>
      </div>
    </section>
  )
}

'use client'

import React from 'react'
import Link from 'next/link'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import {
  ALUMNI_PAGE_CONFIG,
  ALUMNI_TESTIMONIALS_LIST,
} from '@/data/alumniPageData'

// ==========================================
// ALUMNI TESTIMONIALS DATA
// ==========================================

const sectionConfig = {
  heading: ALUMNI_PAGE_CONFIG.carouselHeading,
  viewMoreUrl: '/Merck-Foundation-Alumni',
  quoteIcon: ALUMNI_PAGE_CONFIG.quoteIcon,
  topFlowerImage: ALUMNI_PAGE_CONFIG.flowerImage,
  bottomFlowerImage: ALUMNI_PAGE_CONFIG.flowerImage,
}

const alumniData = ALUMNI_TESTIMONIALS_LIST

// ==========================================
// STATIONARY PINK PILLS BACKDROP (DOES NOT SCROLL)
// ==========================================

function PinkPillBackdrop({ variant = 'full' }) {
  const pillClass =
    variant === 'bottom-cup'
      ? 'mt-auto h-[62%] w-full rounded-t-[18px] rounded-b-[56px] bg-[#f667a6]'
      : 'h-full w-full rounded-[56px] bg-[#f667a6]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 grid grid-cols-1 gap-4 px-1 sm:grid-cols-2 lg:grid-cols-3"
    >
      <div className="flex h-full">
        <div className={pillClass} />
      </div>
      <div className="hidden h-full sm:flex">
        <div className={pillClass} />
      </div>
      <div className="hidden h-full lg:flex">
        <div className={pillClass} />
      </div>
    </div>
  )
}

// ==========================================
// ALUMNI TESTIMONIAL CARD (SCROLLS OVER PINK PILLS)
// ==========================================

function AlumniTestimonialCard({ item }) {
  return (
    <article className="px-4 pb-8 pt-3">
      <div className="flex h-full flex-col bg-white p-3.5 shadow-md">
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden"
        >
          <ImageSlot
            src={item.image}
            alt={item.name}
            className="aspect-[16/10] w-full"
            imgClassName="h-full w-full object-cover object-top"
            placeholderClassName="bg-[#f4f1fa] border border-dashed border-[#f667a6]/60"
          />
        </a>

        <h6 className="mt-3 text-[14px] font-semibold leading-[19px] text-[#0066B3]">
          {item.name}
        </h6>

        <div className="mt-1 space-y-0.5 text-[12px] font-bold leading-[17px] text-[#ff0099]">
          {item.programs.map((programLine) => (
            <p key={programLine}>{programLine}</p>
          ))}
        </div>

        <p className="mt-2.5 text-[12px] leading-[18px] text-[#333333]">
          {sectionConfig.quoteIcon && (
            <img
              src={sectionConfig.quoteIcon}
              alt=""
              aria-hidden="true"
              className="mr-1.5 inline-block h-[14px] w-auto align-text-top"
            />
          )}
          {item.quote}{' '}
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0072BC] no-underline hover:underline"
          >
            Read more
          </a>
        </p>
      </div>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AlumniTestimonials({
  heading = sectionConfig.heading,
  pinkHeading = false,
  backdropVariant = 'full',
  bottomButton = null,
}) {
  return (
    <section
      className={`relative overflow-hidden bg-white pb-10 md:pb-14 ${
        backdropVariant === 'bottom-cup' ? 'pt-20 md:pt-24' : 'pt-10 md:pt-14'
      }`}
    >
      <DecorativeFlower
        src={sectionConfig.topFlowerImage}
        className="absolute left-1/2 top-2 z-0 hidden w-[160px] -translate-x-1/2 md:block"
      />
      <DecorativeFlower
        src={sectionConfig.bottomFlowerImage}
        className="absolute bottom-0 right-6 z-0 hidden w-[140px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        {pinkHeading ? (
          <div className="mb-8">
            <h2 className="text-[20px] font-semibold text-[#e61e78] md:text-[22px]">
              {heading}
            </h2>
            <div className="mt-2 h-[4px] w-[60px] bg-[#FFC400]" />
          </div>
        ) : (
          <SectionHeading
            title={heading}
            className="mb-8"
            underlineClassName="w-[60px]"
          />
        )}

        <HorizontalCarousel
          ariaLabel={heading}
          itemCount={alumniData.length}
          arrowVariant="blue"
          arrowTopClass="top-1/2 -translate-y-1/2"
          prevLabel="Previous alumni testimonial"
          nextLabel="Next alumni testimonial"
          trackClassName="flex items-stretch"
          backdrop={<PinkPillBackdrop variant={backdropVariant} />}
        >
          {alumniData.map((item, index) => (
            <div
              key={item.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${alumniData.length}`}
              className="carousel-slide w-full shrink-0 sm:w-1/2 lg:w-1/3"
            >
              <AlumniTestimonialCard item={item} />
            </div>
          ))}
        </HorizontalCarousel>

        {bottomButton ? (
          <div className="mt-10 flex justify-center">
            {bottomButton.href?.startsWith('/') ? (
              <Link
                href={bottomButton.href}
                className="inline-block rounded-[6px] bg-[#ffd400] px-7 py-2.5 text-[13px] font-semibold text-[#35017C] no-underline shadow-md transition hover:bg-[#f2c600]"
              >
                {bottomButton.label}
              </Link>
            ) : (
              <a
                href={bottomButton.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[6px] bg-[#ffd400] px-7 py-2.5 text-[13px] font-semibold text-[#35017C] no-underline shadow-md transition hover:bg-[#f2c600]"
              >
                {bottomButton.label}
              </a>
            )}
          </div>
        ) : (
          <div className="mt-7">
            <ViewMoreLink href={sectionConfig.viewMoreUrl} />
          </div>
        )}
      </div>
    </section>
  )
}

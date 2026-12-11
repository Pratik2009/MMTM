'use client'

import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// UPCOMING PROGRAMS DATA
// ==========================================

const sectionConfig = {
  heading: 'Upcoming Programs & Call for Applications',
  viewMoreUrl: '/Upcoming-Programs-and-Call-for-Applications',
  topFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/ceo-flower.png',
  bottomFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
  cornerFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
}

const upcomingProgramsData = [
  {
    id: 1,
    title: 'Call for Application - Online Scholarships',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889632_2e0aa3a9e5f0e998337d.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889613_d8ed07591bdeba59a5ee.pdf',
    deadlineLabel: 'Submission Deadline',
    deadlineDate: '15 December 2026',
  },
  {
    id: 2,
    title: 'Call for Application - Online Scholarships',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889632_2e0aa3a9e5f0e998337d.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889613_d8ed07591bdeba59a5ee.pdf',
    deadlineLabel: 'Submission Deadline',
    deadlineDate: '15 December 2026',
  },
  {
    id: 3,
    title: 'Call for Application - Online Scholarships',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889632_2e0aa3a9e5f0e998337d.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889613_d8ed07591bdeba59a5ee.pdf',
    deadlineLabel: 'Submission Deadline',
    deadlineDate: '15 December 2026',
  },
  {
    id: 4,
    title: 'Call for Application - Online Scholarships',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889632_2e0aa3a9e5f0e998337d.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/news_and_applications/1782889613_d8ed07591bdeba59a5ee.pdf',
    deadlineLabel: 'Submission Deadline',
    deadlineDate: '15 December 2026',
  },
]

// ==========================================
// STATIONARY ORANGE BACKDROP (DOES NOT SCROLL)
// ==========================================

function UpcomingBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center"
    >
      {/* Left Tall Orange Semicircle (flat on right, curved outward on left) */}
      <span className="absolute -left-11 top-[50%] hidden h-[220px] w-[42px] -translate-y-1/2 rounded-l-[120px] bg-[#e85d04] md:block" />

      {/* Two Stationary Thick Vertical Orange Pillars Between the 3 Columns */}
      <div className="hidden h-full w-full lg:grid lg:grid-cols-3">
        <div className="relative flex items-center justify-end">
          <span className="h-[48%] w-[26px] translate-x-1/2 bg-[#e85d04]" />
        </div>
        <div className="relative flex items-center justify-end">
          <span className="h-[48%] w-[26px] translate-x-1/2 bg-[#e85d04]" />
        </div>
        <div />
      </div>

      {/* Right Tall Orange Semicircle (flat on left, curved outward on right) */}
      <span className="absolute -right-11 top-[50%] hidden h-[220px] w-[42px] -translate-y-1/2 rounded-r-[120px] bg-[#e85d04] md:block" />
    </div>
  )
}

// ==========================================
// PROGRAM POSTER CARD (SCROLLS OVER BACKDROP)
// ==========================================

function ProgramPosterCard({ program }) {
  return (
    <article className="flex h-full flex-col px-7 lg:px-8">
      {/* Top Divider & Label */}
      <div className="border-t-2 border-[#35017C] pt-2.5">
        <p className="text-[13px] font-semibold leading-[18px] text-[#35017C]">
          {program.title}
        </p>
      </div>

      {/* Poster Image Slot */}
      <a
        href={program.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 block overflow-hidden bg-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
      >
        <ImageSlot
          src={program.image}
          alt={program.title}
          className="aspect-[3/4.2] w-full bg-white"
          imgClassName="h-full w-full object-contain"
          placeholderClassName="bg-white border border-dashed border-[#e85d04]/45"
        />
      </a>

      {/* Deadline */}
      <div className="mt-3">
        <h6 className="text-[13px] font-semibold leading-[18px] text-[#35017C]">
          {program.deadlineLabel}
        </h6>
        <p className="mt-0.5 text-[12px] font-medium text-[#e85d04]">
          {program.deadlineDate}
        </p>
      </div>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UpcomingPrograms() {
  return (
    <section className="relative overflow-hidden bg-[#f1fee0] py-10 md:py-14">
      <DecorativeFlower
        src={sectionConfig.topFlowerImage}
        className="absolute right-4 top-2 z-0 hidden w-[150px] md:block"
      />
      <DecorativeFlower
        src={sectionConfig.bottomFlowerImage}
        className="absolute left-0 top-[22%] z-0 hidden w-[110px] md:block"
      />
      <DecorativeFlower
        src={sectionConfig.cornerFlowerImage}
        className="absolute bottom-2 right-2 z-0 hidden w-[140px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          className="mb-8"
          underlineClassName="w-[60px]"
        />

        <div className="px-4 md:px-12">
          <HorizontalCarousel
            ariaLabel="Upcoming Programs and Call for Applications"
            itemCount={upcomingProgramsData.length}
            arrowVariant="yellow"
            arrowTopClass="top-[50%] -translate-y-1/2"
            prevLabel="Previous upcoming program"
            nextLabel="Next upcoming program"
            trackClassName="flex"
            backdrop={<UpcomingBackdrop />}
          >
            {upcomingProgramsData.map((program, index) => (
              <div
                key={program.id}
                data-carousel-slide="true"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${upcomingProgramsData.length}`}
                className="carousel-slide w-full shrink-0 sm:w-1/2 lg:w-1/3"
              >
                <ProgramPosterCard program={program} />
              </div>
            ))}
          </HorizontalCarousel>
        </div>

        <div className="relative mt-7 flex items-center justify-between">
          <ViewMoreLink href={sectionConfig.viewMoreUrl} label="View more" />
          <DecorativeFlower
            src={sectionConfig.bottomFlowerImage}
            className="hidden w-[110px] md:block"
          />
        </div>
      </div>
    </section>
  )
}

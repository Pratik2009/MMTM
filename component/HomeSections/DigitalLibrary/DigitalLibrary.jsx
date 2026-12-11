'use client'

import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import HorizontalCarousel from '@/component/common/HorizontalCarousel'
import ImageSlot from '@/component/common/ImageSlot'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// DIGITAL LIBRARY DATA
// ==========================================

const sectionConfig = {
  heading: 'Digital Library',
  viewMoreUrl: '/Digital-Library',
  topFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
  rightFlowerImage:
    'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
}

const booksData = [
  {
    id: 1,
    title:
      'Merck Foundation More Than a Father Infertility Awareness Leaflet | English',
    image:
      'https://merck-foundation.s3.ap-south-1.amazonaws.com/media/digital_library/WhatsApp+Imagdsd.jpeg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1628069631_fb269739d3714af83f28.pdf',
  },
  {
    id: 2,
    title:
      'Merck Foundation More Than a Mother Infertility Awareness Leaflet | English',
    image:
      'https://merck-foundation.s3.ap-south-1.amazonaws.com/media/digital_library/WhatsApp+ImagaM.jpeg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1628069665_16ff82c7de21c1cf25f4.pdf',
  },
  {
    id: 3,
    title: 'More Than A Mother Storybook - General English',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/digital_library/1724756581_ea02b532807ea873860f.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1623068222_8c2d31133aeda35530d4.pdf',
  },
  {
    id: 4,
    title: 'Not Who You Are! Storybook - General English',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/digital_library/1724756669_bc7eb1f7b82a1a8a7650.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1639992445_87746fd4b1fd877162a7.pdf',
  },
]

// ==========================================
// STATIONARY OPEN-BOOK FRAME (DOES NOT SCROLL)
// ==========================================

function BookStageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-14 -bottom-10 -top-6 z-0 hidden lg:block"
    >
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {/* Left Back Outlined Page (slants down toward center) */}
        <polygon
          points="12,62 340,104 340,486 12,442"
          fill="#ffffff"
          stroke="#8dc63f"
          strokeWidth="4"
        />
        {/* Left Solid Green Tapered Wing */}
        <polygon points="56,16 408,66 408,492 56,438" fill="#8dc63f" />

        {/* Right Back Outlined Page (exact horizontal mirror) */}
        <polygon
          points="1188,62 860,104 860,486 1188,442"
          fill="#ffffff"
          stroke="#8dc63f"
          strokeWidth="4"
        />
        {/* Right Solid Green Tapered Wing */}
        <polygon points="1144,16 792,66 792,492 1144,438" fill="#8dc63f" />
      </svg>
    </div>
  )
}

// ==========================================
// BOOK ITEM CARD (SCROLLS INSIDE BOOK FRAME)
// ==========================================

function BookItemCard({ book }) {
  return (
    <article className="px-3 py-1">
      <a
        href={book.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block bg-[#f1fbe9] p-3.5 shadow-sm no-underline transition-transform duration-300 hover:-translate-y-1"
      >
        <h6 className="mb-3 line-clamp-3 min-h-[54px] text-[13px] font-medium leading-[18px] text-[#d93b5c]">
          {book.title}
        </h6>

        <ImageSlot
          src={book.image}
          alt={book.title}
          className="aspect-[3/4] w-full bg-white"
          imgClassName="h-full w-full object-cover"
          placeholderClassName="bg-white border border-dashed border-[#8dc63f]"
        />
      </a>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function DigitalLibrary() {
  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-16">
      <DecorativeFlower
        src={sectionConfig.topFlowerImage}
        className="absolute left-1/2 top-2 z-0 hidden w-[130px] -translate-x-1/2 md:block"
      />
      <DecorativeFlower
        src={sectionConfig.rightFlowerImage}
        className="absolute -right-4 top-6 z-0 hidden w-[160px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={sectionConfig.heading}
          className="mb-12"
          underlineClassName="w-[60px]"
        />

        <div className="px-4 lg:px-14">
          <HorizontalCarousel
            ariaLabel="Digital Library"
            itemCount={booksData.length}
            arrowVariant="pink"
            arrowTopClass="top-1/2 -translate-y-1/2"
            prevLabel="Previous book"
            nextLabel="Next book"
            trackClassName="flex"
            backdrop={<BookStageBackdrop />}
          >
            {booksData.map((book, index) => (
              <div
                key={book.id}
                data-carousel-slide="true"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${booksData.length}`}
                className="carousel-slide w-full shrink-0 sm:w-1/2 lg:w-1/3"
              >
                <BookItemCard book={book} />
              </div>
            ))}
          </HorizontalCarousel>
        </div>

        <div className="mt-14">
          <ViewMoreLink href={sectionConfig.viewMoreUrl} label="View more" />
        </div>
      </div>
    </section>
  )
}

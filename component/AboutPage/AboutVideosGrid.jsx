'use client'

import React from 'react'
import Link from 'next/link'
import ProgramVideoGridSection from '@/component/Programs/ProgramVideoGridSection'

// ==========================================
// VIDEOS GRID DATA
// ==========================================

const sectionConfig = {
  heading: 'Watch Videos of Merck Foundation Programs in African Countries :',
  flowerImage:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
  watchMoreUrl: '/Programs/about-merck-foundation-more-than-a-mother/Videos',
}

const videosGridData = [
  {
    id: 1,
    title:
      'Dr. Rasha Kelej speech during Merck Foundation More Than a Mother Health Media Training in Malawi 2019',
    videoId: '8nZbqdIfoa0',
  },
  {
    id: 2,
    title: 'Merck Foundation Burundi Annual Summit 2021',
    videoId: 'R7vjP9shFIc',
  },
  {
    id: 3,
    title:
      'Zimbabwe First Lady, H.E. AUXILLIA MNANGAGWA speech at Merck Foundation Zimbabwe Annual Summit 2021',
    videoId: 'ggXeediL85E',
  },
  {
    id: 4,
    title:
      'Senator Dr. Rasha Kelej, Merck Foundation CEO at Merck Foundation Zimbabwe Annual Summit 2021',
    videoId: 'SzTtCYnYVBU',
  },
  {
    id: 5,
    title:
      'Senator Dr. Rasha Kelej, Merck Foundation CEO at Merck Foundation & The Gambia Annual Summit 2021',
    videoId: 'Vb1Z4Gn4Zpc',
  },
  {
    id: 6,
    title: 'Ghana Health Media Training Message from Dr. Rasha Kelej',
    videoId: '8nZbqdIfoa0',
  },
]

// ==========================================
// COMPONENT
// ==========================================

export default function AboutVideosGrid() {
  return (
    <div className="bg-white pb-14">
      <ProgramVideoGridSection
        heading={sectionConfig.heading}
        videos={videosGridData}
        accentColor="#8dc63f"
        topFlowerImage={sectionConfig.flowerImage}
      />

      <div className="mx-auto max-w-[1140px] px-[15px]">
        <div className="flex justify-center">
          <Link
            href={sectionConfig.watchMoreUrl}
            className="inline-block rounded-[6px] bg-[#ffd400] px-7 py-2.5 text-[13px] font-semibold text-[#35017C] no-underline shadow-md transition hover:bg-[#f2c600]"
          >
            Watch More
          </Link>
        </div>
      </div>
    </div>
  )
}

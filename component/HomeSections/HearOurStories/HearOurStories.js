'use client'

import React, { useState } from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import ViewMoreLink from '@/component/common/ViewMoreLink'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import VideoPopup from '@/component/VideoPopup/VideoPopup'

// ==========================================
// STORIES DATA
// ==========================================

const storiesData = [
  {
    id: 1,
    title: '“More Than a Mother” - Merck Foundation Animation Film to break Infertility Stigma',
    videoId: '8nZbqdIfoa0',
    featured: true,
  },
  {
    id: 2,
    title: 'Merck Foundation First Ladies Initiative - MFFLI Summit 2025 - Overview',
    videoId: 'R7vjP9shFIc',
  },
  {
    id: 3,
    title: 'Dr. Rasha Kelej Marks the 10th Anniversary of the historic "More Than a Mother"...',
    videoId: 'ggXeediL85E',
  },
  {
    id: 4,
    title: '12th Merck Foundation Africa Asia Luminary 2025',
    videoId: 'SzTtCYnYVBU',
  },
  {
    id: 5,
    title: 'Dr. Louise Kpoto, Merck Foundation Fertility & Embryology Training Alumni,...',
    videoId: 'Vb1Z4Gn4Zpc',
  },
]

// ==========================================
// VIDEO CARD
// ==========================================

export function VideoCard({ video, onPlay, featured = false }) {
  return (
    <article className="w-full">
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play ${video.title}`}
        className="group relative block w-full cursor-pointer overflow-hidden"
      >
        {/* YouTube Thumbnail */}
        <img
          src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
          alt={video.title}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark Overlay + Play Icon */}
        <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-300 group-hover:bg-black/30">
          <img
            src="/img/stories/youtubeplay_button.png"
            alt=""
            className={`h-auto w-[55px] transition-transform duration-300 group-hover:scale-110 ${
              featured ? 'md:w-[50px]' : 'md:w-[40px]'
            }`}
          />
        </span>
      </button>

      {/* Video Title */}
      <p className="pt-2 text-[13px] leading-[20px] text-[#35017C]">
        {video.title}
      </p>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function HearOurStories() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <>
      <section className="relative overflow-hidden bg-[#ddd3ff] py-10 pt-[60px] md:py-14">
        <div className="mx-auto max-w-[1140px] px-[15px]">
          <SectionHeading
            title="Hear Our Stories"
            underlineClassName="w-[60px]"
            className="mb-7 text-left"
          />

          <div className="relative">
            <DecorativeFlower
              src="/img/stories/hos-flower.png"
              className="absolute left-[-20%] top-[-14%] z-[26] hidden w-[25%] md:block"
            />

            <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <VideoCard
                  video={storiesData[0]}
                  featured
                  onPlay={setActiveVideo}
                />
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                {storiesData.slice(1).map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    onPlay={setActiveVideo}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7">
            <ViewMoreLink href="/Videos" />
          </div>
        </div>
      </section>

      <VideoPopup
        isOpen={Boolean(activeVideo)}
        videoId={activeVideo?.videoId}
        title={activeVideo?.title}
        onClose={() => setActiveVideo(null)}
      />
    </>
  )
}

export default HearOurStories

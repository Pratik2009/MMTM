'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import VideoPopup from '@/component/VideoPopup/VideoPopup'

// ==========================================
// REUSABLE 3-COLUMN VIDEO GRID
// ==========================================

export default function ProgramVideoGridSection({
  heading = '',
  videos = [],
  accentColor = '#ffd400',
  topFlowerImage = '',
  leftFlowerImage = '',
  headingClassName = 'text-[#e61e78]',
  watchLabel = 'Watch Video',
  showWatchLink = true,
  ctaButton = null,
}) {
  const [activeVideo, setActiveVideo] = useState(null)

  const handlePlay = (video) => {
    if (video.videoId) {
      setActiveVideo(video)
    } else if (video.href) {
      window.open(video.href, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <>
      <section className="relative overflow-hidden bg-white py-8 pb-12">
        <DecorativeFlower
          src={topFlowerImage}
          className="absolute right-2 top-4 z-0 hidden w-[140px] md:block"
        />
        <DecorativeFlower
          src={leftFlowerImage}
          className="pointer-events-none absolute -left-3 top-[195px] z-20 hidden w-[95px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          {heading && (
            <div className="mb-8">
              <h2
                className={`text-[19px] font-semibold leading-[1.4] md:text-[22px] ${headingClassName}`}
              >
                {heading}
              </h2>
              <div className="mt-2 h-[4px] w-[60px] bg-[#FFC400]" />
            </div>
          )}

          <div className="grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => {
              const thumbSrc =
                video.image ||
                (video.videoId
                  ? `https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`
                  : '')

              const watchContent = (
                <>
                  <span
                    aria-hidden="true"
                    className="flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#0072BC] text-white"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="h-[9px] w-[9px]"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                  {watchLabel}
                </>
              )

              const watchLinkClass =
                'mt-1 inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold text-[#0072BC] no-underline hover:underline'

              return (
                <article key={video.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => handlePlay(video)}
                    aria-label={`Play ${video.title}`}
                    className="group relative block w-full cursor-pointer overflow-visible bg-black text-left"
                    style={{ boxShadow: `6px -6px 0 0 ${accentColor}` }}
                  >
                    <ImageSlot
                      src={thumbSrc}
                      alt={video.title}
                      className="aspect-video w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      placeholderClassName="bg-[#f4f1fa]"
                    >
                      <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/30">
                        <img
                          src="/img/stories/youtubeplay_button.png"
                          alt=""
                          className="h-auto w-[44px] transition-transform duration-300 group-hover:scale-110"
                        />
                      </span>
                    </ImageSlot>
                  </button>

                  <p className="mt-3 text-[12px] font-medium leading-[18px] text-[#0066B3]">
                    {video.title}
                  </p>

                  {showWatchLink &&
                    (video.watchMoreHref ? (
                      video.watchMoreHref.startsWith('/') ? (
                        <Link href={video.watchMoreHref} className={watchLinkClass}>
                          {watchContent}
                        </Link>
                      ) : (
                        <a
                          href={video.watchMoreHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={watchLinkClass}
                        >
                          {watchContent}
                        </a>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlay(video)}
                        className={`${watchLinkClass} cursor-pointer bg-transparent p-0`}
                      >
                        {watchContent}
                      </button>
                    ))}
                </article>
              )
            })}
          </div>

          {ctaButton && (
            <div className="mt-10 flex justify-center">
              {ctaButton.href?.startsWith('/') ? (
                <Link
                  href={ctaButton.href}
                  className="inline-block rounded-[6px] bg-[#ffd400] px-7 py-2.5 text-[13px] font-semibold text-[#35017C] no-underline shadow-md transition hover:bg-[#f2c600]"
                >
                  {ctaButton.label}
                </Link>
              ) : (
                <a
                  href={ctaButton.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-[6px] bg-[#ffd400] px-7 py-2.5 text-[13px] font-semibold text-[#35017C] no-underline shadow-md transition hover:bg-[#f2c600]"
                >
                  {ctaButton.label}
                </a>
              )}
            </div>
          )}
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

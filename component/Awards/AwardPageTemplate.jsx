'use client'

import React, { useState } from 'react'
import Head from 'next/head'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import VideoPopup from '@/component/VideoPopup/VideoPopup'

function VideoTriggerCard({
  video,
  onSelect,
  maxWidthClass = 'max-w-[420px]',
}) {
  if (!video) return null

  const thumbSrc =
    video.image ||
    (video.videoId
      ? `https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`
      : '')

  return (
    <div className="my-6 text-center">
      <div className={`mx-auto ${maxWidthClass}`}>
        <button
          type="button"
          onClick={() => {
            if (video.videoId) onSelect(video)
          }}
          aria-label={`Play ${video.title}`}
          className="group relative block w-full cursor-pointer overflow-hidden border border-gray-200 bg-[#1a1a1a] text-left shadow-sm"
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

        {video.title && (
          <p className="mt-2.5 text-[12px] font-medium leading-[18px] text-[#0072BC]">
            {video.title}
          </p>
        )}
      </div>
    </div>
  )
}

function RichSegments({ segments }) {
  return segments.map((part, idx) => {
    if (part.href) {
      return (
        <a
          key={idx}
          href={part.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            part.className || 'font-semibold text-[#0072BC] hover:underline'
          }
        >
          {part.text}
        </a>
      )
    }

    if (part.className) {
      return (
        <span key={idx} className={part.className}>
          {part.text}
        </span>
      )
    }

    return <React.Fragment key={idx}>{part.text}</React.Fragment>
  })
}

export default function AwardPageTemplate({ awardData }) {
  const [activeVideo, setActiveVideo] = useState(null)

  if (!awardData) return null

  return (
    <>
      <Head>
        <title>{awardData.heading} | Merck Foundation More Than A Mother</title>
        <meta name="description" content={awardData.metaDescription} />
      </Head>

      <section className="relative overflow-hidden bg-white pb-14 pt-8 md:pt-12">
        <DecorativeFlower
          src={awardData.flowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          <SectionHeading
            title={awardData.heading}
            className="mb-8"
            underlineClassName="w-[60px]"
          />

          {/* Top Featured Video */}
          <VideoTriggerCard
            video={awardData.topVideo}
            onSelect={setActiveVideo}
          />

          {/* Intro Subheading & Rich Paragraphs */}
          {awardData.introSubheading && (
            <h2 className="mt-6 text-center text-[15px] font-bold text-[#0072BC] md:text-[16px]">
              {awardData.introSubheading}
            </h2>
          )}

          {awardData.introParagraphs?.length > 0 && (
            <div className="mx-auto mt-5 max-w-[960px] space-y-3.5 text-[13.5px] leading-[1.65] text-[#222222]">
              {awardData.introParagraphs.map((paragraph, index) => (
                <p key={index} className={paragraph.className || ''}>
                  <RichSegments segments={paragraph.segments} />
                </p>
              ))}
            </div>
          )}

          {/* Call For Applications Poster Block */}
          {awardData.callPoster && (
            <div className="my-10 text-center">
              {awardData.callPoster.heading && (
                <h3 className="mb-4 text-[16px] font-bold text-[#e61e78] md:text-[18px]">
                  {awardData.callPoster.heading}
                </h3>
              )}

              <div className="mx-auto max-w-[380px] overflow-hidden border border-gray-200 bg-white shadow-sm">
                <ImageSlot
                  src={awardData.callPoster.image}
                  alt={awardData.callPoster.alt || awardData.heading}
                  className="aspect-[3/4.2] w-full bg-white"
                  imgClassName="h-full w-full object-contain"
                  placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
                />
              </div>

              {awardData.callPoster.caption && (
                <p className="mt-3 text-[12px] font-semibold text-[#333333]">
                  {awardData.callPoster.caption}
                </p>
              )}
            </div>
          )}

          {/* Categories / Key Details Badge Rows */}
          {awardData.categories?.length > 0 && (
            <div className="mx-auto my-8 max-w-[920px] space-y-4">
              {awardData.categoriesHeading && (
                <h3 className="mb-4 text-center text-[14px] font-bold uppercase tracking-wide text-[#35017C]">
                  {awardData.categoriesHeading}
                </h3>
              )}

              {awardData.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="grid grid-cols-1 items-center gap-4 border-b border-gray-100 pb-4 sm:grid-cols-12"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[4px] bg-[#e61e78] text-[12px] font-bold text-white">
                      {cat.badge}
                    </span>
                    <span className="text-[13px] font-bold text-[#35017C]">
                      {cat.title}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-[#333333] sm:col-span-8">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Yearly Winner Editions & Gallery Stack */}
          {awardData.editions?.length > 0 && (
            <div className="mt-10 space-y-12">
              {awardData.editions.map((edition) => (
                <div key={edition.id} className="text-center">
                  {edition.heading && (
                    <h3 className="mb-5 text-[15px] font-bold text-[#0072BC] md:text-[16px]">
                      {edition.heading}
                    </h3>
                  )}

                  {edition.video && (
                    <VideoTriggerCard
                      video={edition.video}
                      onSelect={setActiveVideo}
                    />
                  )}

                  {edition.highlightImage && (
                    <div className="mx-auto my-6 max-w-[420px] overflow-hidden border border-gray-200 bg-white shadow-sm">
                      <ImageSlot
                        src={edition.highlightImage}
                        alt={edition.heading || awardData.heading}
                        className="aspect-[4/3.6] w-full bg-white"
                        imgClassName="h-full w-full object-contain"
                        placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
                      />
                    </div>
                  )}

                  {edition.posters?.length > 0 && (
                    <div className="mx-auto mt-6 max-w-[420px] space-y-6">
                      {edition.posters.map((poster) => (
                        <div
                          key={poster.id}
                          className="overflow-hidden border border-gray-200 bg-white shadow-sm"
                        >
                          <ImageSlot
                            src={poster.image}
                            alt={poster.alt || edition.heading || awardData.heading}
                            className="aspect-[4/3.8] w-full bg-white"
                            imgClassName="h-full w-full object-contain"
                            placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Bottom Featured Video */}
          {awardData.bottomVideo && (
            <div className="mt-12">
              <VideoTriggerCard
                video={awardData.bottomVideo}
                onSelect={setActiveVideo}
                maxWidthClass="max-w-[460px]"
              />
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

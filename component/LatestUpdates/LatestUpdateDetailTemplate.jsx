'use client'

import React, { useState } from 'react'
import Head from 'next/head'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import ShareThisStory from '@/component/common/ShareThisStory'
import VideoPopup from '@/component/VideoPopup/VideoPopup'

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

export default function LatestUpdateDetailTemplate({ articleData }) {
  const [activeVideo, setActiveVideo] = useState(null)

  if (!articleData) return null

  return (
    <>
      <Head>
        <title>{articleData.heading} | Merck Foundation More Than A Mother</title>
        <meta name="description" content={articleData.metaDescription} />
      </Head>

      <section className="relative overflow-hidden bg-white pb-14 pt-8 md:pt-12">
        <DecorativeFlower
          src={articleData.flowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          <SectionHeading
            title={articleData.heading}
            className="mb-4 max-w-[920px]"
            underlineClassName="w-[60px]"
          />

          {/* Static Reusable Share Component */}
          <ShareThisStory
            title={articleData.heading}
            className="mb-6 flex flex-wrap items-center gap-2.5"
          />

          {/* Opening Hero Image */}
          {articleData.heroImage !== undefined && (
            <div className="mx-auto my-6 max-w-[540px] overflow-hidden border border-gray-200 bg-white shadow-sm">
              <ImageSlot
                src={articleData.heroImage}
                alt={articleData.heading}
                className="aspect-[16/11] w-full bg-white"
                imgClassName="h-full w-full object-cover"
                placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
              />
            </div>
          )}

          {/* Intro Subheading */}
          {articleData.subheading && (
            <h2 className="mt-5 text-[15px] font-bold leading-[1.45] text-[#0072BC]">
              {articleData.subheading}
            </h2>
          )}

          {/* Article Blocks */}
          <div className="mt-4 space-y-5 text-[13.5px] leading-[1.65] text-[#222222]">
            {articleData.blocks?.map((block, index) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={index} className={block.className || ''}>
                    <RichSegments segments={block.segments} />
                  </p>
                )
              }

              if (block.type === 'bullets') {
                return (
                  <ul
                    key={index}
                    className="my-4 list-disc space-y-1.5 pl-6 text-[13.5px] leading-[1.6] text-[#222222]"
                  >
                    {block.items.map((item, idx) => (
                      <li key={idx}>
                        <RichSegments segments={item.segments} />
                      </li>
                    ))}
                  </ul>
                )
              }

              if (block.type === 'video') {
                const thumbSrc =
                  block.image ||
                  (block.videoId
                    ? `https://img.youtube.com/vi/${block.videoId}/mqdefault.jpg`
                    : '')

                return (
                  <div key={index} className="py-3 text-center">
                    {block.title && (
                      <p className="mb-3 text-[13px] font-semibold text-[#0072BC]">
                        {block.title}
                      </p>
                    )}

                    <div className="mx-auto max-w-[460px]">
                      <button
                        type="button"
                        onClick={() => {
                          if (block.videoId) setActiveVideo(block)
                        }}
                        aria-label={`Play ${block.title || articleData.heading}`}
                        className="group relative block w-full cursor-pointer overflow-hidden border border-gray-200 bg-[#1a1a1a] text-left shadow-sm"
                      >
                        <ImageSlot
                          src={thumbSrc}
                          alt={block.title || articleData.heading}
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
                    </div>
                  </div>
                )
              }

              if (block.type === 'image') {
                return (
                  <div key={index} className="my-6 text-center">
                    <div className="mx-auto max-w-[540px] overflow-hidden border border-gray-200 bg-white shadow-sm">
                      <ImageSlot
                        src={block.image}
                        alt={block.alt || articleData.heading}
                        className="aspect-[16/11] w-full bg-white"
                        imgClassName="h-full w-full object-cover"
                        placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
                      />
                    </div>
                  </div>
                )
              }

              return null
            })}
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

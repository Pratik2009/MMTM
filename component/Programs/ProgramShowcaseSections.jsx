'use client'

import React, { useState } from 'react'
import ImageSlot from '@/component/common/ImageSlot'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import VideoPopup from '@/component/VideoPopup/VideoPopup'
import { SocialIconRow, SOCIAL_GROUPS } from '@/component/common/SocialLinks'

// ==========================================
// 1. CENTERED STACKED VIDEOS BLOCK
// ==========================================

export function CenteredVideosSection({ videos = [] }) {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <>
      <section className="bg-white py-6">
        <div className="mx-auto max-w-[1140px] space-y-8 px-[15px]">
          {videos.map((video) => (
            <div key={video.id} className="mx-auto max-w-[460px] text-center">
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`Play ${video.title}`}
                className="group relative block w-full cursor-pointer overflow-hidden bg-black shadow-md"
              >
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                  alt={video.title}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/30">
                  <img
                    src="/img/stories/youtubeplay_button.png"
                    alt=""
                    className="h-auto w-[48px] transition-transform duration-300 group-hover:scale-110"
                  />
                </span>
              </button>
              {video.title && (
                <p className="mt-2.5 text-[12px] font-medium leading-[18px] text-[#0066B3]">
                  {video.title}
                </p>
              )}
            </div>
          ))}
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

// ==========================================
// 2. SPOTLIGHT SECTION (Heading + Copy + Centered Poster/Photo)
// ==========================================

export function ProgramSpotlightSection({
  heading,
  headingColor = 'text-[#e61e78]',
  paragraphs = [],
  image = '',
  imageAlt = '',
  imageCaption = '',
  imageAspectClass = 'aspect-[3/3.4]',
  imageMaxWidthClass = 'max-w-[360px]',
  imageHref = '',
  linkLabel = '',
  linkHref = '',
}) {
  return (
    <section className="bg-white py-5">
      <div className="mx-auto max-w-[1140px] px-[15px]">
        {heading && (
          <h3 className={`mb-2.5 text-[15px] font-bold ${headingColor}`}>
            {heading}
          </h3>
        )}

        {paragraphs.length > 0 && (
          <div className="space-y-3 text-justify text-[14px] leading-[23px] text-[#171717]">
            {paragraphs.map((p, idx) =>
              typeof p === 'string' ? (
                <p key={idx}>{p}</p>
              ) : (
                <p key={idx} className={p.className || ''}>
                  {p.segments?.map((seg, sIdx) =>
                    seg.href ? (
                      <a
                        key={sIdx}
                        href={seg.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          seg.className ||
                          'font-semibold text-[#0072BC] no-underline hover:underline'
                        }
                      >
                        {seg.text}
                      </a>
                    ) : (
                      <span key={sIdx} className={seg.className || ''}>
                        {seg.text}
                      </span>
                    )
                  )}
                </p>
              )
            )}
          </div>
        )}

        {(image !== undefined || imageAspectClass) && (
          <div className={`mx-auto mt-6 ${imageMaxWidthClass} text-center`}>
            {imageHref ? (
              <a
                href={imageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <ImageSlot
                  src={image}
                  alt={imageAlt || heading}
                  className={
                    image ? 'w-full' : `${imageAspectClass} w-full rounded-[6px]`
                  }
                  imgClassName="h-auto w-full object-contain"
                  placeholderClassName="bg-[#f7f4fb] border border-dashed border-[#d6c2ea]"
                />
              </a>
            ) : (
              <ImageSlot
                src={image}
                alt={imageAlt || heading}
                className={
                  image ? 'w-full' : `${imageAspectClass} w-full rounded-[6px]`
                }
                imgClassName="h-auto w-full object-contain"
                placeholderClassName="bg-[#f7f4fb] border border-dashed border-[#d6c2ea]"
              />
            )}

            {imageCaption && (
              <p className="mt-2.5 text-[12px] font-medium leading-[18px] text-[#0066B3]">
                {imageCaption}
              </p>
            )}

            {linkLabel && linkHref && (
              <a
                href={linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-[12px] font-semibold text-[#0072BC] no-underline hover:underline"
              >
                {linkLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

// ==========================================
// 3. TEXT BLOCKS STACK
// ==========================================

export function ProgramTextBlocksSection({ blocks = [] }) {
  return (
    <section className="bg-white py-4">
      <div className="mx-auto max-w-[1140px] space-y-6 px-[15px]">
        {blocks.map((block, idx) => (
          <div key={idx}>
            {block.heading && (
              <h3
                className={`mb-2 text-[15px] font-bold ${
                  block.headingColor || 'text-[#e61e78]'
                }`}
              >
                {block.heading}
              </h3>
            )}

            <div className="space-y-3 text-justify text-[14px] leading-[23px] text-[#171717]">
              {block.paragraphs?.map((p, pIdx) =>
                typeof p === 'string' ? (
                  <p key={pIdx}>{p}</p>
                ) : (
                  <p key={pIdx} className={p.className || ''}>
                    {p.segments?.map((seg, sIdx) =>
                      seg.href ? (
                        <a
                          key={sIdx}
                          href={seg.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            seg.className ||
                            'font-semibold text-[#0072BC] no-underline hover:underline'
                          }
                        >
                          {seg.text}
                        </a>
                      ) : (
                        <span key={sIdx} className={seg.className || ''}>
                          {seg.text}
                        </span>
                      )
                    )}
                  </p>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ==========================================
// 4. CENTERED STACKED LEAFLETS + BOTTOM SOCIAL BLOCK
// ==========================================

export function CenteredLeafletsSection({
  leaflets = [],
  socialBlock = null,
}) {
  return (
    <section className="bg-white py-6 pb-12">
      <div className="mx-auto max-w-[1140px] px-[15px]">
        <div className="space-y-10">
          {leaflets.map((leaflet) => (
            <div key={leaflet.id} className="mx-auto max-w-[340px] text-center">
              <h4 className="text-[13px] font-medium leading-[19px] text-[#35017C]">
                {leaflet.title}
              </h4>

              <div className="mt-3 overflow-hidden shadow-sm">
                <ImageSlot
                  src={leaflet.image}
                  alt={leaflet.title}
                  className={
                    leaflet.image
                      ? 'w-full'
                      : 'aspect-[3/4.2] w-full rounded-[4px]'
                  }
                  imgClassName="h-auto w-full object-contain"
                  placeholderClassName={
                    leaflet.placeholderClassName ||
                    'bg-[#edf8d8] border border-dashed border-[#8dc63f]'
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {socialBlock && (
          <div className="mt-12 border-t border-gray-100 pt-6">
            <h3 className="mb-2 text-[14px] font-bold text-[#0066B3]">
              {socialBlock.heading}
            </h3>
            <div className="space-y-2 text-[13px] leading-[21px] text-[#171717]">
              {socialBlock.paragraphs?.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            <div className="mt-3">
              <SocialIconRow
                links={SOCIAL_GROUPS[0].links}
                sizeClass="h-[26px] w-[26px]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

// ==========================================
// 5. CHILDREN STORIES / 4-COL BOOK GRID SECTION
// ==========================================

export function BookGridSection({
  heading,
  headingColor = 'text-[#e61e78]',
  topFlowerImage = '',
  introParagraph = null,
  bullets = [],
  books = [],
  accentColor = '#7c1b9a',
}) {
  return (
    <section className="relative overflow-hidden bg-white py-8 pb-14">
      <DecorativeFlower
        src={topFlowerImage}
        className="absolute right-0 top-4 z-0 hidden w-[150px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        {heading && (
          <div className="mb-6">
            <h2
              className={`text-[19px] font-semibold leading-[1.4] md:text-[22px] ${headingColor}`}
            >
              {heading}
            </h2>
            <div className="mt-2 h-[4px] w-[60px] bg-[#FFC400]" />
          </div>
        )}

        {introParagraph && (
          <p className="mb-4 text-justify text-[14px] leading-[23px] text-[#171717]">
            {typeof introParagraph === 'string'
              ? introParagraph
              : introParagraph.segments?.map((seg, idx) => (
                  <span key={idx} className={seg.className || ''}>
                    {seg.text}
                  </span>
                ))}
          </p>
        )}

        {bullets.length > 0 && (
          <ul className="m-0 mb-8 list-disc space-y-2 pl-6 text-[13px] leading-[21px] text-[#171717]">
            {bullets.map((bullet, idx) => (
              <li key={idx}>
                {bullet.highlight && (
                  <strong className="font-bold text-[#e61e78]">
                    {bullet.highlight}{' '}
                  </strong>
                )}
                <span>{bullet.text}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
            <article key={book.id} className="flex flex-col items-center">
              <div
                className="w-full bg-white"
                style={{ boxShadow: `-6px -6px 0 0 ${accentColor}` }}
              >
                {book.href ? (
                  <a
                    href={book.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden"
                  >
                    <ImageSlot
                      src={book.image}
                      alt={book.title}
                      className="aspect-[3/4] w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      placeholderClassName="bg-[#f7f2fb] border border-dashed border-[#c7a8e0]"
                    />
                  </a>
                ) : (
                  <ImageSlot
                    src={book.image}
                    alt={book.title}
                    className="aspect-[3/4] w-full"
                    imgClassName="h-full w-full object-cover"
                    placeholderClassName="bg-[#f7f2fb] border border-dashed border-[#c7a8e0]"
                  />
                )}
              </div>

              <p className="mt-3 text-center text-[12px] font-medium leading-[17px] text-[#0066B3]">
                {book.title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 6. IMAGE HIGHLIGHT GRID (Heading + Normal Image Card + Caption)
// ==========================================

export function ImageHighlightGridSection({
  heading = '',
  headingColor = 'text-[#e61e78]',
  items = [],
  accentColor = '#8dc63f',
}) {
  return (
    <section className="bg-white pb-14 pt-6">
      <div className="mx-auto max-w-[1140px] px-[15px]">
        {heading && (
          <div className="mb-7">
            <h2
              className={`text-[19px] font-normal leading-[1.4] md:text-[22px] ${headingColor}`}
            >
              {heading}
            </h2>
            <div className="mt-2 h-[4px] w-[55px] bg-[#FFC400]" />
          </div>
        )}

        <div className="grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="flex flex-col">
              <div
                className="overflow-hidden bg-white"
                style={{ boxShadow: `8px -8px 0 0 ${accentColor}` }}
              >
                <ImageSlot
                  src={item.image}
                  alt={item.caption}
                  className="aspect-[4/2.7] w-full"
                  imgClassName="h-full w-full object-cover"
                  placeholderClassName="border border-dashed border-[#8dc63f]/70 bg-[#f4f9ec]"
                />
              </div>

              {item.caption && (
                <p className="mt-3 text-[13px] font-medium leading-[19px] text-[#0066B3]">
                  {item.caption}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

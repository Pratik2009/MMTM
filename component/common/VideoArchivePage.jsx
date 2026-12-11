'use client'

import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import Pagination from '@/component/common/Pagination'
import VideoPopup from '@/component/VideoPopup/VideoPopup'

export default function VideoArchivePage({
  metaTitle,
  metaDescription,
  heading,
  flowerImage,
  filters = [],
  videos = [],
  perPage = 10,
  paginationLabel = 'Videos pagination',
}) {
  const [selectedFilters, setSelectedFilters] = useState({})
  const [currentPage, setCurrentPage] = useState(1)
  const [activeVideo, setActiveVideo] = useState(null)

  const filteredVideos = useMemo(() => {
    return videos.filter((video) =>
      filters.every((filter) => {
        const activeValue = selectedFilters[filter.key]
        return !activeValue || video[filter.key] === activeValue
      })
    )
  }, [videos, filters, selectedFilters])

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / perPage))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedVideos = useMemo(() => {
    const start = (safePage - 1) * perPage
    return filteredVideos.slice(start, start + perPage)
  }, [filteredVideos, safePage, perPage])

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setSelectedFilters({})
    setCurrentPage(1)
  }

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
      </Head>

      <section className="relative overflow-hidden bg-white pb-14 pt-8 md:pt-12">
        <DecorativeFlower
          src={flowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          <SectionHeading
            title={heading}
            className="mb-8"
            underlineClassName="w-[60px]"
          />

          {filters.length > 0 && (
            <div
              className={
                filters.length === 1
                  ? 'mb-10 max-w-[250px]'
                  : 'mb-10 grid max-w-[520px] grid-cols-1 gap-6 sm:grid-cols-2'
              }
            >
              {filters.map((filter) => {
                const selectId = `video-filter-${filter.key}`
                return (
                  <div key={filter.key}>
                    <label
                      htmlFor={selectId}
                      className={
                        filter.label
                          ? 'mb-2 block text-[13px] font-semibold text-[#35017C]'
                          : 'sr-only'
                      }
                    >
                      {filter.label || filter.ariaLabel || 'Filter videos'}
                    </label>
                    <select
                      id={selectId}
                      value={selectedFilters[filter.key] || ''}
                      onChange={(e) =>
                        handleFilterChange(filter.key, e.target.value)
                      }
                      className="w-full cursor-pointer rounded-[3px] border border-[#004b8f] bg-[#0058a6] px-3 py-1.5 text-[13px] text-white outline-none focus:ring-2 focus:ring-[#ffd400]"
                    >
                      <option value="">Select</option>
                      {filter.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )
              })}
            </div>
          )}

          {paginatedVideos.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedVideos.map((video) => {
                const thumbSrc =
                  video.image ||
                  (video.videoId
                    ? `https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`
                    : '')

                return (
                  <article key={video.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        if (video.videoId) setActiveVideo(video)
                      }}
                      aria-label={`Play ${video.title}`}
                      className="group relative block w-full cursor-pointer overflow-visible bg-black text-left"
                      style={{ boxShadow: '6px -6px 0 0 #e61e78' }}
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
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="rounded-[8px] border border-dashed border-gray-300 py-12 text-center text-[14px] text-gray-600">
              No videos match the selected filters.{' '}
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-1 cursor-pointer font-semibold text-[#0072BC] underline"
              >
                Reset filters
              </button>
            </div>
          )}

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            ariaLabel={paginationLabel}
          />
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

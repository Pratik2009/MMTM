'use client'

import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'

export default function TestimonialsListPage({
  metaTitle,
  metaDescription,
  heading = 'Testimonials',
  flowerImage,
  items = [],
  filterOptions = [],
  showProgramFilter = false,
  programLinesClassName = 'text-[#e61e78]',
}) {
  const [selectedProgram, setSelectedProgram] = useState('')

  const filteredItems = useMemo(() => {
    if (!showProgramFilter || !selectedProgram) return items
    return items.filter((item) => item.programCategory === selectedProgram)
  }, [items, showProgramFilter, selectedProgram])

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
            className="mb-7"
            underlineClassName="w-[60px]"
          />

          {showProgramFilter && (
            <div className="mb-8 max-w-[270px]">
              <label htmlFor="alumni-program-select" className="sr-only">
                Select Program
              </label>
              <select
                id="alumni-program-select"
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full cursor-pointer rounded-[3px] border border-[#004b8f] bg-[#0058a6] px-3 py-2 text-[13px] text-white shadow-sm outline-none focus:ring-2 focus:ring-[#ffd400]"
              >
                <option value="">Select Program</option>
                {filterOptions.map((program) => (
                  <option key={program} value={program}>
                    {program}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filteredItems.length > 0 ? (
            <div className="space-y-10">
              {filteredItems.map((item) => {
                const bodyParagraphs = item.paragraphs?.length
                  ? item.paragraphs
                  : [item.fullTestimonial || item.quote]

                return (
                  <article
                    key={item.id}
                    className="border-b border-gray-100 pb-8 last:border-b-0"
                  >
                    <div className="max-w-[320px] overflow-hidden border border-gray-200 bg-white">
                      <ImageSlot
                        src={item.image}
                        alt={item.name}
                        className="aspect-[16/10] w-full"
                        imgClassName="h-full w-full object-cover object-top"
                        placeholderClassName="border border-dashed border-[#f667a6]/60 bg-[#f4f1fa]"
                      />
                    </div>

                    {item.name && (
                      <h2 className="mt-3 text-[13.5px] font-medium text-[#e61e78]">
                        {item.name}
                      </h2>
                    )}

                    {item.programs?.length > 0 && (
                      <div
                        className={`mt-1 space-y-0.5 text-[11.5px] font-medium leading-[17px] ${programLinesClassName}`}
                      >
                        {item.programs.map((programLine) => (
                          <p key={programLine}>{programLine}</p>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 space-y-2.5 text-[12.5px] leading-[1.65] text-[#222222]">
                      {bodyParagraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="rounded-[8px] border border-dashed border-gray-300 py-12 text-center text-[14px] text-gray-600">
              No testimonials match the selected program.{' '}
              <button
                type="button"
                onClick={() => setSelectedProgram('')}
                className="ml-1 cursor-pointer font-semibold text-[#0072BC] underline"
              >
                Reset filter
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

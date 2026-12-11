'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import SectionHeading from '@/component/common/SectionHeading'
import ImageSlot from '@/component/common/ImageSlot'
import Pagination from '@/component/common/Pagination'

export function PosterGridCard({
  item,
  shadowColor = '#e61e78',
  captionClassName = 'text-[#444444]',
  imgClassName = 'h-full w-full object-contain',
}) {
  const isInternal = item.href?.startsWith('/')

  const cardInner = (
    <>
      <div
        className="overflow-hidden border border-gray-200 bg-white transition-transform duration-300 group-hover:-translate-y-0.5"
        style={{ boxShadow: `6px -6px 0 0 ${shadowColor}` }}
      >
        <ImageSlot
          src={item.image}
          alt={item.title}
          className="aspect-[3/4.2] w-full bg-white"
          imgClassName={imgClassName}
          placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
        />
      </div>

      <p
        className={`mt-3 text-[12px] font-medium leading-[18px] group-hover:underline ${captionClassName}`}
      >
        {item.title}
      </p>
    </>
  )

  return (
    <article className="flex flex-col">
      {isInternal ? (
        <Link href={item.href} className="group block">
          {cardInner}
        </Link>
      ) : (
        <a
          href={item.href || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          {cardInner}
        </a>
      )}
    </article>
  )
}

export default function PosterArchiveSection({
  heading,
  items = [],
  perPage = 12,
  shadowColor = '#e61e78',
  captionClassName = 'text-[#444444]',
  showPaginationWhenSingle = false,
  className = '',
}) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * perPage
    return items.slice(start, start + perPage)
  }, [items, perPage, safePage])

  return (
    <div className={className}>
      <SectionHeading
        title={heading}
        className="mb-8"
        underlineClassName="w-[60px]"
      />

      <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedItems.map((item) => (
          <PosterGridCard
            key={item.id}
            item={item}
            shadowColor={shadowColor}
            captionClassName={captionClassName}
          />
        ))}
      </div>

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        ariaLabel={`${heading} pagination`}
        showWhenSinglePage={showPaginationWhenSingle}
        className="mt-8 flex flex-wrap items-center justify-end gap-1.5"
      />
    </div>
  )
}

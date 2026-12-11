'use client'

import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import Pagination from '@/component/common/Pagination'

function SmartLink({ href, className, children }) {
  if (href?.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  )
}

export default function EditorialListPage({
  metaTitle,
  metaDescription,
  heading,
  flowerImage,
  items = [],
  perPage = 5,
  paginationLabel = 'Pagination',
  titleClassName = 'text-[#0072BC]',
  alwaysShowReadMore = false,
}) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * perPage
    return items.slice(start, start + perPage)
  }, [items, safePage, perPage])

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
            className="mb-10"
            underlineClassName="w-[60px]"
          />

          <div className="space-y-8">
            {paginatedItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col items-start gap-5 sm:flex-row sm:gap-7"
              >
                <SmartLink
                  href={item.href}
                  className="block w-[160px] shrink-0 overflow-hidden rounded-[8px]"
                >
                  <ImageSlot
                    src={item.image}
                    alt={item.title}
                    className="aspect-[160/148] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    placeholderClassName="border border-dashed border-[#d9cce8] bg-[#f4f1fa]"
                  />
                </SmartLink>

                <div className="flex-1 pt-0.5">
                  <h3
                    className={`text-[14px] font-medium leading-[1.45] ${titleClassName}`}
                  >
                    <SmartLink href={item.href} className="hover:underline">
                      {item.title}
                    </SmartLink>
                  </h3>

                  {item.description ? (
                    <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#333333]">
                      {item.description}{' '}
                      <SmartLink
                        href={item.href}
                        className="text-[#0072BC] hover:underline"
                      >
                        Read More
                      </SmartLink>
                    </p>
                  ) : alwaysShowReadMore ? (
                    <p className="mt-2.5 text-[12.5px] leading-[1.6]">
                      <SmartLink
                        href={item.href}
                        className="text-[#0072BC] hover:underline"
                      >
                        Read More
                      </SmartLink>
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            ariaLabel={paginationLabel}
          />
        </div>
      </section>
    </>
  )
}

import React from 'react'
import EditorialListPage from '@/component/common/EditorialListPage'
import {
  MEDIA_NEWS_PAGE_CONFIG,
  MEDIA_NEWS_LIST,
} from '@/data/mediaNewsPageData'

export default function MediaNewsPage() {
  return (
    <EditorialListPage
      metaTitle="Media And Stories | Merck Foundation More Than A Mother"
      metaDescription="Read leadership insights, media coverage, and stories from Merck Foundation More Than a Mother."
      heading={MEDIA_NEWS_PAGE_CONFIG.heading}
      flowerImage={MEDIA_NEWS_PAGE_CONFIG.flowerImage}
      items={MEDIA_NEWS_LIST}
      perPage={MEDIA_NEWS_PAGE_CONFIG.perPage}
      paginationLabel="Media and Stories pagination"
      titleClassName="text-[#d63384]"
      alwaysShowReadMore
    />
  )
}

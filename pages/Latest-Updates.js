import React from 'react'
import EditorialListPage from '@/component/common/EditorialListPage'
import {
  LATEST_UPDATES_PAGE_CONFIG,
  LATEST_UPDATES_LIST,
} from '@/data/latestUpdatesPageData'

export default function LatestUpdatesPage() {
  return (
    <EditorialListPage
      metaTitle="Latest Updates | Merck Foundation More Than A Mother"
      metaDescription="Read the latest news, summits, scholarships, and partnership updates from Merck Foundation More Than a Mother."
      heading={LATEST_UPDATES_PAGE_CONFIG.heading}
      flowerImage={LATEST_UPDATES_PAGE_CONFIG.flowerImage}
      items={LATEST_UPDATES_LIST}
      perPage={LATEST_UPDATES_PAGE_CONFIG.perPage}
      paginationLabel="Latest Updates pagination"
      titleClassName="text-[#0072BC]"
    />
  )
}

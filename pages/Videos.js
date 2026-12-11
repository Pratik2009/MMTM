import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import {
  VIDEOS_PAGE_CONFIG,
  VIDEO_CATEGORIES,
  VIDEO_COUNTRIES,
  VIDEOS_LIST,
} from '@/data/videosPageData'

export default function VideosPage() {
  return (
    <VideoArchivePage
      metaTitle="Videos | Merck Foundation More Than A Mother"
      metaDescription="Watch videos from Merck Foundation More Than a Mother programs, alumni testimonials, and awareness films."
      heading={VIDEOS_PAGE_CONFIG.heading}
      flowerImage={VIDEOS_PAGE_CONFIG.flowerImage}
      filters={[
        {
          key: 'category',
          label: 'Video Categories:',
          options: VIDEO_CATEGORIES,
        },
        {
          key: 'country',
          label: 'Country:',
          options: VIDEO_COUNTRIES,
        },
      ]}
      videos={VIDEOS_LIST}
      perPage={VIDEOS_PAGE_CONFIG.perPage}
      paginationLabel="Videos pagination"
    />
  )
}

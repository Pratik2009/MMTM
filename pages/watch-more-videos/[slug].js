import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import { WATCH_MORE_VIDEOS_PAGES } from '@/data/watchMoreVideosData'

export async function getStaticPaths() {
  const paths = Object.keys(WATCH_MORE_VIDEOS_PAGES).map((slug) => ({
    params: { slug },
  }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const pageData = WATCH_MORE_VIDEOS_PAGES[params.slug] || null

  if (!pageData) {
    return { notFound: true }
  }

  return {
    props: {
      pageData,
    },
  }
}

export default function WatchMoreVideosPage({ pageData }) {
  return (
    <VideoArchivePage
      metaTitle={`${pageData.heading} | Merck Foundation More Than A Mother`}
      metaDescription={pageData.metaDescription}
      heading={pageData.heading}
      flowerImage={pageData.flowerImage}
      videos={pageData.videos}
      perPage={pageData.perPage}
      paginationLabel={`${pageData.heading} pagination`}
    />
  )
}

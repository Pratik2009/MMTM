import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import {
  ABOUT_PROGRAM_VIDEOS_CONFIG,
  ABOUT_PROGRAM_VIDEOS_LIST,
} from '@/data/aboutProgramVideosData'

export default function AboutProgramVideosPage() {
  return (
    <VideoArchivePage
      metaTitle="Videos | About Merck Foundation More Than A Mother"
      metaDescription="Watch videos of Merck Foundation More Than a Mother programs, health media training, and First Ladies summits in African countries."
      heading={ABOUT_PROGRAM_VIDEOS_CONFIG.heading}
      flowerImage={ABOUT_PROGRAM_VIDEOS_CONFIG.flowerImage}
      videos={ABOUT_PROGRAM_VIDEOS_LIST}
      perPage={ABOUT_PROGRAM_VIDEOS_CONFIG.perPage}
      paginationLabel="About program videos pagination"
    />
  )
}

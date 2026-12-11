import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import {
  ABOUT_PROGRAM_VIDEOS_CONFIG,
  ABOUT_PROGRAM_VIDEOS_LIST,
} from '@/data/aboutProgramVideosData'

export default function EmbryologyFertilityTrainingVideosPage() {
  return (
    <VideoArchivePage
      metaTitle="Videos | Merck Foundation Embryology & Fertility Training Program"
      metaDescription="Watch alumni and training videos of Merck Foundation Fertility & Embryology Training Program."
      heading={ABOUT_PROGRAM_VIDEOS_CONFIG.heading}
      flowerImage={ABOUT_PROGRAM_VIDEOS_CONFIG.flowerImage}
      videos={ABOUT_PROGRAM_VIDEOS_LIST}
      perPage={ABOUT_PROGRAM_VIDEOS_CONFIG.perPage}
      paginationLabel="Embryology & Fertility Training videos pagination"
    />
  )
}

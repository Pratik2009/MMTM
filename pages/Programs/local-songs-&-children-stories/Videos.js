import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import {
  ABOUT_PROGRAM_VIDEOS_CONFIG,
  ABOUT_PROGRAM_VIDEOS_LIST,
} from '@/data/aboutProgramVideosData'

export default function LocalSongsAndChildrenStoriesVideosPage() {
  return (
    <VideoArchivePage
      metaTitle="Videos | Local Songs and Children Storybooks | Merck Foundation"
      metaDescription="Watch videos of Merck Foundation Local Songs, Health Media Training, and Awareness Programs."
      heading={ABOUT_PROGRAM_VIDEOS_CONFIG.heading}
      flowerImage={ABOUT_PROGRAM_VIDEOS_CONFIG.flowerImage}
      videos={ABOUT_PROGRAM_VIDEOS_LIST}
      perPage={ABOUT_PROGRAM_VIDEOS_CONFIG.perPage}
      paginationLabel="Local songs and children stories videos pagination"
    />
  )
}

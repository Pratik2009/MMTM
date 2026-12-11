import React from 'react'
import VideoArchivePage from '@/component/common/VideoArchivePage'
import {
  ALUMNI_TESTIMONIALS_PAGE_CONFIG,
  ALUMNI_TESTIMONIAL_PROGRAMS,
  ALUMNI_TESTIMONIAL_VIDEOS,
} from '@/data/alumniTestimonialsPageData'

export default function MerckFoundationAlumniVideoTestimonialsPage() {
  return (
    <VideoArchivePage
      metaTitle="Merck Foundation Alumni Testimonials | Merck Foundation More Than A Mother"
      metaDescription="Watch video testimonials and impact stories from Merck Foundation Alumni across Africa and Asia."
      heading={ALUMNI_TESTIMONIALS_PAGE_CONFIG.heading}
      flowerImage={ALUMNI_TESTIMONIALS_PAGE_CONFIG.flowerImage}
      filters={[
        {
          key: 'program',
          ariaLabel: 'Filter alumni testimonials by program',
          options: ALUMNI_TESTIMONIAL_PROGRAMS,
        },
      ]}
      videos={ALUMNI_TESTIMONIAL_VIDEOS}
      perPage={ALUMNI_TESTIMONIALS_PAGE_CONFIG.perPage}
      paginationLabel="Alumni testimonials pagination"
    />
  )
}

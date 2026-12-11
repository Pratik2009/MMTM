import React from 'react'
import TestimonialsListPage from '@/component/common/TestimonialsListPage'
import {
  ALUMNI_PAGE_CONFIG,
  ALUMNI_TESTIMONIALS_LIST,
} from '@/data/alumniPageData'
import { ALUMNI_TESTIMONIAL_PROGRAMS } from '@/data/alumniTestimonialsPageData'

export default function MerckFoundationAlumniPage() {
  return (
    <TestimonialsListPage
      metaTitle={`${ALUMNI_PAGE_CONFIG.heading} | Merck Foundation More Than A Mother`}
      metaDescription="Read written testimonials and stories from Merck Foundation Alumni across Africa and Asia."
      heading={ALUMNI_PAGE_CONFIG.heading}
      flowerImage={ALUMNI_PAGE_CONFIG.flowerImage}
      items={ALUMNI_TESTIMONIALS_LIST}
      filterOptions={ALUMNI_TESTIMONIAL_PROGRAMS}
      showProgramFilter
      programLinesClassName="text-[#e61e78]"
    />
  )
}

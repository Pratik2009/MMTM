import React from 'react'
import TestimonialsListPage from '@/component/common/TestimonialsListPage'
import {
  EMBRYOLOGY_TESTIMONIALS_CONFIG,
  EMBRYOLOGY_TESTIMONIALS_LIST,
} from '@/data/embryologyTestimonialsData'

export default function EmbryologyFertilityTrainingTestimonialsPage() {
  return (
    <TestimonialsListPage
      metaTitle="Testimonials | Merck Foundation Embryology & Fertility Training Program"
      metaDescription="Read testimonials from Merck Foundation Fertility and Embryology Training Program alumni across Africa and Asia."
      heading={EMBRYOLOGY_TESTIMONIALS_CONFIG.heading}
      flowerImage={EMBRYOLOGY_TESTIMONIALS_CONFIG.flowerImage}
      items={EMBRYOLOGY_TESTIMONIALS_LIST}
      showProgramFilter={false}
      programLinesClassName="text-[#0066B3]"
    />
  )
}

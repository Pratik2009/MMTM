import React from 'react'
import ImageSlot from '@/component/common/ImageSlot'

// ==========================================
// ABOUT IMPACT DATA
// ==========================================

const aboutImpactData = {
  heading: 'Impact',
  introParagraph:
    'Merck Foundation is making history in many African countries where specialized fertility care and clinics were previously unavailable, by training the first Fertility Specialists and Embryologists in countries such as Burundi, Chad, Guinea, Liberia, Malawi, Niger, Sierra Leone, and The Gambia, as well as supporting public IVF centers.',
  infographicImage:
    'https://merck-foundation.s3.amazonaws.com/media/CKfinder/2026/09/MTM_Sept_2026_1789063434_9f326404.jpg',
  initiativesIntro:
    'Merck Foundation launched initiatives to sensitize local communities about infertility prevention and male infertility while breaking stigma and empowering childless women through its Community Awareness Campaign, including:',
  initiatives: [
    'Merck Foundation Health Media Training',
    'Merck Foundation Media Recognition Awards "More Than a Mother"',
    'Merck Foundation FASHION AWARDS "More Than a Mother"',
    'Merck Foundation FILM AWARDS "More Than a Mother"',
    'Merck Foundation SONG AWARDS "More Than a Mother"',
    'Songs with local artists addressing cultural perceptions of infertility',
    'Children storybooks localized in English, French, and Portuguese',
    'Merck Foundation Animation Films',
  ],
}

// ==========================================
// COMPONENT
// ==========================================

export default function AboutImpact() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-[1140px] px-[15px]">
        <h2 className="mb-3 text-[22px] font-semibold text-[#e61e78] md:text-[24px]">
          {aboutImpactData.heading}
        </h2>

        <p className="text-[14px] leading-[23px] text-[#333333]">
          {aboutImpactData.introParagraph}
        </p>

        {/* Centered Impact Infographic */}
        <div className="mx-auto my-8 max-w-[540px]">
          <ImageSlot
            src={aboutImpactData.infographicImage}
            alt="Merck Foundation More Than a Mother Impact"
            className={
              aboutImpactData.infographicImage
                ? 'w-full'
                : 'aspect-[16/11] w-full rounded-[16px]'
            }
            imgClassName="h-auto w-full object-contain"
            placeholderClassName="bg-[#fff7ea] border border-dashed border-[#f5c26b]"
          />
        </div>

        <p className="mb-4 text-[14px] leading-[23px] text-[#333333]">
          {aboutImpactData.initiativesIntro}
        </p>

        <ul className="m-0 list-disc space-y-1.5 pl-5 text-[14px] font-medium text-[#0072BC]">
          {aboutImpactData.initiatives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

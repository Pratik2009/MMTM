import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import ImageSlot from '@/component/common/ImageSlot'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// IMPACT DATA
// ==========================================

const impactData = {
  title: 'Impact',
  decorationImage:
    'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
  infographicImage:
    'https://merck-foundation.s3.amazonaws.com/media/CKfinder/2026/09/MTM_Sept_2026_1789063434_9f326404.jpg',
}

// ==========================================
// IMPACT COMPONENT
// ==========================================

export default function Impact() {
  return (
    <section className="relative overflow-hidden bg-white py-10 md:py-14">
      <DecorativeFlower
        src={impactData.decorationImage}
        className="absolute left-0 top-10 z-0 hidden w-[210px] object-contain md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={impactData.title}
          className="mb-7"
          underlineClassName="w-[60px]"
        />

        <div className="mx-auto w-full max-w-[760px]">
          <ImageSlot
            src={impactData.infographicImage}
            alt="Merck Foundation Impact"
            className={
              impactData.infographicImage
                ? 'w-full'
                : 'aspect-[16/11] w-full rounded-[16px]'
            }
            imgClassName="h-auto w-full object-contain"
            placeholderClassName="bg-[#fff7ea] border border-dashed border-[#f5c26b]"
          />
        </div>
      </div>
    </section>
  )
}

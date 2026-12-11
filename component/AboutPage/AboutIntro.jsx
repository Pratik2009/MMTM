import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ProgramsSidebarCard from '@/component/Programs/ProgramsSidebarCard'

// ==========================================
// ABOUT INTRO DATA
// ==========================================

const introData = {
  heading: 'About Merck Foundation More Than A Mother',
  flowerImage:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
  paragraphs: [
    'Merck Foundation "More Than a Mother" is a strong movement that aims to empower infertile and childless women through access to information, education, health and change of mind-sets. This powerful campaign supports in defining policies and interventions to build quality and equitable Reproductive and Fertility Care Capacity, break infertility stigma and raise awareness about infertility prevention and male infertility. In partnership with African First Ladies, Ministries of Health, Information, Education & Gender, Academia, policymakers, International Fertility Societies, media and art, this initiative also provides training for Fertility specialists and Embryologists to build and advance fertility care capacity in Africa, Asia and developing countries.',
    'With Merck Foundation "More Than a Mother", we have initiated a cultural shift to de-stigmatize infertility at all levels: by improving awareness, training local experts in fertility care and media, building advocacy in cooperation with African First Ladies and women leaders, and supporting childless women in starting their own small businesses. It is about giving every woman the respect and support she deserves to lead a fulfilling life, with or without a child.',
  ],
}

// ==========================================
// COMPONENT
// ==========================================

export default function AboutIntro() {
  return (
    <section className="relative overflow-hidden bg-white pb-10 pt-8 md:pt-12">
      <DecorativeFlower
        src={introData.flowerImage}
        className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <SectionHeading
          title={introData.heading}
          className="mb-8"
          underlineClassName="w-[60px]"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Narrative Paragraphs */}
          <div className="space-y-4 text-justify text-[14px] leading-[24px] text-[#333333] lg:col-span-7">
            {introData.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          {/* Right Blue Programs Sidebar */}
          <ProgramsSidebarCard className="lg:col-span-5" />
        </div>
      </div>
    </section>
  )
}

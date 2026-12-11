import React from 'react'
import Head from 'next/head'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ImageSlot from '@/component/common/ImageSlot'
import { SocialIconRow, SOCIAL_GROUPS } from '@/component/common/SocialLinks'
import {
  CEO_PROFILE_CONFIG,
  CEO_SIDEBAR_ROLES,
  CEO_TOP_PARAGRAPHS,
  CEO_BOTTOM_PARAGRAPHS,
} from '@/data/ceoProfileData'

function RichParagraph({ segments }) {
  return (
    <p className="text-[13.5px] leading-[1.65] text-[#222222]">
      {segments.map((part, idx) =>
        part.bold ? (
          <strong key={idx} className="font-bold text-[#171717]">
            {part.text}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part.text}</React.Fragment>
        )
      )}
    </p>
  )
}

export default function CeoMerckFoundationEnPage() {
  const ceoSocialLinks =
    SOCIAL_GROUPS.find((group) => group.id === 'follow-ceo')?.links || []

  return (
    <>
      <Head>
        <title>
          Senator, Prof. Dr. Rasha Kelej - CEO of Merck Foundation | Merck
          Foundation More Than A Mother
        </title>
        <meta
          name="description"
          content="Biography and leadership overview of Senator, Prof. Dr. Rasha Kelej, Chief Executive Officer of Merck Foundation."
        />
      </Head>

      <section className="relative overflow-hidden bg-white pb-14 pt-8 md:pt-12">
        <DecorativeFlower
          src={CEO_PROFILE_CONFIG.flowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          {/* Dual Heading + Yellow Underline */}
          <div className="mb-8">
            <h1 className="text-[22px] font-semibold leading-[1.35] text-[#35017C] md:text-[24px]">
              {CEO_PROFILE_CONFIG.heading}
            </h1>
            <h2 className="mt-1 text-[18px] font-semibold leading-[1.35] text-[#35017C] md:text-[20px]">
              {CEO_PROFILE_CONFIG.subHeading}
            </h2>
            <div className="mt-2.5 h-[4px] w-[60px] bg-[#FFC400]" />
          </div>

          {/* Top 2-Column Biography + Portrait & Roles Card */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-8">
              {CEO_TOP_PARAGRAPHS.map((segments, index) => (
                <RichParagraph key={index} segments={segments} />
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div
                className="overflow-hidden bg-[#1b1b1b]"
                style={{ boxShadow: '6px -6px 0 0 #FFC400' }}
              >
                <ImageSlot
                  src={CEO_PROFILE_CONFIG.portraitImage}
                  alt={CEO_PROFILE_CONFIG.portraitAlt}
                  className="aspect-[4/4.6] w-full"
                  imgClassName="h-full w-full object-cover object-top"
                  placeholderClassName="bg-[#f4f1fa]"
                />
              </div>

              <div className="mt-4 space-y-0.5 text-[13px] font-bold leading-[1.55] text-[#0066B3]">
                {CEO_SIDEBAR_ROLES.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-bold text-[#0066B3]">
                  Follow on:
                </span>
                <SocialIconRow
                  links={ceoSocialLinks}
                  sizeClass="h-[24px] w-[24px]"
                />
              </div>
            </aside>
          </div>

          {/* Full-Width Continuing Biography */}
          <div className="mt-5 space-y-4">
            {CEO_BOTTOM_PARAGRAPHS.map((segments, index) => (
              <RichParagraph key={index} segments={segments} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

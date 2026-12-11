import React from 'react'
import SectionHeading from '@/component/common/SectionHeading'
import DecorativeFlower from '@/component/common/DecorativeFlower'
import ProgramsSidebarCard from '@/component/Programs/ProgramsSidebarCard'
import AmbassadorGridSection from '@/component/Programs/AmbassadorGridSection'
import ProgramVideoGridSection from '@/component/Programs/ProgramVideoGridSection'
import AlumniTestimonials from '@/component/HomeSections/AlumniTestimonials/AlumniTestimonials'
import {
  CenteredVideosSection,
  ProgramSpotlightSection,
  ProgramTextBlocksSection,
  CenteredLeafletsSection,
  BookGridSection,
  ImageHighlightGridSection,
} from '@/component/Programs/ProgramShowcaseSections'

function RichParagraph({ paragraph }) {
  if (typeof paragraph === 'string') {
    return <p>{paragraph}</p>
  }

  return (
    <p className={paragraph.className || ''}>
      {paragraph.segments?.map((seg, idx) =>
        seg.href ? (
          <a
            key={idx}
            href={seg.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              seg.className ||
              'font-semibold text-[#0072BC] no-underline hover:underline'
            }
          >
            {seg.text}
          </a>
        ) : (
          <span key={idx} className={seg.className || ''}>
            {seg.text}
          </span>
        )
      )}
    </p>
  )
}

function BulletsBlock({ bullets, bulletClassName }) {
  if (!bullets || bullets.length === 0) return null

  return (
    <ul
      className={`m-0 my-4 list-disc space-y-2 pl-6 text-[14px] leading-[22px] ${
        bulletClassName || 'text-[#35017C]'
      }`}
    >
      {bullets.map((bullet, idx) => (
        <li key={idx}>
          {bullet.highlight && (
            <strong className="font-semibold text-[#e81c74]">
              {bullet.highlight}{' '}
            </strong>
          )}
          {bullet.href ? (
            <a
              href={bullet.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0072BC] no-underline hover:underline"
            >
              {bullet.text}
            </a>
          ) : (
            <span>{bullet.text}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

/**
 * Reusable dynamic program page layout.
 * Supports either a 2-column grid intro or a floated-sidebar wrapping intro
 * (`floatSidebar: true`), rich formatted paragraphs, and dynamic section blocks.
 */
export default function ProgramPageTemplate({ pageData, children }) {
  const defaultBodyClass =
    pageData.bodyClassName || 'text-[14px] leading-[24px] text-[#171717]'

  return (
    <div className="bg-white">
      {/* Primary Intro + Programs Sidebar */}
      <section className="relative overflow-hidden bg-white pb-10 pt-8 md:pt-12">
        <DecorativeFlower
          src={pageData.topFlowerImage}
          className="absolute right-0 top-0 z-0 hidden w-[210px] md:block"
        />
        <DecorativeFlower
          src={pageData.leftBottomFlowerImage}
          className="absolute bottom-0 left-0 z-0 hidden w-[135px] md:block"
        />
        <DecorativeFlower
          src={pageData.bottomFlowerImage}
          className="absolute bottom-2 right-4 z-0 hidden w-[170px] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
          <SectionHeading
            title={pageData.heading}
            className="mb-8"
            underlineClassName="w-[60px]"
          />

          {pageData.floatSidebar ? (
            <div className="relative clearfix">
              <div className="mb-6 lg:float-right lg:mb-4 lg:ml-8 lg:w-[42%]">
                <ProgramsSidebarCard />
              </div>

              <div className={`space-y-4 text-justify ${defaultBodyClass}`}>
                {(pageData.paragraphs || []).map((paragraph, idx) => (
                  <RichParagraph key={idx} paragraph={paragraph} />
                ))}
              </div>

              <BulletsBlock
                bullets={pageData.bullets}
                bulletClassName={pageData.bulletClassName}
              />

              {(pageData.fullWidthParagraphs || []).length > 0 && (
                <div
                  className={`mt-4 space-y-4 text-justify ${defaultBodyClass}`}
                >
                  {pageData.fullWidthParagraphs.map((paragraph, idx) => (
                    <RichParagraph key={idx} paragraph={paragraph} />
                  ))}
                </div>
              )}

              <DecorativeFlower
                src={pageData.fullWidthFlowerImage}
                className="pointer-events-none ml-auto mt-2 hidden w-[150px] md:block"
              />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  {pageData.subtitle && (
                    <h3 className="mb-5 text-[15px] font-bold leading-[23px] text-[#6d1d7d] md:text-[16px]">
                      {pageData.subtitle}
                    </h3>
                  )}

                  {pageData.paragraphs && pageData.paragraphs.length > 0 && (
                    <div
                      className={`space-y-4 text-justify ${defaultBodyClass}`}
                    >
                      {pageData.paragraphs.map((paragraph, idx) => (
                        <RichParagraph key={idx} paragraph={paragraph} />
                      ))}
                    </div>
                  )}

                  <BulletsBlock
                    bullets={pageData.bullets}
                    bulletClassName={pageData.bulletClassName}
                  />

                  {pageData.closingParagraphs &&
                    pageData.closingParagraphs.length > 0 && (
                      <div
                        className={`mt-4 space-y-4 text-justify ${defaultBodyClass}`}
                      >
                        {pageData.closingParagraphs.map((paragraph, idx) => (
                          <RichParagraph key={idx} paragraph={paragraph} />
                        ))}
                      </div>
                    )}
                </div>

                <ProgramsSidebarCard className="lg:col-span-5" />
              </div>

              {pageData.fullWidthParagraphs &&
                pageData.fullWidthParagraphs.length > 0 && (
                  <div
                    className={`relative mt-6 space-y-4 text-justify ${defaultBodyClass}`}
                  >
                    <DecorativeFlower
                      src={pageData.fullWidthFlowerImage}
                      className="pointer-events-none float-right -mt-4 ml-4 hidden w-[150px] md:block"
                    />
                    {pageData.fullWidthParagraphs.map((paragraph, idx) => (
                      <RichParagraph key={idx} paragraph={paragraph} />
                    ))}
                  </div>
                )}
            </>
          )}
        </div>
      </section>

      {/* Dynamic Section Blocks */}
      {pageData.sections?.map((section) => {
        if (section.type === 'ambassador-grid') {
          return (
            <AmbassadorGridSection
              key={section.id}
              heading={section.heading}
              items={section.items}
              accentColor={section.accentColor}
            />
          )
        }

        if (section.type === 'video-grid') {
          return (
            <ProgramVideoGridSection
              key={section.id}
              heading={section.heading}
              videos={section.videos}
              accentColor={section.accentColor}
              topFlowerImage={section.topFlowerImage}
              leftFlowerImage={section.leftFlowerImage}
              watchLabel={section.watchLabel}
              showWatchLink={section.showWatchLink ?? true}
              ctaButton={section.ctaButton || null}
            />
          )
        }

        if (section.type === 'alumni-testimonials') {
          return (
            <AlumniTestimonials
              key={section.id}
              heading={section.heading}
              pinkHeading={section.pinkHeading ?? true}
              backdropVariant={section.backdropVariant || 'full'}
              bottomButton={section.bottomButton || null}
            />
          )
        }

        if (section.type === 'centered-videos') {
          return (
            <CenteredVideosSection key={section.id} videos={section.videos} />
          )
        }

        if (section.type === 'spotlight') {
          return (
            <ProgramSpotlightSection
              key={section.id}
              heading={section.heading}
              headingColor={section.headingColor}
              paragraphs={section.paragraphs}
              image={section.image}
              imageAlt={section.imageAlt}
              imageCaption={section.imageCaption}
              imageAspectClass={section.imageAspectClass}
              imageMaxWidthClass={section.imageMaxWidthClass}
              imageHref={section.imageHref}
              linkLabel={section.linkLabel}
              linkHref={section.linkHref}
            />
          )
        }

        if (section.type === 'text-blocks') {
          return (
            <ProgramTextBlocksSection key={section.id} blocks={section.blocks} />
          )
        }

        if (section.type === 'centered-leaflets') {
          return (
            <CenteredLeafletsSection
              key={section.id}
              leaflets={section.leaflets}
              socialBlock={section.socialBlock}
            />
          )
        }

        if (section.type === 'book-grid') {
          return (
            <BookGridSection
              key={section.id}
              heading={section.heading}
              headingColor={section.headingColor}
              topFlowerImage={section.topFlowerImage}
              introParagraph={section.introParagraph}
              bullets={section.bullets}
              books={section.books}
              accentColor={section.accentColor}
            />
          )
        }

        if (section.type === 'image-grid') {
          return (
            <ImageHighlightGridSection
              key={section.id}
              heading={section.heading}
              headingColor={section.headingColor}
              items={section.items}
              accentColor={section.accentColor}
            />
          )
        }

        return null
      })}

      {children}
    </div>
  )
}

import React from 'react'
import ImageSlot from '@/component/common/ImageSlot'

// ==========================================
// REUSABLE 4-COLUMN AMBASSADORS GRID
// ==========================================

export default function AmbassadorGridSection({
  heading,
  items = [],
  accentColor = '#9c27b0',
  headingClassName = 'text-[#e61e78]',
  columnsClassName = 'grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  nameClassName = 'text-[12px] font-bold leading-[17px] text-[#0066B3]',
  designationClassName = 'mt-1 text-[11px] font-normal leading-[16px] text-[#e61e78]',
  sectionClassName = 'bg-white py-8',
  actionLabel = 'View Gallery',
}) {
  return (
    <section className={sectionClassName}>
      <div className="mx-auto max-w-[1140px] px-[15px]">
        <div className="mb-8">
          <h2
            className={`text-[19px] font-semibold leading-[1.4] md:text-[22px] ${headingClassName}`}
          >
            {heading}
          </h2>
          <div className="mt-2 h-[4px] w-[60px] bg-[#FFC400]" />
        </div>

        <div className={`grid ${columnsClassName}`}>
          {items.map((ambassador) => (
            <article key={ambassador.id} className="flex flex-col items-center">
              {/* Square/4:3 Image with Offset Colored Box-Shadow */}
              <div
                className="w-full bg-white"
                style={{ boxShadow: `6px -6px 0 0 ${accentColor}` }}
              >
                <ImageSlot
                  src={ambassador.image}
                  alt={`${ambassador.name}, ${ambassador.designation}`}
                  className="aspect-square w-full"
                  imgClassName="h-full w-full object-cover object-top"
                  placeholderClassName="bg-[#f4f1fa] border border-dashed border-[#c7a8e0]"
                />
              </div>

              {/* Centered Name, Title & Optional Gallery Action */}
              <div className="mt-3 text-center">
                <h3 className={nameClassName}>{ambassador.name}</h3>
                <p className={designationClassName}>
                  {ambassador.designation}
                </p>
                {ambassador.href && (
                  <a
                    href={ambassador.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[11px] font-semibold text-[#0072BC] no-underline hover:underline"
                  >
                    {actionLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

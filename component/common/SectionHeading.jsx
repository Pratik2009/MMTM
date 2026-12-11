import React from 'react'

export default function SectionHeading({
  title,
  dark = false,
  className = '',
  underlineClassName = 'w-[47px]',
}) {
  return (
    <div className={className}>
      <h2
        className={`text-[22px] font-semibold leading-[1.35] md:text-[25px] ${
          dark ? 'text-white' : 'text-[#35017C]'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-2 h-[4px] bg-[#FFC400] ${underlineClassName}`} />
    </div>
  )
}

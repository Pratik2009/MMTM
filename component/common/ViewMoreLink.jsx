import React from 'react'
import Link from 'next/link'

export default function ViewMoreLink({
  href = '#',
  label = 'View More',
  dark = false,
  target,
  className = '',
}) {
  const isInternal = href.startsWith('/')
  const resolvedTarget = target ?? (isInternal ? undefined : '_blank')
  const linkClass = `inline-flex items-center gap-2 text-[14px] font-semibold transition-colors ${
    dark
      ? 'text-white hover:text-[#FFC400]'
      : 'text-[#35017C] hover:text-[#f32685]'
  } ${className}`

  const icon = (
    <span
      aria-hidden="true"
      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full ${
        dark ? 'bg-[#FFC400] text-[#35017C]' : 'bg-[#0072BC] text-white'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className="h-[11px] w-[11px]"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  )

  if (isInternal) {
    return (
      <Link href={href} className={linkClass}>
        {icon}
        <span>{label}</span>
      </Link>
    )
  }

  return (
    <a
      href={href}
      target={resolvedTarget}
      rel={resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined}
      className={linkClass}
    >
      {icon}
      <span>{label}</span>
    </a>
  )
}

'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { PROGRAMS_SIDEBAR_LINKS } from '@/data/programsPagesData'

export default function ProgramsSidebarCard({
  items = PROGRAMS_SIDEBAR_LINKS,
  className = '',
}) {
  const router = useRouter()
  const currentPath = router.asPath?.split('?')[0] || ''

  return (
    <aside className={className}>
      <div className="rounded-[18px] bg-[#2b74b9] px-5 py-4 text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)]">
        <ul className="m-0 list-disc pl-5 text-[12px] leading-[18px]">
          {items.map((item, idx) => {
            const isActive = item.internal && currentPath === item.href
            const linkClass = `no-underline transition-colors ${
              isActive
                ? 'font-semibold text-[#ffd400]'
                : 'text-white hover:text-[#ffd400]'
            }`

            return (
              <li
                key={item.name}
                className={`py-1.5 ${
                  idx < items.length - 1
                    ? 'border-b border-dashed border-[#ffd400]/75'
                    : ''
                }`}
              >
                {item.internal ? (
                  <Link href={item.href} className={linkClass}>
                    {item.name}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {item.name}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}

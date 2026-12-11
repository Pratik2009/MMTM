import React from 'react'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// FOOTER DATA
// ==========================================

const footerData = {
  flowerImage:
    'https://merckmorethanamother.com/public/assets/images/footer-flower.png',
  topCenterFlower:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
  appLabel: 'Download MERCK FOUNDATION APP :',
  appLinks: [
    {
      name: 'Apple App Store',
      href: 'https://apps.apple.com/in/app/merck-foundation/id1535584997',
      icon: 'https://merckmorethanamother.com/public/img/apple.png',
    },
    {
      name: 'Google Play Store',
      href: 'https://play.google.com/store/apps/details?id=de.merck.foundation&hl=en',
      icon: 'https://merckmorethanamother.com/public/img/android.png',
    },
  ],
  description:
    'More Than a Mother is a campaign of Merck Foundation. The Merck Foundation is a German not-for-profit organization, established in 2017',
  copyright: '© 2026 Merck Foundation. All rights reserved.',
  legalLinks: [
    {
      label: 'Privacy Statement',
      href: 'https://merckmorethanamother.com/Data_Privacy',
    },
    {
      label: 'Legal Disclaimer',
      href: 'https://merckmorethanamother.com/Legal_Disclamier',
    },
  ],
}

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  return (
    <footer className="relative mt-8 w-full">
      {/* Decorative Flowers */}
      <DecorativeFlower
        src={footerData.flowerImage}
        className="absolute left-2 -top-4 z-20 hidden w-[95px] sm:block"
      />
      <DecorativeFlower
        src={footerData.topCenterFlower}
        className="absolute left-1/2 -top-6 z-20 hidden w-[160px] -translate-x-1/2 sm:block"
      />

      {/* Top Blue App Download Strip */}
      <div className="bg-[#0058a6] px-4 py-3">
        <div className="mx-auto flex max-w-[1140px] flex-wrap items-center gap-4 pl-2 md:pl-20">
          <p className="m-0 text-[14px] font-bold tracking-wide text-[#ffd400]">
            {footerData.appLabel}
          </p>
          <div className="flex items-center gap-2.5">
            {footerData.appLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="inline-block transition-transform hover:scale-110"
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  className="h-[26px] w-[26px] object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Yellow Bar */}
      <div className="bg-[#ffd400] px-4 py-6 text-center text-[#0058a6]">
        <div className="mx-auto max-w-[1140px]">
          <p className="text-[13px] font-medium leading-[20px]">
            {footerData.description}
          </p>
          <p className="mt-0.5 text-[13px] font-medium leading-[20px]">
            {footerData.copyright}
          </p>

          <nav
            aria-label="Legal links"
            className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-[13px] font-medium"
          >
            {footerData.legalLinks.map((link, index) => (
              <React.Fragment key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0058a6] no-underline transition-colors hover:underline"
                >
                  {link.label}
                </a>
                {index < footerData.legalLinks.length - 1 && (
                  <span aria-hidden="true">|</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}

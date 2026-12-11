import React from 'react'
import Head from 'next/head'
import AmbassadorGridSection from '@/component/Programs/AmbassadorGridSection'
import {
  CURRENT_AMBASSADORS,
  FORMER_AMBASSADORS,
} from '@/data/ambassadorsData'

export default function AmbassadorsHomePage() {
  const ambassadorsList = CURRENT_AMBASSADORS.filter((item) => item.id !== 9)

  return (
    <>
      <Head>
        <title>
          Ambassadors of Merck Foundation More Than a Mother | Merck Foundation
        </title>
        <meta
          name="description"
          content="Meet the Current and Former African First Ladies who serve as Ambassadors of Merck Foundation More Than a Mother."
        />
      </Head>

      <AmbassadorGridSection
        heading="Ambassadors of Merck Foundation More Than a Mother"
        items={ambassadorsList}
        accentColor="#8dc63f"
        headingClassName="text-[#35017C]"
        columnsClassName="grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        nameClassName="text-[11px] font-semibold uppercase leading-[16px] text-[#222222]"
        designationClassName="mt-0.5 text-[11px] font-normal leading-[15px] text-[#555555]"
        sectionClassName="bg-white pt-8 pb-6 md:pt-12"
      />

      <AmbassadorGridSection
        heading="Former African First Ladies and Ambassadors of Merck Foundation More Than a Mother"
        items={FORMER_AMBASSADORS}
        accentColor="#8dc63f"
        headingClassName="text-[#35017C]"
        columnsClassName="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        nameClassName="text-[11px] font-semibold uppercase leading-[16px] text-[#222222]"
        designationClassName="mt-0.5 text-[11px] font-normal leading-[15px] text-[#555555]"
        sectionClassName="bg-white pt-6 pb-14"
      />
    </>
  )
}

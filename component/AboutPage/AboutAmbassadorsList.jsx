import React from 'react'
import DecorativeFlower from '@/component/common/DecorativeFlower'

// ==========================================
// AMBASSADORS DIRECTORY DATA
// ==========================================

const ambassadorsSectionData = {
  heading: 'The Ambassadors of Merck Foundation "More Than a Mother" are:',
  leftFlower:
    'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
  rightFlower:
    'https://merckmorethanamother.com/public/assets/images/award-flower.png',
  ambassadors: [
    {
      name: 'H.E. Dr. ANA DIAS LOURENÇO',
      title: 'First Lady of the Republic of Angola',
    },
    {
      name: 'H.E. Mrs. KAONE BOKO',
      title: 'First Lady of the Republic of Botswana',
    },
    {
      name: 'H.E. Madam ANGELINE NDAYISHIMIYE',
      title: 'First Lady of Republic of Burundi',
    },
    {
      name: 'H.E. Dr. DÉBORA KATISA CARVALHO',
      title: 'First Lady of Republic of Cabo Verde',
    },
    {
      name: 'H.E. Madam BRIGITTE TOUADERA',
      title: 'First Lady of Central African Republic',
    },
    {
      name: 'H.E. Madam DENISE NYAKERU TSHISEKEDI',
      title: 'First Lady of Democratic Republic of the Congo',
    },
    {
      name: 'H.E. Madam ZITA OLIGUI NGUEMA',
      title: 'First Lady of the Gabonese Republic',
    },
    {
      name: 'H.E. Mrs. FATOUMATTA BAH-BARROW',
      title: 'First Lady of Republic of The Gambia',
    },
    {
      name: 'H.E. Mrs. LORDINA DRAMANI MAHAMA',
      title: 'First Lady of the Republic of Ghana',
    },
    {
      name: 'H.E. Mrs. RACHEL RUTO',
      title: 'First Lady of the Republic of Kenya',
    },
    {
      name: 'H.E. Mrs. KARTUMU YARTA BOAKAI',
      title: 'First Lady of the Republic of Liberia',
    },
    {
      name: 'H.E. Mrs. SAJIDHA MOHAMED',
      title: 'First Lady of the Republic of Maldives',
    },
    {
      name: 'H.E. Dr. GUETA SELEMANE CHAPO',
      title: 'First Lady of the Republic of Mozambique',
    },
    {
      name: 'H.E. Senator OLUREMI TINUBU, CON',
      title: 'First Lady of the Federal Republic of Nigeria',
    },
    {
      name: 'H.E. Mrs. MARIA DE FATIMA VILA NOVA',
      title:
        'First Lady of the Democratic Republic of São Tomé and Príncipe',
    },
    {
      name: 'H.E. Madam MARIE KHONE FAYE',
      title: 'First Lady of the Republic of Senegal',
    },
    {
      name: 'H.E. Mrs. MUTINTA HICHILEMA',
      title: 'First Lady of Republic Zambia',
    },
    {
      name: 'H.E. Amai Dr. AUXILLIA MNANGAGWA',
      title: 'First Lady of Republic of Zimbabwe',
    },
  ],
  formerNote:
    'Former African First Ladies who served as Ambassadors of Merck Foundation "More Than a Mother" have also partnered closely with Merck Foundation during their tenure to break infertility stigma, empower women, and support girl education in their countries.',
}

// ==========================================
// COMPONENT
// ==========================================

export default function AboutAmbassadorsList() {
  return (
    <section className="relative overflow-hidden bg-white py-8">
      <DecorativeFlower
        src={ambassadorsSectionData.leftFlower}
        className="absolute left-0 top-1/2 z-0 hidden w-[170px] -translate-y-1/2 md:block"
      />
      <DecorativeFlower
        src={ambassadorsSectionData.rightFlower}
        className="absolute right-0 top-4 z-0 hidden w-[180px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[15px]">
        <h2 className="mb-6 text-center text-[22px] font-semibold text-[#e61e78] md:text-[26px]">
          {ambassadorsSectionData.heading}
        </h2>

        {/* Outer Cyan Container */}
        <div className="mx-auto max-w-[780px] rounded-t-[24px] bg-[#18c2e4] p-4 shadow-md md:p-6">
          {/* Inner Pink Rounded Card */}
          <div className="rounded-[34px] border-2 border-[#089ec0] bg-[#fde3f4] px-5 py-5 md:px-8">
            <ul className="m-0 list-none space-y-1.5 p-0">
              {ambassadorsSectionData.ambassadors.map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-1 gap-x-4 text-[12px] leading-[18px] sm:grid-cols-2"
                >
                  <span className="font-bold text-[#35017C]">
                    {item.name}
                  </span>
                  <span className="font-medium text-[#4a2b7b]">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lower Cyan Former Ambassadors Note */}
          <p className="mt-4 px-2 text-justify text-[11px] font-medium leading-[17px] text-[#092948]">
            {ambassadorsSectionData.formerNote}
          </p>
        </div>
      </div>
    </section>
  )
}

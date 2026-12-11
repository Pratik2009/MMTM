import React from 'react'

// Programs Data
const programs = [
  {
    name: 'About Merck Foundation More Than a Mother',
    path: '/Programs/About-Merck-Foundation-More-Than-a-Mother'
  },
  {
    name: 'Merck Foundation More Than a Mother Strategy',
    path: '/Programs/Strategy'
  },
  {
    name: 'Merck Foundation More Than A Mother Ambassadors',
    path: '/Programs/Merck-Foundation-More-Than-A-Mother-Ambassadors'
  },
  {
    name: 'Merck Foundation More Than a Mother Scholarships',
    path: '/Programs/Merck-Foundation-More-Than-a-Mother-Scholarships'
  },
  {
    name: 'Merck Foundation Community Awareness & Awards Program',
    path: '/Programs/Merck-Foundation-Community-Awareness-and-Awards-Program'
  },
  {
    name: 'Empowering Berna',
    path: '/Programs/Empowering-Berna'
  },
  {
    name: 'Local Songs and Children Storybooks',
    path: '/Programs/Local-Songs-and-Children-Storybooks'
  },
  {
    name: 'Videos',
    path: '/Videos'
  }
]

function Aboute () {
  return (
    <section className='relative bg-white pb-[120px]'>
      {/* Decorative Flowers */}
      <img
        src='https://merckmorethanamother.com/public/assets/images/about-flower.png'
        alt=''
        className='pointer-events-none absolute right-0 top-[41%] z-10 hidden w-[23%] md:block'
      />

      <div className='relative mx-auto w-full max-w-[1140px] px-[15px]'>
        {/* Top Section */}
        <div className='relative grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-0'>
          {/* About Heading */}
          <div className='relative z-10 pt-12 text-center md:pt-[120px]'>
            <h2 className='mb-2 flex items-center justify-center gap-3 text-[30px] font-normal leading-tight text-[#007bb5]'>
              <img
                src='https://merckmorethanamother.com/public/assets/images/yellow-line.png'
                alt=''
                className='w-[60px] object-contain'
              />
              About
            </h2>

            <h5 className='mb-0 pt-1 text-[20px] font-normal text-[#35017C]'>
              Merck Foundation More Than A Mother
            </h5>

            <h1 className='pt-2 text-[30px] font-normal leading-tight text-[#f32685] md:text-[35px]'>
              Say No To Infertility Stigma
            </h1>
          </div>

     
          <div className='relative z-[999] md:-mt-[41px] md:pl-[10px]'>
            <div className='relative z-[999] rounded-[20px] bg-[#236eb2] px-5 pb-5 pt-3 md:px-[20px] md:pl-[40px]'>
              <h3 className='mb-1 text-center text-[18px] font-bold uppercase text-[#ffcb05]'>
                PROGRAMS
              </h3>

              <ul className='relative z-[50] m-0 list-disc pl-5 text-[15px] font-normal text-white md:text-[16px]'>
                {programs.map(program => (
                  <li
                    key={program.path}
                    className='border-b border-dashed border-[#ffcb05] py-[5px]'
                  >
                    <a
                      href={program.path}
                      className='text-white no-underline transition-colors hover:text-[#ffcb05]'
                    >
                      {program.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className='relative mt-8 pb-2 md:mt-[4px] md:pb-0'>
          {/* Yellow Horizontal Line */}
          <img
            src='https://merckmorethanamother.com/public/assets/images/yellow-hori-line.png'
            alt=''
            className='pointer-events-none absolute left-0 top-1/2 z-0 hidden w-full -translate-y-1/2 md:block'
          />

          {/* Pink Description Card */}
          <div className='relative z-10 mx-auto w-full rounded-[20px] bg-[#f32685] px-6 py-7 text-white md:w-[calc(100%-200px)] md:px-[27px] md:py-[27px]'>
            <p className='m-0 text-justify text-[15px] font-normal leading-[24px] md:text-[16px]'>
              Merck Foundation &ldquo;More Than a Mother&rdquo; is a strong movement that
              aims to empower infertile and childless women through access to
              information, education, health and change of mind-sets. This
              powerful campaign supports in defining policies and interventions
              to build quality and equitable Reproductive and Fertility Care
              Capacity, Break Infertility Stigma and Raise Awareness about
              Infertility Prevention and Male Infertility. In partnership with
              African First Ladies, Ministries of Health, Information, Education
              &amp; Gender, Academia, policymakers, International Fertility
              Societies, media and art, this initiative also provides training
              for Fertility specialists and Embryologists to build and advance
              Fertility care capacity in Africa, Asia and developing countries.
              With...
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='https://merckmorethanamother.com/About-Merck-Foundation-More-Than-a-Mother'
                className='ml-2 whitespace-nowrap font-semibold text-[#ffcb05] no-underline hover:text-white'
              >
                Read More
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Aboute

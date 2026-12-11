import Link from 'next/link'
import React from 'react'

// Founder Data
const founderData = {
  name: 'Senator, Prof. Dr. Rasha Kelej',
  designation: 'CEO of Merck Foundation',
  description: `Chief Executive Officer - CEO of Merck Foundation
Member of the Egyptian Senate (2020- 2025)
One of the 100 Most Influential Africans (2019 - Present)
President of “More Than a Mother” Campaign
President of Merck Foundation First Ladies Initiative - MFFLI`
}

function Founder () {
  return (
    <section className='bg-[#e8e0f1] py-10 md:py-14'>
      <div className='mx-auto grid max-w-[1140px] items-center gap-8 px-5 md:grid-cols-2'>
        {/* Founder Image */}
        
<div className="flex flex-col items-center text-center">

  {/* Founder Image */}
  <img
    src='/img/stories/rashaFonder.jpeg'
    alt="Senator, Prof. Dr. Rasha Kelej"
    className="w-full max-w-[380px] object-cover"
  />

  {/* Name & Designation */}
  <div className="mt-2 w-full max-w-[380px] text-center">
    <h3 className="text-[19px] font-normal leading-[25px] text-[#171717]">
      Senator, Prof. Dr. Rasha Kelej
    </h3>

    <p className="text-[19px] font-normal leading-[25px] text-[#171717]">
      CEO of Merck Foundation
    </p>
  </div>

</div>


        {/* Founder Details */}
        <div>
          <h2 className='text-[35px] font-bold text-[#f32685]'>
            {founderData.name}
          </h2>
          <h3 className='text-[35px] font-bold text-[#f32685]'>
            {founderData.designation}
          </h3>

          <p className='whitespace-pre-line text-[16px] font-bold leading-[150%] text-[#171717]'>
            {founderData.description}
          </p>

          {/* Social Media Links */}
          <div className='mt-4 flex items-center gap-1.5'>
            <span className='mr-1 text-[16px] font-bold text-[#171717]'>
              Follow on:
            </span>

            {[
              {
                name: 'Facebook',
                url: '#',
                icon: 'https://cdn.simpleicons.org/facebook/ffffff',
                bg: 'bg-[#1877F2]'
              },
              {
                name: 'X',
                url: '#',
                icon: 'https://cdn.simpleicons.org/x/ffffff',
                bg: 'bg-black'
              },
              {
                name: 'Instagram',
                url: '#',
                icon: 'https://cdn.simpleicons.org/instagram/ffffff',
                bg: 'bg-[#E4405F]'
              },
              {
                name: 'YouTube',
                url: '#',
                icon: 'https://cdn.simpleicons.org/youtube/ffffff',
                bg: 'bg-[#FF0000]'
              },
              {
                name: 'Threads',
                url: '#',
                icon: 'https://cdn.simpleicons.org/threads/ffffff',
                bg: 'bg-black'
              },
              {
                name: 'Flickr',
                url: '#',
                icon: 'https://cdn.simpleicons.org/flickr/ffffff',
                bg: 'bg-[#E8E8E8]'
              },
              {
                name: 'RSS',
                url: '#',
                icon: 'https://cdn.simpleicons.org/rss/ffffff',
                bg: 'bg-[#FF6600]'
              }
            ].map(social => (
              <a
                key={social.name}
                href={social.url}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={social.name}
                className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-full ${social.bg} transition-transform hover:scale-110`}
              >
                <img
                  src={social.icon}
                  alt=''
                  className='h-[15px] w-[15px] object-contain'
                />
              </a>
            ))}
          </div>

          <Link
            href='/Biography/Rasha-Kelej/CEO-Merck-Foundation-EN'
            className='mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0072BC] transition-colors hover:text-pink-500'
          >
            <span className='flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#0072BC] text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='3'
                className='h-[12px] w-[12px]'
              >
                <path d='M5 12h14M13 6l6 6-6 6' />
              </svg>
            </span>
            Read More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Founder

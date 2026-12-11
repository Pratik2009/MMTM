import Link from 'next/link'
import SocialBar from '@/component/common/SocialLinks'

function Header () {
  const programs = [
    [
      'About Merck Foundation More Than a Mother',
      'Programs/About-Merck-Foundation-More-Than-a-Mother'
    ],
    ['Merck Foundation More Than a Mother Strategy', 'Programs/Strategy'],
    [
      'Merck Foundation More Than A Mother Ambassadors',
      'Programs/Merck-Foundation-More-Than-A-Mother-Ambassadors'
    ],
    [
      'Merck Foundation More Than a Mother Scholarships',
      'Programs/Merck-Foundation-More-Than-a-Mother-Scholarships'
    ],
    [
      'Merck Foundation Community Awareness & Awards Program',
      'Programs/Merck-Foundation-Community-Awareness-and-Awards-Program'
    ],
    ['Empowering Berna', 'Programs/Empowering-Berna'],
    [
      'Local Songs and Children Storybooks',
      'Programs/Local-Songs-and-Children-Storybooks'
    ],
    ['Videos', 'Videos']
  ]

  const media = [
    ['Videos', 'Videos'],
    ['Merck Foundation Alumni', 'Merck-Foundation-Alumni-Video-Testimonials'],
    ['Latest Updates', 'Latest-Updates'],
    [
      'Upcoming Programs & Call for Applications',
      'Upcoming-Programs-and-Call-for-Applications'
    ],
    ['Media News', 'Media-News'],
    ['Digital Library', 'Digital-Library']
  ]

  const base = 'https://merckmorethanamother.com/'
  
const navLink =
  "relative block whitespace-nowrap px-[16px] py-3.5 text-[16px] font-normal text-[#3b0f78] transition-colors duration-300 hover:text-[#e83e8c] after:content-[''] after:absolute after:bottom-2 after:left-[16px] after:h-0.5 after:w-0 after:bg-[#e83e8c] after:transition-all after:duration-300 after:ease-out hover:after:w-[calc(100%-32px)]"

const menu =
  'invisible absolute left-0 z-50 min-w-[280px] rounded-b-md top-[44px] bg-white shadow-lg opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0'

  const menuItem =
    'block whitespace-nowrap px-4 py-2.5 text-sm font-normal text-[#3b0f78] transition-colors duration-200 hover:bg-[#e83e8c] hover:text-[#fff]'

  return (
    <header className='hidden w-full bg-white sm:block'>
      {/* top banner */}
      <div className='grid grid-cols-1 md:grid-cols-12'>
        <div className='md:col-span-9'>
          <img
            src='https://merckmorethanamother.com/public/assets/images/path.png'
            alt=''
            className='block w-full h-[17vh]'
          />
          <a href='https://merckmorethanamother.com' className='block'>
            <h4 className='m-0 px-5 py-2.5 text-[35px] absolute top-[3%] left-[3%] text-[#0B5EA9]'>
              Merck Foundation More Than A Mother
            </h4>
          </a>
        </div>
        <div className='md:col-span-3'>
          <a target='_blank' href='https://merck-foundation.com/'>
            <img
              alt=''
              src='/logo (1).webp'
              className='mx-4 my-2 ml-auto block min-h-[99px] min-w-[130px] max-h-[98px] absolute right-[100px]'
            />
          </a>
        </div>
      </div>

      {/* social rows */}
      <SocialBar className='border-y bg-[#3479b8]' labelClassName='text-white' />

      {/* bottom nav (lg and up) */}
      
<div className='hidden bg-white border-b border-b-gray-200 lg:block'>
  <div className='flex h-[50px] items-center justify-between px-[5.2%]'>

    {/* Navigation */}
    <nav>
      <ul className='m-0 flex list-none items-center gap-[32px] p-0'>

        <li>
          <Link href='/' className={navLink}>
            Home
          </Link>
        </li>

        <li>
          <Link
            href='/Programs/About-Merck-Foundation-More-Than-a-Mother'
            className={navLink}
          >
            About Us
          </Link>
        </li>

        <li>
          <Link href='/Programs/Strategy' className={navLink}>
            Strategy
          </Link>
        </li>

        <li>
          <Link
            href='/Programs/Merck-Foundation-More-Than-A-Mother-Ambassadors'
            className={navLink}
          >
            Our Ambassadors
          </Link>
        </li>

        {/* Programs Dropdown */}
        <li className='group relative'>
          <a href='#' className={navLink}>
            Programs
          </a>

          <ul className={menu}>
            {programs.map(([name, path]) => (
              <li key={path + name}>
                {path === 'Programs/About-Merck-Foundation-More-Than-a-Mother' ||
                path === 'Programs/Strategy' ||
                path ===
                  'Programs/Merck-Foundation-More-Than-A-Mother-Ambassadors' ||
                path ===
                  'Programs/Merck-Foundation-More-Than-a-Mother-Scholarships' ||
                path ===
                  'Programs/Merck-Foundation-Community-Awareness-and-Awards-Program' ||
                path === 'Programs/Empowering-Berna' ||
                path === 'Programs/Local-Songs-and-Children-Storybooks' ||
                path === 'Videos' ? (
                  <Link href={'/' + path} className={menuItem}>
                    {name}
                  </Link>
                ) : (
                  <a href={base + path} className={menuItem}>
                    {name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </li>

        {/* Media Dropdown */}
        <li className='group relative'>
          <a href='#' className={navLink}>
            Media &amp; Stories
          </a>

          <ul className={menu}>
            {media.map(([name, path]) => (
              <li key={path}>
                {path === 'Videos' ||
                path === 'Merck-Foundation-Alumni-Video-Testimonials' ||
                path === 'Latest-Updates' ||
                path === 'Upcoming-Programs-and-Call-for-Applications' ||
                path === 'Media-News' ||
                path === 'Digital-Library' ? (
                  <Link href={'/' + path} className={menuItem}>
                    {name}
                  </Link>
                ) : (
                  <a href={base + path} className={menuItem}>
                    {name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </li>

      </ul>
    </nav>

    {/* Search */}
    <form
      id='searchForm'
      action='https://merckmorethanamother.com/MF_Search'
      className='flex w-[155px] shrink-0 items-center'
    >
      <input
        type='search'
        name='search'
        required
        placeholder='Search.....'
        className='w-full min-w-0 border-b border-[#522e91] border-0 bg-transparent px-0 py-2 text-[14px] text-[#3b0f46] outline-none placeholder:text-[#777]'
      />

      <button
        type='submit'
        aria-label='Search'
        className='flex shrink-0 items-center justify-center text-[#f5ad26]'
      >
        <svg
          width='25'
          height='25'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.5'
          strokeLinecap='round'
        >
          <circle cx='10.8' cy='10.8' r='7.2' />
          <path d='M16.2 16.2L21 21' />
        </svg>
      </button>
    </form>

  </div>
</div>

    </header>
  )
}

export default Header

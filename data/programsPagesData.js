import {
  CURRENT_AMBASSADORS,
  FORMER_AMBASSADORS,
  AMBASSADOR_VIDEOS,
  AMBASSADOR_RECOGNITION_HIGHLIGHTS,
} from '@/data/ambassadorsData'

// ==========================================
// CENTRAL PROGRAMS PAGES REGISTRY (DYNAMIC)
// Add a new slug entry below to automatically generate /Programs/<slug>
// ==========================================

export const PROGRAMS_SIDEBAR_LINKS = [
  {
    name: 'About Merck Foundation More Than a Mother',
    href: '/Programs/About-Merck-Foundation-More-Than-a-Mother',
    internal: true,
  },
  {
    name: 'Merck Foundation More Than a Mother Strategy',
    href: '/Programs/Strategy',
    internal: true,
  },
  {
    name: 'Merck Foundation More Than A Mother Ambassadors',
    href: '/Programs/Merck-Foundation-More-Than-A-Mother-Ambassadors',
    internal: true,
  },
  {
    name: 'Merck Foundation More Than a Mother Scholarships',
    href: '/Programs/Merck-Foundation-More-Than-a-Mother-Scholarships',
    internal: true,
  },
  {
    name: 'Merck Foundation Community Awareness & Awards Program',
    href: '/Programs/Merck-Foundation-Community-Awareness-and-Awards-Program',
    internal: true,
  },
  {
    name: 'Empowering Berna',
    href: '/Programs/Empowering-Berna',
    internal: true,
  },
  {
    name: 'Local Songs and Children Storybooks',
    href: '/Programs/Local-Songs-and-Children-Storybooks',
    internal: true,
  },
  {
    name: 'Videos',
    href: '/Videos',
    internal: true,
  },
]

const SCHOLARSHIP_VIDEOS = [
  {
    id: 301,
    title: 'Merck Foundation Fertility & Embryology Training Alumni - Ghana',
    videoId: 'Vb1Z4Gn4Zpc',
  },
  {
    id: 302,
    title:
      'Merck Foundation More Than a Mother Fertility Specialist Fellowship Program',
    videoId: '8nZbqdIfoa0',
  },
  {
    id: 303,
    title: 'Merck Foundation Embryology Training Alumni - Kenya & Uganda',
    videoId: 'R7vjP9shFIc',
  },
  {
    id: 304,
    title: 'Merck Foundation Sexual & Reproductive Care Training Alumni',
    videoId: 'ggXeediL85E',
  },
  {
    id: 305,
    title: 'Merck Foundation Fertility Care Capacity Building in Africa',
    videoId: 'SzTtCYnYVBU',
  },
  {
    id: 306,
    title: 'Merck Foundation Clinical Embryology Fellowship Testimonials',
    videoId: 'Vb1Z4Gn4Zpc',
  },
  {
    id: 307,
    title:
      'Merck Foundation Medical Scholarships for Underserved Specialties',
    videoId: 'R7vjP9shFIc',
  },
  {
    id: 308,
    title: 'Merck Foundation First Public IVF Center Training Impact',
    videoId: 'ggXeediL85E',
  },
  {
    id: 309,
    title: 'Merck Foundation Alumni Advancing Reproductive Medicine',
    videoId: 'SzTtCYnYVBU',
  },
]

const EMPOWERING_BERNA_VIDEOS = [
  {
    id: 601,
    title:
      'Merck Foundation More Than a Mother - Story of Empowering Liberia Women (Saloon Group)',
    image: '', // Add thumbnail path or YouTube videoId here
    videoId: '',
  },
  {
    id: 602,
    title:
      'Watch Souad Yambaye story a childless woman from Chad–Merck More Than a Mother',
    image: '',
    videoId: '',
  },
  {
    id: 603,
    title:
      'Watch story of Fatime Mahamat a childless Woman from Chad – Merck More Than a Mother',
    image: '',
    videoId: '',
  },
  {
    id: 604,
    title:
      'Merck Foundation - Aisha Tasila from Sierra Leone tells us her story of suffering',
    image: '',
    videoId: '',
  },
  {
    id: 605,
    title:
      'Rasha Kelej-CEO of Merck Foundation & President of Merck More Than a Mother Empowering Ugandan Women',
    image: '',
    videoId: '',
  },
  {
    id: 606,
    title:
      'Jackline Mwende, Merck More Than A Mother Heroine from Kenya shares her story',
    image: '',
    videoId: '',
  },
  {
    id: 607,
    title:
      "Watch Kany Keita's Story, an infertile women from Mali – Merck More Than a Mother",
    image: '',
    videoId: '',
  },
  {
    id: 608,
    title:
      "Watch Hawa Dagnoko's Story, a Childless Women from Mali –Merck More Than a Mother",
    image: '',
    videoId: '',
  },
  {
    id: 609,
    title:
      'Watch Malawian childless woman Ida Nkolimbo story – Merck Foundation',
    image: '',
    videoId: '',
  },
  {
    id: 610,
    title:
      'Chad Childless woman Maimerum Kargo shares her stigmatization story–Merck More Than a Mother',
    image: '',
    videoId: '',
  },
  {
    id: 611,
    title:
      'Merck More Than a Mother-Female Genital Mutation is cause of infections hence can cause infertility',
    image: '',
    videoId: '',
  },
  {
    id: 612,
    title:
      'Merck Foundation: Merck More Than a Mother - The Story of Empowering Ijeoma Ezeaku, Nigeria',
    image: '',
    videoId: '',
  },
]

const LOCAL_SONGS_VIDEOS = [
  {
    id: 701,
    title:
      'Merck Foundation More Than a Mother Song by Cwesi Oteng & Adina from Ghana',
    image: '', // Add thumbnail path or YouTube videoId here
    videoId: '',
  },
  {
    id: 702,
    title:
      'Merck Foundation More Than a Mother Song by H.E. Mr. George Weah, The President of Liberia',
    image: '',
    videoId: '',
  },
  {
    id: 703,
    title:
      'Octopizzo ft. Rozz, Remix of Merck More Than a Mother Song',
    image: '',
    videoId: '',
  },
  {
    id: 704,
    title: 'Merck Foundation Launches Merck More Than a Mother theme',
    image: '',
    videoId: '',
  },
  {
    id: 705,
    title:
      'Merck Foundation More Than a Mother Song by Wezi from Zambia',
    image: '',
    videoId: '',
  },
  {
    id: 706,
    title:
      "Plus qu'une mère song by Merck Foundation & Bantu Foundation - Burundi Band Burundi Winning Band",
    image: '',
    videoId: '',
  },
]

const CHILDREN_STORYBOOKS = [
  {
    id: 801,
    title: 'More Than A Mother Storybook - General English',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/digital_library/1724756581_ea02b532807ea873860f.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1623068222_8c2d31133aeda35530d4.pdf',
  },
  {
    id: 802,
    title: "Jackline's Rescue Storybook - General English",
    image: '', // Add storybook cover image path here
    href: 'https://merckmorethanamother.com/Digital-Library',
  },
  {
    id: 803,
    title: 'A Ride Into The Future Storybook - General English',
    image: '',
    href: 'https://merckmorethanamother.com/Digital-Library',
  },
  {
    id: 804,
    title: 'Not Who You Are! Storybook - General English',
    image:
      'https://merck-foundation.s3.amazonaws.com/media/digital_library/1724756669_bc7eb1f7b82a1a8a7650.jpg',
    href: 'https://merck-foundation.s3.amazonaws.com/media/digital_library/1639992445_87746fd4b1fd877162a7.pdf',
  },
  {
    id: 805,
    title: 'Educating Linda Storybook - General English',
    image: '',
    href: 'https://merckmorethanamother.com/Digital-Library',
  },
  {
    id: 806,
    title: "Mark's Pressure Storybook - General English",
    image: '',
    href: 'https://merckmorethanamother.com/Digital-Library',
  },
  {
    id: 807,
    title: 'Sugar free Jude Storybook - General English',
    image: '',
    href: 'https://merckmorethanamother.com/Digital-Library',
  },
]

export const PROGRAMS_PAGES = {
  Strategy: {
    slug: 'Strategy',
    heading: 'Merck Foundation More Than A Mother Strategy',
    metaDescription:
      'Strategy pillars of the Merck Foundation More Than a Mother campaign.',
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    bottomFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    subtitle:
      'The Strategy of Merck Foundation "More Than a Mother" Campaign is structured around the key pillars below:',
    bullets: [
      {
        highlight: 'Creating a culture shift',
        text: 'to reduce infertility stigma and encourage respect, dignity, and community support for women.',
      },
      {
        highlight: 'Raising awareness',
        text: 'on infertility prevention, timely management, and male infertility across communities.',
      },
      {
        highlight: 'Integrating fertility awareness',
        text: 'into existing public healthcare programs such as maternal health, child health, and community outreach.',
      },
      {
        highlight: 'Education and training',
        text: 'for local embryologists and fertility specialists to overcome the shortage of skilled care providers.',
      },
      {
        highlight: 'Building advocacy and open dialogue',
        text: 'with First Ladies, Ministries of Health, Education, Information, Gender, Academia, media, and arts partners.',
      },
      {
        highlight: 'Empowering women socially and economically',
        text: 'through access to health information, mindset change, and small-business support via the "Empowering Berna" project so they can lead independent lives.',
      },
    ],
  },

  'Merck-Foundation-More-Than-A-Mother-Ambassadors': {
    slug: 'Merck-Foundation-More-Than-A-Mother-Ambassadors',
    heading: 'Merck Foundation More Than A Mother Ambassadors',
    metaDescription:
      'Current and former First Ladies serving as Ambassadors of Merck Foundation More Than a Mother, along with video addresses.',
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    bottomFlowerImage: '',
    paragraphs: [
      'Merck Foundation partners closely with African and Asian First Ladies, appointing them as Ambassadors of the "More Than a Mother" campaign in their countries to champion women empowerment and transform reproductive and fertility care.',
    ],
    bulletClassName: 'text-[#0072BC] font-medium',
    bullets: [
      {
        text: 'Breaking infertility stigma and raising community awareness on infertility prevention and male infertility.',
      },
      {
        text: 'Supporting specialized medical training scholarships for fertility specialists and embryologists.',
      },
      {
        text: 'Advancing girl education and empowering women socially and economically across communities.',
      },
      {
        text: 'Collaborating with Ministries of Health, Education, Information, Gender, and local media partners.',
      },
    ],
    closingParagraphs: [
      'Through annual First Ladies Initiative summits and joint national programs, the Ambassadors continue to create lasting cultural and healthcare impact.',
    ],
    sections: [
      {
        id: 'current-ambassadors',
        type: 'ambassador-grid',
        heading:
          'The Ambassadors of Merck Foundation "More Than a Mother" are:',
        accentColor: '#9c27b0',
        items: CURRENT_AMBASSADORS,
      },
      {
        id: 'former-ambassadors',
        type: 'ambassador-grid',
        heading:
          'Former Ambassadors of Merck Foundation "More Than a Mother":',
        accentColor: '#9c27b0',
        items: FORMER_AMBASSADORS,
      },
      {
        id: 'ambassador-videos',
        type: 'video-grid',
        heading:
          'Watch latest videos of Merck Foundation CEO and Africa First Ladies, also the Ambassadors of Merck Foundation "More Than a Mother"',
        accentColor: '#ffd400',
        topFlowerImage:
          'https://merckmorethanamother.com/public/assets/images/award-flower.png',
        watchLabel: 'Watch More',
        videos: AMBASSADOR_VIDEOS,
      },
      {
        id: 'acknowledging-first-ladies',
        type: 'image-grid',
        heading:
          'Acknowledging the efforts of First Ladies as Ambassador of Merck Foundation "More Than a Mother"',
        accentColor: '#8dc63f',
        items: AMBASSADOR_RECOGNITION_HIGHLIGHTS,
      },
    ],
  },

  'Merck-Foundation-More-Than-a-Mother-Scholarships': {
    slug: 'Merck-Foundation-More-Than-a-Mother-Scholarships',
    heading: 'Merck Foundation More Than a Mother Scholarships',
    metaDescription:
      'Fertility, Embryology, and Sexual & Reproductive Medicine scholarships provided by Merck Foundation across Africa and Asia.',
    floatSidebar: true,
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    bottomFlowerImage: '',
    fullWidthFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    paragraphs: [
      {
        segments: [
          { text: 'Through "' },
          {
            text: 'Merck Foundation More Than a Mother" initiative,',
            className: 'font-bold text-[#171717]',
          },
          {
            text: ' Merck Foundation has collaborated with Global Fertility experts to establish a platform of Fertility and Embryology specialist in Africa and Asia.',
          },
        ],
      },
      {
        segments: [
          {
            text: '“Merck Foundation Fertility & Embryology Training Program”',
            className: 'font-bold text-[#171717]',
          },
          {
            text: ' was launched in 2016 as part of Merck Foundation "More Than a Mother". Under this program, Merck Foundation has been providing hands-on practical training to candidates from Africa and Asia, in partnership with the Indonesian Reproductive Science Institute (IRSI), Indonesia; Milann Academy - a brand of BACC Healthcare Pvt. Ltd, India; Manipal Academy of Higher Education (MAHE), India; Indira IVF Hospitals, India and Oasis School for Human Embryology and Reproductive Medicine (OSHERM), India.',
          },
        ],
      },
    ],
    fullWidthParagraphs: [
      {
        className: 'font-bold text-[#7c1b7e]',
        segments: [
          {
            text: 'Through this program, Merck Foundation is making history in many African countries where they never had Fertility Specialists or Specialized Fertility Clinics before "Merck Foundation More Than a Mother" intervention, by training the first Fertility Specialists and Embryologists such as in Burundi, Chad, Guinea, Liberia, Malawi, Niger, Sierra Leone, The Gambia. Merck Foundation supported the training of the staff of the first public IVF centers in Ethiopia, Guinea, Myanmar, Niger, Rwanda and Burundi.',
          },
        ],
      },
      {
        segments: [
          { text: 'So far, ' },
          {
            text: 'Merck Foundation has provided more than ',
            className: 'font-bold text-[#9e3315]',
          },
          {
            text: '324+',
            className: 'text-[17px] font-bold text-[#9e3315]',
          },
          {
            text: ' Scholarships for clinical and practical training to Fertility Specialists and Embryologists, and more than ',
            className: 'font-bold text-[#9e3315]',
          },
          {
            text: '392+',
            className: 'text-[17px] font-bold text-[#9e3315]',
          },
          {
            text: " Scholarships provided for PG Diploma and Master Degree in Sexual and Reproductive Medicine, Clinical Psychiatry, Family Medicine, Women's Health, Biotechnology of Human Assisted Reproduction & Embryology, Urology, Laparoscopic Surgical Skills for doctors from ",
            className: 'font-bold text-[#9e3315]',
          },
          {
            text: '41 countries',
            className: 'text-[17px] font-bold text-[#9e3315]',
          },
          {
            text: ' across Africa and Asia',
            className: 'font-bold text-[#9e3315]',
          },
          {
            text: " including Bangladesh, Benin, Burkina Faso, Burundi, Cameroon, Chad, Central African Republic, Cote D'IVOIRE, Democratic Republic of Congo, Congo Brazzaville, Ethiopia, Ghana, Guinea, Kenya, Malaysia, Liberia, Mali, Myanmar, Namibia, Nepal, Nigeria, Niger, Philippines, Russia, Rwanda, Senegal, Sierra Leone, Sri Lanka, The Gambia, Togo, Tanzania, Uganda, Zambia & Zimbabwe.",
          },
        ],
      },
    ],
    sections: [
      {
        id: 'scholarship-videos',
        type: 'video-grid',
        heading:
          'Watch Alumni Videos of Merck Foundation More Than a Mother Fertility & Embryology Training and Oncology Fellowship in India & African Countries:',
        accentColor: '#e61e78',
        leftFlowerImage:
          'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
        showWatchLink: false,
        videos: SCHOLARSHIP_VIDEOS,
        ctaButton: {
          label: 'Read More',
          href: '/Programs/merck-foundation-embryology-&-fertility-training-program/Videos',
        },
      },
      {
        id: 'scholarship-testimonials',
        type: 'alumni-testimonials',
        heading: 'Testimonials of Merck Foundation Alumni',
        pinkHeading: true,
        backdropVariant: 'bottom-cup',
        bottomButton: {
          label: 'View More',
          href: '/Programs/merck-foundation-embryology-&-fertility-training-program/Testimonials',
        },
      },
    ],
  },

  'Merck-Foundation-Community-Awareness-and-Awards-Program': {
    slug: 'Merck-Foundation-Community-Awareness-and-Awards-Program',
    heading: 'Merck Foundation Community Awareness & Awards Program',
    metaDescription:
      'Merck Foundation More Than a Mother Community Awareness Campaign, Media Training, Media Recognition Awards, Song, Film, Fashion Awards, Storybooks, and Leaflets.',
    floatSidebar: true,
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    bottomFlowerImage: '',
    paragraphs: [
      {
        segments: [
          {
            text: 'Merck Foundation "More Than a Mother"',
            className: 'font-bold text-[#e61e78]',
          },
          {
            text: ' Community Awareness Campaign empowers communities through media, art, fashion, film, music, and literature to break infertility stigma, raise awareness on infertility prevention and male infertility, and support girl education.',
          },
        ],
      },
      {
        segments: [
          {
            text: 'In partnership with African and Asian First Ladies, Ministries of Health, Information, Education, Gender, and local media partners, Merck Foundation engages journalists, musicians, filmmakers, and fashion designers to drive a lasting cultural shift across communities.',
          },
        ],
      },
      {
        segments: [
          {
            text: 'Through its Community Awareness & Awards Program, Merck Foundation implements the key initiatives below:',
            className: 'font-semibold text-[#171717]',
          },
        ],
      },
    ],
    bulletClassName: 'text-[#0072BC] font-medium',
    bullets: [
      {
        text: 'Merck Foundation Health Media Training',
        href: 'https://merckmorethanamother.com/Programs/Merck-Foundation-Community-Awareness-and-Awards-Program',
      },
      {
        text: 'Merck Foundation Media Recognition Awards "More Than a Mother"',
        href: 'https://merckmorethanamother.com/Awards/merck-foundation-media-recognition-awards-more-than-a-mother',
      },
      {
        text: 'Merck Foundation SONG Awards "More Than a Mother"',
        href: 'https://merckmorethanamother.com/Awards/merck-foundation-song-awards-more-than-a-mother',
      },
      {
        text: 'Merck Foundation FILM Awards "More Than a Mother"',
        href: 'https://merckmorethanamother.com/Awards/merck-foundation-film-awards-more-than-a-mother',
      },
      {
        text: 'Merck Foundation FASHION Awards "More Than a Mother"',
        href: 'https://merckmorethanamother.com/Awards/merck-foundation-fashion-awards-more-than-a-mother',
      },
      {
        text: 'Local Songs, Children Storybooks, Animation Films & Awareness Leaflets',
        href: 'https://merckmorethanamother.com/Digital-Library',
      },
    ],
    fullWidthParagraphs: [
      {
        className: 'font-bold uppercase text-[#e61e78]',
        segments: [
          {
            text: 'Merck Foundation "More Than a Mother" COMMUNITY AWARENESS CAMPAIGN',
          },
        ],
      },
      {
        segments: [
          { text: 'Through the ' },
          {
            text: 'Community Awareness Campaign,',
            className: 'font-bold text-[#9e3315]',
          },
          {
            text: ' Merck Foundation mobilizes media, creative artists, and community leaders to transform mindsets, promote accurate health information, and build respectful, inclusive societies.',
          },
        ],
      },
    ],
    sections: [
      {
        id: 'caap-featured-videos',
        type: 'centered-videos',
        videos: [
          {
            id: 401,
            title:
              'Dr. Rasha Kelej Marks the 10th Anniversary of the "More Than a Mother" Movement',
            videoId: 'ggXeediL85E',
          },
          {
            id: 402,
            title:
              '“More Than a Mother” - Merck Foundation Animation Film to break Infertility Stigma',
            videoId: '8nZbqdIfoa0',
          },
        ],
      },
      {
        id: 'caap-media-training',
        type: 'spotlight',
        heading: '1. Merck Foundation Health Media Training:',
        headingColor: 'text-[#e61e78]',
        paragraphs: [
          {
            segments: [
              {
                text: 'Merck Foundation conducts online and in-person Health Media Training workshops in partnership with African First Ladies and local Ministries to empower journalists to report accurately on sensitive health and social issues, break infertility stigma, and support girl education. ',
              },
              {
                text: 'Read More',
                href: 'https://merckmorethanamother.com/Programs/Merck-Foundation-Community-Awareness-and-Awards-Program',
              },
            ],
          },
        ],
        image: '', // Add Health Media Training image path here
        imageAlt: 'Merck Foundation Online Health Media Training',
        imageCaption:
          'Merck Foundation Online Health Media Training for African Journalists',
        imageAspectClass: 'aspect-[4/3]',
        imageMaxWidthClass: 'max-w-[460px]',
        linkLabel: 'View More',
        linkHref: 'https://merckmorethanamother.com/Media-News',
      },
      {
        id: 'caap-song-awards',
        type: 'spotlight',
        heading: 'Merck Foundation SONG Awards "More Than a Mother"',
        headingColor: 'text-[#e61e78]',
        paragraphs: [
          {
            segments: [
              {
                text: 'Merck Foundation calls on African musicians and singers to create inspiring songs that break infertility stigma and promote respect for women and girl education across communities. ',
              },
              {
                text: 'Read More',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-song-awards-more-than-a-mother',
              },
            ],
          },
          {
            segments: [
              {
                text: 'Winners are recognized across English, French, Portuguese, and Arabic categories to amplify community impact. ',
                className: 'font-semibold text-[#171717]',
              },
              {
                text: 'Click here to view details',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-song-awards-more-than-a-mother',
              },
            ],
          },
        ],
        image: '', // Add Song Awards poster path here
        imageAlt: 'Merck Foundation Song Awards More Than a Mother',
        imageHref:
          'https://merckmorethanamother.com/Awards/merck-foundation-song-awards-more-than-a-mother',
      },
      {
        id: 'caap-film-awards',
        type: 'spotlight',
        heading: 'Merck Foundation FILM Awards "More Than a Mother"',
        headingColor: 'text-[#e61e78]',
        paragraphs: [
          {
            segments: [
              {
                text: 'Filmmakers, students, and storytellers across Africa are invited to produce compelling short films and animations raising awareness on infertility prevention, male infertility, and women empowerment. ',
              },
              {
                text: 'Read More',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-film-awards-more-than-a-mother',
              },
            ],
          },
          {
            segments: [
              {
                text: 'Submissions are evaluated on storytelling quality and community awareness impact. ',
                className: 'font-semibold text-[#171717]',
              },
              {
                text: 'Click here to view details',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-film-awards-more-than-a-mother',
              },
            ],
          },
        ],
        image: '', // Add Film Awards poster path here
        imageAlt: 'Merck Foundation Film Awards More Than a Mother',
        imageHref:
          'https://merckmorethanamother.com/Awards/merck-foundation-film-awards-more-than-a-mother',
      },
      {
        id: 'caap-fashion-awards',
        type: 'spotlight',
        heading: 'Merck Foundation FASHION Awards "More Than a Mother"',
        headingColor: 'text-[#e61e78]',
        paragraphs: [
          {
            segments: [
              {
                text: 'Fashion designers across Africa showcase "Fashion with Purpose" designs carrying powerful messages to break infertility stigma and support girl education. ',
              },
              {
                text: 'Read More',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-fashion-awards-more-than-a-mother',
              },
            ],
          },
          {
            segments: [
              {
                text: 'Selected designers join the Merck Foundation Fashion Community to drive social change through creativity. ',
                className: 'font-semibold text-[#171717]',
              },
              {
                text: 'Click here to view details',
                href: 'https://merckmorethanamother.com/Awards/merck-foundation-fashion-awards-more-than-a-mother',
              },
            ],
          },
        ],
        image: '', // Add Fashion Awards poster path here
        imageAlt: 'Merck Foundation Fashion Awards More Than a Mother',
        imageHref:
          'https://merckmorethanamother.com/Awards/merck-foundation-fashion-awards-more-than-a-mother',
      },
      {
        id: 'caap-text-initiatives',
        type: 'text-blocks',
        blocks: [
          {
            heading: 'Local Songs',
            headingColor: 'text-[#7c1b7e]',
            paragraphs: [
              'Merck Foundation has collaborated with talented local artists across Africa to produce over 30 original awareness songs in English, French, Portuguese, and local languages addressing infertility stigma and women empowerment.',
              {
                segments: [
                  {
                    text: 'Listen to Merck Foundation "More Than a Mother" local awareness songs across communities. ',
                    className: 'text-[#0072BC] font-medium',
                  },
                  {
                    text: 'Click here to explore',
                    href: 'https://merckmorethanamother.com/Programs/Local-Songs-and-Children-Storybooks',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Children Storybooks',
            headingColor: 'text-[#7c1b7e]',
            paragraphs: [
              {
                segments: [
                  {
                    text: 'Inspiring children storybooks localized in English, French, and Portuguese help instill values of empathy, respect, and equality from a young age while educating families about infertility awareness. ',
                  },
                  {
                    text: 'Read More',
                    href: 'https://merckmorethanamother.com/Digital-Library',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Animation Films',
            headingColor: 'text-[#e61e78]',
            paragraphs: [
              'Merck Foundation produces engaging multilingual animation films designed for television and digital outreach to break myths surrounding infertility and encourage timely medical consultation.',
            ],
          },
          {
            heading: 'Television Program "Our Africa by Merck Foundation"',
            headingColor: 'text-[#e61e78]',
            paragraphs: [
              {
                segments: [
                  {
                    text: '"Our Africa by Merck Foundation" is a pan-African television program conceptualized and hosted to raise awareness on critical health and social topics including breaking infertility stigma, diabetes, hypertension, and supporting girl education. ',
                  },
                  {
                    text: 'Read More',
                    href: 'https://merckmorethanamother.com/Videos',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Merck Foundation Community Awareness Leaflets',
            headingColor: 'text-[#7c1b7e]',
            paragraphs: [
              'Merck Foundation distributes educational awareness leaflets in English, French, and Portuguese to help communities understand infertility prevention, male infertility, and available support.',
            ],
          },
        ],
      },
      {
        id: 'caap-leaflets',
        type: 'centered-leaflets',
        leaflets: [
          {
            id: 501,
            title:
              'Merck Foundation More Than a Mother Infertility Awareness Leaflet | English',
            image:
              'https://merck-foundation.s3.ap-south-1.amazonaws.com/media/digital_library/WhatsApp+ImagaM.jpeg',
          },
          {
            id: 502,
            title:
              'Merck Foundation More Than a Father Infertility Awareness Leaflet | English',
            image:
              'https://merck-foundation.s3.ap-south-1.amazonaws.com/media/digital_library/WhatsApp+Imagdsd.jpeg',
          },
          {
            id: 503,
            title:
              'Merck Foundation Community Awareness & Empowerment Brochure',
            image: '', // Add green brochure image path here
            placeholderClassName:
              'bg-[#d8f2aa] border border-dashed border-[#8dc63f]',
          },
        ],
        socialBlock: {
          heading: 'Social Media Channels',
          paragraphs: [
            'Merck Foundation engages millions of followers across social media platforms to share educational messages, campaign updates, and community awareness stories.',
            'Follow Merck Foundation More Than a Mother on social media:',
          ],
        },
      },
    ],
  },

  'Empowering-Berna': {
    slug: 'Empowering-Berna',
    heading: 'Empowering Berna',
    metaDescription:
      'Empowering Berna initiative supporting infertile and childless women to establish small businesses and lead independent lives.',
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    bottomFlowerImage: '',
    paragraphs: [
      "It is very important to empower infertile women by providing treatment so they can bear children as part of their human rights. But for those who cannot be treated anymore, Merck Foundation More Than a Mother initiative 'Empowering Berna' helps to train them to establish their own small business so that they can be independent and re-build their own lives. We truly believe that a woman is a lot more than just a mother!",
    ],
    sections: [
      {
        id: 'empowering-berna-videos',
        type: 'video-grid',
        heading: '',
        accentColor: '#e61e78',
        showWatchLink: false,
        videos: EMPOWERING_BERNA_VIDEOS,
        ctaButton: {
          label: 'Watch More',
          href: '/watch-more-videos/stories',
        },
      },
    ],
  },

  'Local-Songs-and-Children-Storybooks': {
    slug: 'Local-Songs-and-Children-Storybooks',
    heading: 'Local Songs and Children Storybooks',
    metaDescription:
      'Local awareness songs and inspiring children storybooks produced by Merck Foundation and African First Ladies.',
    topFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/award-flower.png',
    leftBottomFlowerImage:
      'https://merckmorethanamother.com/public/assets/images/impact-flower1.png',
    bottomFlowerImage: '',
    paragraphs: [
      'Merck Foundation believes that songs add significant value to driving cultural change. In partnership with African First Ladies, Merck Foundation has released over 30 local songs on Breaking Infertility Stigma, Supporting Girl Education, Women Empowerment, and Diabetes Awareness in English, French and Portuguese languages.',
      {
        segments: [
          {
            text: 'Moreover, it is also an honor for the Merck Foundation to receive 3 special songs composed and sung by ',
          },
          {
            text: 'The President of Liberia, H.E. Mr. GEORGE WEAH; The Former First Lady of Burundi and ITEKA Lucky Louange (Lucky Lou), the daughter of the current President of Burundi, H.E. Mr. EVARISTE NDAYISHIMIYE & H.E. Madam ANGELINE NDAYISHIMIYE',
            className: 'font-bold text-[#7c1b7e]',
          },
          { text: ' for "Merck Foundation More Than a Mother".' },
        ],
      },
    ],
    sections: [
      {
        id: 'local-songs-videos',
        type: 'video-grid',
        heading: '',
        accentColor: '#8dc63f',
        showWatchLink: false,
        videos: LOCAL_SONGS_VIDEOS,
        ctaButton: {
          label: 'Watch More',
          href: '/Programs/local-songs-&-children-stories/Videos',
        },
      },
      {
        id: 'children-stories',
        type: 'book-grid',
        heading: 'Children Stories',
        headingColor: 'text-[#e61e78]',
        topFlowerImage:
          'https://merckmorethanamother.com/public/assets/images/award-flower.png',
        introParagraph: {
          segments: [
            {
              text: 'Merck Foundation, together with their partners, the African First Ladies, has released ',
            },
            {
              text: "8 inspiring children's storybooks",
              className: 'font-bold text-[#e61e78]',
            },
            {
              text: " on various issues like breaking infertility stigma, supporting girls' education, women empowerment, ending child marriage, diabetes awareness and more, in English, French and Portuguese language.",
            },
          ],
        },
        bullets: [
          {
            highlight: '"More than a Mother"',
            text: 'Storybook has been created for children and youth to emphasize and strengthen family values of love and respect from an early age.',
          },
          {
            highlight: '"Educating Linda"',
            text: "an inspiring storybook that has been created to promote girls' education in African communities.",
          },
          {
            highlight: '"Make the right choice"',
            text: 'a storybook to raise awareness about coronavirus prevention amongst children and youth.',
          },
          {
            highlight: '"A Ride into Future"',
            text: 'a storybook to emphasize on the importance of empowering girls through education.',
          },
          {
            highlight: '"Jackline\'s rescue"',
            text: "a storybook to focus on the importance of Girls' Education and highlight the immoral practices of society including child marriage and the dowry system.",
          },
          {
            highlight: '"Not Who You Are"',
            text: 'a storybook to teach boys to love and respect their future wives and eliminate domestic violence.',
          },
          {
            highlight: '"Sugar-Free Jude"',
            text: 'a storybook to promote a healthy lifestyle and raise awareness on the early detection and prevention of Diabetes.',
          },
        ],
        accentColor: '#7c1b9a',
        books: CHILDREN_STORYBOOKS,
      },
    ],
  },
}

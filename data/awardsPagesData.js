// ==========================================
// AWARDS DETAIL PAGES DATA (/Awards/[slug])
// Populate exact copy, poster URLs, and YouTube video IDs here.
// ==========================================

const AWARD_FLOWER =
  'https://merckmorethanamother.com/public/assets/images/award-flower.png'

export const AWARDS_PAGES = {
  'merck-foundation-media-recognition-awards-more-than-a-mother': {
    slug: 'merck-foundation-media-recognition-awards-more-than-a-mother',
    heading:
      'Merck Foundation Media Recognition Awards “More Than a Mother”',
    metaDescription:
      'Merck Foundation Media Recognition Awards “More Than a Mother” — guidelines, categories, and past winners.',
    flowerImage: AWARD_FLOWER,
    topVideo: {
      title:
        'Watch Merck Foundation Media Recognition Awards “More Than a Mother”',
      image: '', // Add thumbnail path or YouTube videoId here
      videoId: '',
    },
    introSubheading:
      'Merck Foundation Media Recognition Awards “More Than a Mother”',
    introParagraphs: [
      {
        segments: [
          {
            text: 'Merck Foundation “More Than a Mother”',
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
            text: 'In partnership with African and Asian First Ladies, Ministries of Health, Information, Education, Gender, and local media partners, Merck Foundation engages journalists to drive a lasting cultural shift across communities.',
          },
        ],
      },
    ],
    callPoster: {
      heading: 'Call for Applications',
      image: '', // Add Call for Applications poster image URL here
      alt: 'Merck Foundation Media Recognition Awards More Than a Mother Call for Applications',
      caption: '',
    },
    categoriesHeading: 'Award Categories',
    categories: [
      {
        id: 'cat-1',
        badge: '01',
        title: 'Category 1',
        description:
          'Add category details, eligibility guidelines, and prize information here.',
      },
      {
        id: 'cat-2',
        badge: '02',
        title: 'Category 2',
        description:
          'Add category details, eligibility guidelines, and prize information here.',
      },
      {
        id: 'cat-3',
        badge: '03',
        title: 'Category 3',
        description:
          'Add category details, eligibility guidelines, and prize information here.',
      },
      {
        id: 'cat-4',
        badge: '04',
        title: 'Category 4',
        description:
          'Add category details, eligibility guidelines, and prize information here.',
      },
    ],
    editions: [
      {
        id: 'edition-1',
        heading:
          'Merck Foundation Media Recognition Awards “More Than a Mother” — Winners & Highlights',
        video: {
          title:
            'Merck Foundation Media Awards Winners Ceremony Highlights',
          image: '',
          videoId: '',
        },
        posters: [
          { id: 'ed1-p1', image: '', alt: 'Media Recognition Awards Winners Flyer 1' },
          { id: 'ed1-p2', image: '', alt: 'Media Recognition Awards Winners Flyer 2' },
          { id: 'ed1-p3', image: '', alt: 'Media Recognition Awards Winners Flyer 3' },
          { id: 'ed1-p4', image: '', alt: 'Media Recognition Awards Winners Flyer 4' },
        ],
      },
      {
        id: 'edition-2',
        heading: 'Previous Edition Winners & Announcements',
        video: {
          title: 'Merck Foundation Media Recognition Awards Ceremony',
          image: '',
          videoId: '',
        },
        posters: [
          { id: 'ed2-p1', image: '', alt: 'Previous Edition Winners Flyer 1' },
          { id: 'ed2-p2', image: '', alt: 'Previous Edition Winners Flyer 2' },
          { id: 'ed2-p3', image: '', alt: 'Previous Edition Winners Flyer 3' },
        ],
      },
    ],
    bottomVideo: {
      title:
        'Watch Merck Foundation “More Than a Mother” Media Awards Highlights',
      image: '',
      videoId: '',
    },
  },

  'merck-foundation-film-awards-more-than-a-mother': {
    slug: 'merck-foundation-film-awards-more-than-a-mother',
    heading: 'Merck Foundation FILM AWARDS “More Than a Mother”',
    metaDescription:
      'Merck Foundation FILM AWARDS “More Than a Mother” for filmmakers, students, and storytellers across Africa.',
    flowerImage: AWARD_FLOWER,
    introSubheading: 'Merck Foundation FILM AWARDS “More Than a Mother”',
    introParagraphs: [
      {
        segments: [
          {
            text: 'Filmmakers, students, and storytellers across Africa are invited to produce compelling short films and animations raising awareness on infertility prevention, male infertility, and women empowerment.',
          },
        ],
      },
      {
        segments: [
          {
            text: 'Submissions are evaluated on storytelling quality and community awareness impact.',
            className: 'font-semibold text-[#171717]',
          },
        ],
      },
    ],
    callPoster: {
      heading: 'Merck Foundation FILM AWARDS “More Than a Mother”',
      image: '', // Add Film Awards poster URL here
      alt: 'Merck Foundation Film Awards More Than a Mother',
      caption: '',
    },
    editions: [],
  },

  'merck-foundation-fashion-awards-more-than-a-mother': {
    slug: 'merck-foundation-fashion-awards-more-than-a-mother',
    heading: 'Merck Foundation FASHION AWARDS “More Than a Mother”',
    metaDescription:
      'Merck Foundation FASHION AWARDS “More Than a Mother” promoting Fashion with Purpose across Africa.',
    flowerImage: AWARD_FLOWER,
    introSubheading: 'Merck Foundation FASHION AWARDS “More Than a Mother”',
    introParagraphs: [
      {
        segments: [
          {
            text: 'Fashion designers across Africa showcase "Fashion with Purpose" designs carrying powerful messages to break infertility stigma and support girl education.',
          },
        ],
      },
      {
        segments: [
          {
            text: 'Selected designers join the Merck Foundation Fashion Community to drive social change through creativity.',
            className: 'font-semibold text-[#171717]',
          },
        ],
      },
    ],
    callPoster: {
      heading: 'Merck Foundation FASHION AWARDS “More Than a Mother”',
      image: '', // Add Fashion Awards poster URL here
      alt: 'Merck Foundation Fashion Awards More Than a Mother',
      caption: '',
    },
    editions: [],
  },

  'merck-foundation-song-awards-more-than-a-mother': {
    slug: 'merck-foundation-song-awards-more-than-a-mother',
    heading: 'Merck Foundation SONG Awards “More Than a Mother”',
    metaDescription:
      'Merck Foundation SONG Awards “More Than a Mother” recognizing musicians across English, French, Portuguese, and Arabic categories.',
    flowerImage: AWARD_FLOWER,
    introSubheading: 'Merck Foundation SONG Awards “More Than a Mother”',
    introParagraphs: [
      {
        segments: [
          {
            text: 'Merck Foundation calls on African musicians and singers to create inspiring songs that break infertility stigma and promote respect for women and girl education across communities.',
          },
        ],
      },
      {
        segments: [
          {
            text: 'Winners are recognized across English, French, Portuguese, and Arabic categories to amplify community impact.',
            className: 'font-semibold text-[#171717]',
          },
        ],
      },
    ],
    callPoster: {
      heading: 'Merck Foundation SONG Awards “More Than a Mother”',
      image: '', // Add Song Awards poster URL here
      alt: 'Merck Foundation Song Awards More Than a Mother',
      caption: '',
    },
    editions: [],
  },
}

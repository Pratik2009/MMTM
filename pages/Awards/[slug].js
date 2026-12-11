import AwardPageTemplate from '@/component/Awards/AwardPageTemplate'
import { AWARDS_PAGES } from '@/data/awardsPagesData'

export async function getStaticPaths() {
  const paths = Object.keys(AWARDS_PAGES).map((slug) => ({
    params: { slug },
  }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const awardData = AWARDS_PAGES[params.slug] || null

  if (!awardData) {
    return { notFound: true }
  }

  return {
    props: {
      awardData,
    },
  }
}

export default function AwardDetailPage({ awardData }) {
  return <AwardPageTemplate awardData={awardData} />
}

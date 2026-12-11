import LatestUpdateDetailTemplate from '@/component/LatestUpdates/LatestUpdateDetailTemplate'
import { LATEST_UPDATES_DETAILS } from '@/data/latestUpdatesDetailData'

export async function getStaticPaths() {
  const paths = Object.keys(LATEST_UPDATES_DETAILS).map((slug) => ({
    params: { slug },
  }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const articleData = LATEST_UPDATES_DETAILS[params.slug] || null

  if (!articleData) {
    return { notFound: true }
  }

  return {
    props: {
      articleData,
    },
  }
}

export default function LatestUpdateDetailPage({ articleData }) {
  return <LatestUpdateDetailTemplate articleData={articleData} />
}

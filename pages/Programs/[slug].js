import Head from 'next/head'
import ProgramPageTemplate from '@/component/Programs/ProgramPageTemplate'
import { PROGRAMS_PAGES } from '@/data/programsPagesData'

export async function getStaticPaths() {
  const paths = Object.keys(PROGRAMS_PAGES).map((slug) => ({
    params: { slug },
  }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const pageData = PROGRAMS_PAGES[params.slug] || null

  if (!pageData) {
    return { notFound: true }
  }

  return {
    props: { pageData },
  }
}

export default function DynamicProgramPage({ pageData }) {
  return (
    <>
      <Head>
        <title>{pageData.heading}</title>
        <meta name="description" content={pageData.metaDescription || ''} />
      </Head>

      <ProgramPageTemplate pageData={pageData} />
    </>
  )
}

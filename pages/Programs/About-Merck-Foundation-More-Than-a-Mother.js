import Head from 'next/head'
import AboutIntro from '@/component/AboutPage/AboutIntro'
import AboutAmbassadorsList from '@/component/AboutPage/AboutAmbassadorsList'
import AboutImpact from '@/component/AboutPage/AboutImpact'
import AboutVideosGrid from '@/component/AboutPage/AboutVideosGrid'

export default function AboutMoreThanAMotherPage() {
  return (
    <>
      <Head>
        <title>About Merck Foundation More Than A Mother</title>
        <meta
          name="description"
          content="About Merck Foundation More Than A Mother movement, ambassadors, impact, and awareness videos."
        />
      </Head>

      <div className="bg-white">
        <AboutIntro />
        <AboutAmbassadorsList />
        <AboutImpact />
        <AboutVideosGrid />
      </div>
    </>
  )
}

import { Nunito } from 'next/font/google'
import Header from '@/component/header'
import Footer from '@/component/Footer/Footer'
import '@/styles/globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={nunito.className}>
      <Header />
      <main className="min-h-screen bg-white text-[#171717]">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  )
}

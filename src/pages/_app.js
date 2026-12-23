import Head from 'next/head'
import localFont from 'next/font/local'
import { MotionConfig } from 'framer-motion'
import Footer from '@/components/Footer'
import NavBar from '@/components/NavBar'
import '@/styles/globals.css'

const montserrat = localFont({ src: '../fonts/montserrat-latin-wght-normal.woff2', weight: '100 900', variable: '--font-mont' })

export default function App({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion='user'>
      <Head>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <div className={`${montserrat.variable} font-mont bg-light dark:bg-dark w-full min-h-screen`}>
        <NavBar />
        <Component {...pageProps} />
        <Footer />
      </div>
    </MotionConfig>
  )
}

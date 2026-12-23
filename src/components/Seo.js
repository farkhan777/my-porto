import Head from 'next/head'

const site = 'https://my-porto-zeta.vercel.app'

const Seo = ({ title, description, path = '' }) => {
  const full = title ? `${title} | Farkhan Hamzah Firdaus` : 'Farkhan Hamzah Firdaus | Network Engineer & Software Developer'
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${site}${path}`} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`${site}${path}`} />
      <meta property="og:image" content={`${site}/images/og.png`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}

export default Seo

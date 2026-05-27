import '@/styles'
import { Head } from 'minista'
import Header from '@/layouts/Header'
import Content from '@/layouts/Content'
import Footer from '@/layouts/Footer'
import CookieBanner from '@/components/CookieBanner'
import appleTouchIcon from '@/assets/favicons/apple-touch-icon.png'
import favicon32 from '@/assets/favicons/favicon-32x32.png'
import favicon16 from '@/assets/favicons/favicon-16x16.png'
import manifest from '@/assets/favicons/site.webmanifest'
import { personal } from '@/constants/portfolio'

export default (props) => {
  const { children, title } = props

  return (
    <>
      <Head htmlAttributes={{ lang: 'ru' }}>
        <title>
          {personal.name} — {title}
        </title>
        <meta
          name="description"
          content={`Портфолио ${personal.role.toLowerCase()}: ${personal.tagline}`}
        />
        <script src="/src/main.js" type="module" />
        <link rel="apple-touch-icon" sizes="180x180" href={appleTouchIcon} />
        <link rel="icon" type="image/png" sizes="32x32" href={favicon32} />
        <link rel="icon" type="image/png" sizes="16x16" href={favicon16} />
        <link rel="manifest" href={manifest} />
      </Head>
      <Header />
      <Content>{children}</Content>
      <Footer />
      <CookieBanner />
    </>
  )
}

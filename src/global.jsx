import '@/styles'
import { Head } from 'minista'
import Header from '@/layouts/Header'
import Content from '@/layouts/Content'
import Footer from '@/layouts/Footer'
import CookieBanner from '@/components/CookieBanner'
import logoMark from '@/assets/images/logo-mark.svg'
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
        <link rel="icon" type="image/svg+xml" href={logoMark} />
        <link rel="apple-touch-icon" href={logoMark} />
        <link rel="manifest" href={manifest} />
      </Head>
      <Header />
      <Content>{children}</Content>
      <Footer />
      <CookieBanner />
    </>
  )
}

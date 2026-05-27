import './CookieBanner.scss'
import Button from '@/components/Button'
import { cookieBanner } from '@/constants/legal'

export default () => {
  return (
    <div
      className="cookie-banner"
      data-js-cookie-banner=""
      role="dialog"
      aria-label="Уведомление об использовании cookie"
      aria-live="polite"
      hidden
    >
      <div className="cookie-banner__inner container">
        <p className="cookie-banner__text">
          {cookieBanner.text}{' '}
          <a className="cookie-banner__link" href={cookieBanner.privacyHref}>
            {cookieBanner.privacyLabel}
          </a>
        </p>
        <Button
          className="cookie-banner__accept button--primary button--small"
          type="button"
          data-js-cookie-accept=""
        >
          {cookieBanner.acceptLabel}
        </Button>
      </div>
    </div>
  )
}

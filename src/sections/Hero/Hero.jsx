import './Hero.scss'
import Button from '@/components/Button'
import { personal } from '@/constants/portfolio'

export default () => {
  return (
    <section
      className="hero"
      id="hero"
      data-js-scrollspy-section=""
      aria-labelledby="hero-title"
    >
      <div className="hero__inner container">
        <div className="hero__content">
          <p
            className="hero__eyebrow"
            data-js-reveal="instant"
            data-js-reveal-type="fade"
          >
            {personal.role}
          </p>
          <h1
            className="hero__title"
            id="hero-title"
            data-js-reveal="instant"
            data-js-reveal-delay="1"
          >
            {personal.name}
          </h1>
          <p
            className="hero__tagline"
            data-js-reveal="instant"
            data-js-reveal-delay="2"
          >
            {personal.tagline}
          </p>
          <div
            className="hero__actions"
            data-js-reveal="instant"
            data-js-reveal-delay="3"
          >
            <Button className="button--primary" href="/#projects">
              Смотреть проекты
            </Button>
            <Button className="button--outline" href="/#contact">
              Связаться
            </Button>
          </div>
          <dl
            className="hero__stats"
            data-js-reveal="instant"
            data-js-reveal-delay="4"
          >
            {personal.stats.map(({ value, label }, index) => (
              <div className="hero__stat" key={index}>
                <dt className="hero__stat-value">{value}</dt>
                <dd className="hero__stat-label">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div
          className="hero__visual"
          aria-hidden="true"
          data-js-reveal="instant"
          data-js-reveal-type="scale"
          data-js-reveal-delay="2"
        >
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__code">
            <code>
              <span className="hero__code-line">
                <span className="hero__code-keyword">const</span>{' '}
                developer = {'{'}
              </span>
              <span className="hero__code-line">
                &nbsp;&nbsp;stack: [
                <span className="hero__code-string">'HTML'</span>,{' '}
                <span className="hero__code-string">'SCSS'</span>,{' '}
                <span className="hero__code-string">'JS'</span>],
              </span>
              <span className="hero__code-line">
                &nbsp;&nbsp;focus:{' '}
                <span className="hero__code-string">'UI & a11y'</span>
              </span>
              <span className="hero__code-line">{'}'}</span>
            </code>
          </div>
        </div>
      </div>
    </section>
  )
}

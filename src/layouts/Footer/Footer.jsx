import './Footer.scss'
import { personal, socialLinks } from '@/constants/portfolio'
import { legalLinks } from '@/constants/legal'

const currentYear = new Date().getFullYear()

export default () => {
  return (
    <footer className="footer">
      <div className="footer__inner container" data-js-reveal="">
        <div className="footer__brand">
          <p className="footer__name">{personal.name}</p>
          <p className="footer__role">{personal.role}</p>
        </div>
        <nav className="footer__nav" aria-label="Социальные сети">
          <ul className="footer__nav-list">
            {socialLinks.map(({ label, href }, index) => (
              <li className="footer__nav-item" key={index}>
                <a
                  className="footer__nav-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer__legal" aria-label="Правовая информация">
          <ul className="footer__legal-list">
            {legalLinks.map(({ label, href }, index) => (
              <li className="footer__legal-item" key={index}>
                <a className="footer__legal-link" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer__copy">
          © {currentYear} {personal.name}. Пиксели выровнены, баги — в отпуске.
        </p>
      </div>
    </footer>
  )
}

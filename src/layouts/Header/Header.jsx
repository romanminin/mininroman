import './Header.scss'
import Logo from '@/components/Logo'
import Button from '@/components/Button'
import BurgerButton from '@/components/BurgerButton'
import { navItems } from '@/constants/portfolio'

const MenuLinks = (props) => {
  const { linkClassName } = props

  return (
    <>
      {navItems.map(({ label, href }, index) => (
        <li className="header__menu-item" key={index}>
          <a
            className={linkClassName}
            href={href}
            data-js-scrollspy-link=""
            data-js-overlay-menu-link=""
          >
            {label}
          </a>
        </li>
      ))}
    </>
  )
}

export default () => {
  return (
    <header className="header" data-js-overlay-menu="">
      <div className="header__bar container">
        <Logo className="header__logo" />
        <nav
          className="header__menu header__menu--desktop hidden-tablet"
          aria-label="Основная навигация"
        >
          <ul className="header__menu-list">
            <MenuLinks linkClassName="header__menu-link" />
          </ul>
        </nav>
        <Button
          className="header__cta button--primary button--small hidden-tablet"
          href="/#contact"
        >
          Нанять
        </Button>
        <BurgerButton
          className="header__burger-button visible-tablet"
          extraAttrs={{
            'data-js-overlay-menu-burger-button': '',
            'aria-expanded': 'false',
            'aria-controls': 'header-overlay-menu',
          }}
        />
      </div>
      <div
        id="header-overlay-menu"
        className="header__overlay visible-tablet"
        data-js-overlay-menu-dialog=""
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        aria-hidden="true"
      >
        <nav className="header__menu header__menu--mobile" aria-label="Меню">
          <ul className="header__menu-list">
            <MenuLinks linkClassName="header__menu-link header__menu-link--mobile" />
          </ul>
        </nav>
        <Button
          className="header__cta button--primary"
          href="/#contact"
          data-js-overlay-menu-link=""
        >
          Нанять
        </Button>
      </div>
    </header>
  )
}

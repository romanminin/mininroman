import './Logo.scss'
import clsx from 'clsx'
import logoMark from '@/assets/images/logo-mark.svg'

export default (props) => {
  const { className } = props

  return (
    <a
      className={clsx('logo', className)}
      href="/#hero"
      title="На главную"
      aria-label="Roman Minin — на главную"
    >
      <img
        className="logo__image"
        src={logoMark}
        alt=""
        width={40}
        height={40}
        loading="eager"
      />
      <span className="logo__text">Roman Minin</span>
    </a>
  )
}

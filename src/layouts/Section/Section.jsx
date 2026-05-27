import './Section.scss'
import clsx from 'clsx'

export default (props) => {
  const {
    className,
    title,
    titleId,
    description,
    children,
    id,
    extraAttrs = {},
  } = props

  return (
    <section
      className={clsx('section', 'container', className)}
      aria-labelledby={titleId}
      id={id}
      {...extraAttrs}
    >
      <header className="section__header" data-js-reveal="">
        <h2 className="section__title h2" id={titleId}>
          {title}
        </h2>
        {description && (
          <p className="section__description" data-js-reveal="" data-js-reveal-delay="1">
            {description}
          </p>
        )}
      </header>
      <div className="section__body" data-js-reveal="" data-js-reveal-delay="2">
        {children}
      </div>
    </section>
  )
}

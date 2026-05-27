import './LegalPage.scss'
import Button from '@/components/Button'
import { legalMeta } from '@/constants/legal'

export default (props) => {
  const { title, sections, children } = props

  return (
    <article className="legal-page container">
      <header className="legal-page__header" data-js-reveal="">
        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__updated">
          Редакция от {legalMeta.updatedAt}
        </p>
        <p className="legal-page__operator">
          Оператор: {legalMeta.operatorName} ·{' '}
          <a href={`mailto:${legalMeta.email}`}>{legalMeta.email}</a>
        </p>
      </header>
      <div className="legal-page__body">
        {sections.map((section, index) => (
          <section
            className="legal-page__section"
            key={index}
            data-js-reveal=""
          >
            <h2 className="legal-page__section-title">{section.title}</h2>
            {section.paragraphs?.map((paragraph, paragraphIndex) => (
              <p className="legal-page__text" key={paragraphIndex}>
                {paragraph}
              </p>
            ))}
            {section.list && (
              <ul className="legal-page__list">
                {section.list.map((item, itemIndex) => (
                  <li className="legal-page__list-item" key={itemIndex}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {section.paragraphsAfter?.map((paragraph, paragraphIndex) => (
              <p className="legal-page__text" key={`after-${paragraphIndex}`}>
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        {children}
      </div>
      <footer className="legal-page__footer" data-js-reveal="">
        <Button className="button--outline" href="/">
          На главную
        </Button>
        <Button className="button--ghost" href="/#contact">
          Форма обратной связи
        </Button>
      </footer>
    </article>
  )
}

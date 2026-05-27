import './ProjectCase.scss'
import Tag from '@/components/Tag'
import Button from '@/components/Button'

export default (props) => {
  const { project } = props

  if (!project) {
    return null
  }

  const {
    slug,
    title,
    year,
    role,
    duration,
    tags,
    overview,
    tasks,
    results,
    liveUrl,
    repoUrl,
  } = project

  const previewImages = {
    dreamkont: '/images/dreamkont-hero.png',
    helpmycar: '/images/helpmycar-hero.png',
    blackpanthers: '/images/blackpanthers-hero.png',
  }
  const previewImageSrc = previewImages[slug] ?? null

  return (
    <article className="project-case" aria-labelledby="project-case-title">
      <header className="project-case__hero">
        <nav
          className="project-case__breadcrumbs"
          aria-label="Хлебные крошки"
          data-js-reveal=""
          data-js-reveal-type="fade"
        >
          <ol className="project-case__breadcrumbs-list">
            <li className="project-case__breadcrumbs-item">
              <a className="project-case__breadcrumbs-link" href="/">
                Главная
              </a>
            </li>
            <li className="project-case__breadcrumbs-item">
              <a className="project-case__breadcrumbs-link" href="/#projects">
                Проекты
              </a>
            </li>
            <li
              className="project-case__breadcrumbs-item"
              aria-current="page"
            >
              {title}
            </li>
          </ol>
        </nav>
        <div
          className="project-case__hero-visual"
          aria-hidden="true"
          data-js-reveal=""
          data-js-reveal-type="scale"
        >
          {previewImageSrc && (
            <img
              className="project-case__hero-image"
              src={previewImageSrc}
              alt=""
            />
          )}
          <span className="project-case__hero-glow" />
        </div>
        <div className="project-case__hero-body" data-js-reveal="" data-js-reveal-delay="1">
          <time className="project-case__year" dateTime={year}>
            {year}
          </time>
          <h1 className="project-case__title" id="project-case-title">
            {title}
          </h1>
          <ul className="project-case__meta">
            <li className="project-case__meta-item">
              <span className="project-case__meta-label">Роль</span>
              <span className="project-case__meta-value">{role}</span>
            </li>
            <li className="project-case__meta-item">
              <span className="project-case__meta-label">Срок</span>
              <span className="project-case__meta-value">{duration}</span>
            </li>
          </ul>
          <ul className="project-case__tags">
            {tags.map((tag, index) => (
              <li className="project-case__tag-item" key={index}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
          <div className="project-case__actions">
            {liveUrl && (
              <Button
                className="button--primary"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Открыть сайт
              </Button>
            )}
            {repoUrl && (
              <Button
                className="button--outline"
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Репозиторий
              </Button>
            )}
            <Button className="button--ghost" href="/#projects">
              ← Все проекты
            </Button>
          </div>
        </div>
      </header>
      <div className="project-case__content" data-js-reveal-group="">
        <section className="project-case__block" data-js-reveal="">
          <h2 className="project-case__heading">О проекте</h2>
          <p className="project-case__text">{overview}</p>
        </section>
        <section className="project-case__block" data-js-reveal="">
          <h2 className="project-case__heading">Задачи</h2>
          <ul className="project-case__list">
            {tasks.map((task, index) => (
              <li className="project-case__list-item" key={index}>
                {task}
              </li>
            ))}
          </ul>
        </section>
        <section className="project-case__block" data-js-reveal="">
          <h2 className="project-case__heading">Результаты</h2>
          <ul className="project-case__list project-case__list--results">
            {results.map((result, index) => (
              <li className="project-case__list-item" key={index}>
                {result}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <footer className="project-case__footer" data-js-reveal="">
        <p className="project-case__footer-text">
          Интересен похожий проект? Напишите — обсудим задачу.
        </p>
        <Button className="button--primary" href="/#contact">
          Связаться
        </Button>
      </footer>
    </article>
  )
}

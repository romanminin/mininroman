import './ProjectCard.scss'
import clsx from 'clsx'
import Tag from '@/components/Tag'
import Button from '@/components/Button'

export default (props) => {
  const { className, slug, title, description, tags, href, year } = props

  const previewImages = {
    dreamkont: '/images/dreamkont-hero.png',
    helpmycar: '/images/helpmycar-hero.png',
    blackpanthers: '/images/blackpanthers-hero.png',
  }
  const previewImageSrc = previewImages[slug] ?? null

  return (
    <article className={clsx('project-card', className)}>
      <div className="project-card__visual" aria-hidden="true">
        {previewImageSrc && (
          <img className="project-card__visual-image" src={previewImageSrc} alt="" />
        )}
        <span className="project-card__visual-glow" />
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <time className="project-card__year" dateTime={year}>
            {year}
          </time>
        </div>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>
        <ul className="project-card__tags">
          {tags.map((tag, index) => (
            <li className="project-card__tag-item" key={index}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <Button
          className="project-card__link button--ghost button--small"
          href={href}
        >
          Смотреть проект →
        </Button>
      </div>
    </article>
  )
}

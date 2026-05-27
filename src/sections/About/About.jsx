import './About.scss'
import Section from '@/layouts/Section'
import { personal } from '@/constants/portfolio'

export default () => {
  return (
    <Section
      className="about"
      title="Обо мне"
      titleId="about-title"
      description="Кратко о подходе и опыте"
      id="about"
      extraAttrs={{ 'data-js-scrollspy-section': '' }}
    >
      <div className="about__grid">
        <div
          className="about__visual"
          data-js-reveal=""
          data-js-reveal-type="scale"
        >
          <div className="about__avatar">
            <img
              className="about__avatar-image"
              src="/images/myphoto.png"
              alt={`Фото: ${personal.name}`}
              width={280}
              height={280}
              loading="lazy"
            />
          </div>
        </div>
        <div className="about__content" data-js-reveal="" data-js-reveal-type="right">
          <p>
            Я frontend-разработчик с фокусом на качественную вёрстку, понятную
            архитектуру стилей и доступные интерфейсы. Люблю, когда код легко
            читается командой и живёт долго без «костылей».
          </p>
          <p>
            В проектах использую BEM, SCSS-модули по смыслу, семантический HTML
            и современный JavaScript без лишней магии. Умею работать с
            дизайн-системами в Figma и доводить макеты до пиксель-перфект на
            ключевых брейкпоинтах.
          </p>
          <ul className="about__facts" data-js-reveal-group="">
            <li className="about__fact" data-js-reveal="">
              <span className="about__fact-label">Локация</span>
              <span className="about__fact-value">{personal.location}</span>
            </li>
            <li className="about__fact" data-js-reveal="">
              <span className="about__fact-label">Почта</span>
              <a className="about__fact-value" href={`mailto:${personal.email}`}>
                {personal.email}
              </a>
            </li>
            <li className="about__fact" data-js-reveal="">
              <span className="about__fact-label">Фокус</span>
              <span className="about__fact-value">
                UI, адаптив, производительность
              </span>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

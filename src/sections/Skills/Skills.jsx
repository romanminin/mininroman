import './Skills.scss'
import Section from '@/layouts/Section'
import Tag from '@/components/Tag'
import { skills } from '@/constants/portfolio'

export default () => {
  return (
    <Section
      className="skills"
      title="Навыки"
      titleId="skills-title"
      description="Стек и подход к разработке"
      id="skills"
      extraAttrs={{ 'data-js-scrollspy-section': '' }}
    >
      <ul className="skills__list" data-js-reveal-group="">
        {skills.map(({ title, description, tags }, index) => (
          <li className="skills__item" key={index} data-js-reveal="">
            <article className="skills__card">
              <h3 className="skills__card-title">{title}</h3>
              <p className="skills__card-description">{description}</p>
              <ul className="skills__card-tags">
                {tags.map((tag, tagIndex) => (
                  <li className="skills__card-tag" key={tagIndex}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}

import './Projects.scss'
import Section from '@/layouts/Section'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/constants/portfolio'

export default () => {
  return (
    <Section
      className="projects"
      title="Проекты"
      titleId="projects-title"
      description="Избранные работы и pet-проекты"
      id="projects"
      extraAttrs={{ 'data-js-scrollspy-section': '' }}
    >
      <ul className="projects__list" data-js-reveal-group="">
        {projects.map((project) => (
          <li className="projects__item" key={project.slug} data-js-reveal="">
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

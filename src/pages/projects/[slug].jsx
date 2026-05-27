import ProjectCase from '@/layouts/ProjectCase'
import { projects } from '@/constants/portfolio'

export const getStaticData = () =>
  projects.map((project) => ({
    paths: { slug: project.slug },
    props: {
      project,
      title: project.title,
    },
  }))

export default (props) => {
  const { project } = props

  return (
    <div className="container project-page">
      <ProjectCase project={project} />
    </div>
  )
}

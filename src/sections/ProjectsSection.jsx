import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/portfolioData'

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <SectionTitle eyebrow="Projects" title="Selected works with futuristic edge" description="Koleksi karya yang menonjolkan presisi visual, performance, dan storytelling interaktif." />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection

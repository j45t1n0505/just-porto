import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -8, scale: 1.02, rotateX: 4, rotateY: -4 }}
    >
      <div className="project-visual" style={{ background: project.accent }}>
        <div className="project-orb" />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          <a href={project.github} className="ghost-link" aria-label={`Open ${project.title} on GitHub`}>
            <FiGithub /> GitHub
          </a>
          <a href={project.demo} className="ghost-link" aria-label={`Open live demo for ${project.title}`}>
            <FiArrowUpRight /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard

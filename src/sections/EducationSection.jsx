import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { educationTimeline } from '../data/portfolioData'
import { FiBookOpen } from 'react-icons/fi'

function EducationSection() {
  return (
    <section className="education-section" id="education">
      <SectionTitle eyebrow="Education" title="Learning path with purpose" description="Fondasi teknologi dan desain yang terus dibangun dengan disiplin dan rasa ingin tahu." />

      <div className="timeline-card">
        {educationTimeline.map((item, index) => (
          <motion.div key={item.school} className="timeline-item" initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            <div className="timeline-badge"><FiBookOpen /></div>
            <div className="timeline-content">
              <p className="timeline-period">{item.period}</p>
              <h3>{item.school}</h3>
              <p className="timeline-role">{item.role}</p>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default EducationSection

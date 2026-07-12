import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { skillGroups } from '../data/portfolioData'
import { FiAward, FiBriefcase, FiZap } from 'react-icons/fi'

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <SectionTitle eyebrow="About" title="Crafting premium digital experiences" description="Saya menciptakan antarmuka yang terasa futuristik, cepat, dan penuh karakter tanpa mengorbankan kualitas." />

      <div className="about-grid">
        <motion.div className="profile-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
          <div className="avatar" aria-label="Profile placeholder" />
          <div className="profile-content">
            <h3>Justine Khalid</h3>
            <p className="role">Web Developer</p>
            <p>Berfokus pada pengalaman digital modern, performa tinggi, dan desain yang terasa premium dan futuristik.</p>
            <div className="facts-grid">
              <div><FiAward /> <strong>4+</strong> Years</div>
              <div><FiBriefcase /> <strong>24+</strong> Projects</div>
              <div><FiZap /> <strong>100%</strong> Passion</div>
            </div>
          </div>
        </motion.div>

        <motion.div className="skills-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-meta">
                        <div className="skill-name">
                          <Icon />
                          <span>{skill.name}</span>
                        </div>
                        <span>{skill.value}%</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${skill.value}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection

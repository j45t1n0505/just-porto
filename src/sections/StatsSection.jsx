import { motion } from 'framer-motion'
import { stats } from '../data/portfolioData'

function StatsSection() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div key={stat.label} className="stat-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08 }}>
            <h3>{stat.value}{stat.suffix}</h3>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default StatsSection

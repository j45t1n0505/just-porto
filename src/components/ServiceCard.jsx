import { motion } from 'framer-motion'

function ServiceCard({ service, index }) {
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <div className="service-icon" aria-hidden="true" />
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </motion.article>
  )
}

export default ServiceCard

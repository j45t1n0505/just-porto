import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { testimonials } from '../data/portfolioData'

function TestimonialsSection() {
  return (
    <section className="testimonials-section" id="testimonials">
      <SectionTitle eyebrow="Testimonials" title="Trusted by visionaries" description="Masukan dari klien dan kolaborator yang menghargai kualitas visual dan pengalaman yang dibangun." />

      <div className="testimonial-row">
        {testimonials.map((item, index) => (
          <motion.article key={item.name} className="testimonial-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
            <p>“{item.quote}”</p>
            <div>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection

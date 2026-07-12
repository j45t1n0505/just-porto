import { motion } from 'framer-motion'
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import SectionTitle from '../components/SectionTitle'

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <SectionTitle eyebrow="Contact" title="Let’s build something iconic" description="Siap untuk proyek yang terasa premium, modern, dan memukau." />

      <div className="contact-grid">
        <motion.form className="contact-form" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
          <label>
            <span>Name</span>
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="5" placeholder="Tell me about your vision" required />
          </label>
          <button type="submit" className="primary-btn wide">Send Message</button>
        </motion.form>

        <motion.div className="contact-side" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
          <div className="social-list">
            <a href="https://github.com" aria-label="GitHub"><FiGithub /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FiInstagram /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="mailto:justine@example.com" aria-label="Email"><FiMail /></a>
          </div>
          <p>Hubungi saya untuk kolaborasi, konsultasi, atau proyek yang ingin dibuat menjadi sangat spesial.</p>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection

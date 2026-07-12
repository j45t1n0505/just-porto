import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiChevronDown } from 'react-icons/fi'
import { heroPhrases } from '../data/portfolioData'

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">INTELECT • PROFESIONAL • ELEGANT</p>
          <h1>Justine Khalid</h1>
          <div className="typing-row" aria-label="Professional roles">
            <span className="typing-prefix">I am a</span>
            <span className="typing-text">{heroPhrases[0]}</span>
          </div>
          <p className="hero-description">
            Saya adalah seorang Web Developer yang berfokus pada pembuatan website modern, interaktif, responsif, dan berperforma tinggi.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="primary-btn">
              <FiMail /> Contact Me
            </a>
            <a href="#" className="secondary-btn">
              <FiDownload /> Download CV
            </a>
          </div>
          <div className="hero-badges">
            <span>React</span>
            <span>Vite</span>
            <span>Framer Motion</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}justine.jpg`}
            alt="Justine Khalid"
            className="hero-photo"
            loading="eager"
          />
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span>Scroll</span>
        <FiChevronDown />
      </motion.div>
    </section>
  )
}

export default HeroSection

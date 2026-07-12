import { useEffect, useMemo, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import './App.css'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProjectsSection from './sections/ProjectsSection'
import EducationSection from './sections/EducationSection'
import ServicesSection from './sections/ServicesSection'
import StatsSection from './sections/StatsSection'
import TestimonialsSection from './sections/TestimonialsSection'
import ContactSection from './sections/ContactSection'
import useCursorGlow from './hooks/useCursorGlow'

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })
  const [isLoaded, setIsLoaded] = useState(false)
  const cursor = useCursorGlow()

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 700)
    return () => window.clearTimeout(timer)
  }, [])

  const cursorStyle = useMemo(() => ({
    left: cursor.x,
    top: cursor.y,
  }), [cursor.x, cursor.y])

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="cursor-glow" style={cursorStyle} />

      {!isLoaded ? (
        <div className="loader-screen" aria-label="Loading portfolio">
          <div className="loader-ring" />
          <p>Initializing experience...</p>
        </div>
      ) : null}

      <header className="site-header">
        <a className="brand" href="#home">Justine<span>_</span></a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <ProjectsSection />
        <EducationSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <p>Designed with ❤️ by Justine Khalid</p>
      </footer>
    </div>
  )
}

export default App

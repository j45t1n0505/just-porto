import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/portfolioData'

function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <SectionTitle eyebrow="Services" title="Solutions designed to feel elite" description="Layanan yang menggabungkan teknologi modern, estetika premium, dan pengalaman yang terasa natural." />

      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ServicesSection

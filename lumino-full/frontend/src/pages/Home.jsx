import { motion } from 'framer-motion'
import HeroSection        from '../components/HeroSection'
import MarqueeStrip       from '../components/MarqueeStrip'
import ServicesSection    from '../components/ServicesSection'
import AboutSection       from '../components/AboutSection'
import PortfolioSection   from '../components/PortfolioSection'
import ProcessSection     from '../components/ProcessSection'
import TestimonialsSection from '../components/TestimonialsSection'
import ContactSection     from '../components/ContactSection'
import Footer             from '../components/Footer'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <MarqueeStrip />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </motion.main>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { services } from '../data/content'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

/* Service Icons */
const icons = {
  packaging: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
    </svg>
  ),
  signage: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  ),
  cards: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
      <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
    </svg>
  ),
  large: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
      <rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="8.5" cy="8.5" r="1.5"/>
      <path d="M21 15l-5-5L5 21"/>
    </svg>
  ),
}

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.65, ease: [0.22,1,0.36,1] }}
      data-hover
      className="group relative bg-surface border border-white/[0.07] rounded-xl p-8 overflow-hidden
        transition-all duration-300 hover:bg-s2 hover:border-white/[0.14] hover:-translate-y-1
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
    >
      {/* Top gradient line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-xl opacity-0 group-hover:opacity-100
        transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }} />

      {/* Number */}
      <span className="absolute top-5 right-6 font-mono text-[0.52rem] tracking-widest text-dim">
        {service.id}
      </span>

      {/* Icon */}
      <div className="mb-6 w-11 h-11 rounded-lg flex items-center justify-center
        border border-white/[0.08] transition-all duration-300 group-hover:border-white/20"
        style={{ color: service.color, background: `${service.color}14` }}>
        {icons[service.icon]}
      </div>

      {/* Name */}
      <h3 className="font-syne font-bold text-[1.18rem] text-white leading-snug mb-3 whitespace-pre-line">
        {service.name}
      </h3>

      {/* Desc */}
      <p className="text-muted text-[0.8rem] leading-relaxed mb-6 font-light">{service.desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map(tag => (
          <span key={tag}
            className="text-[0.6rem] font-mono tracking-wide text-muted border border-white/[0.08]
              px-2.5 py-1 rounded-md transition-all duration-200 group-hover:border-white/[0.16]
              group-hover:text-white/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-bg2 py-24 md:py-36 px-6 md:px-12 lg:px-20">
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1fr_2.2fr] gap-16 items-start">

        {/* Left: header */}
        <div className="lg:sticky lg:top-28">
          <SectionReveal>
            <SectionLabel num="01">What We Offer</SectionLabel>
            <h2 className="font-syne font-bold text-[clamp(2rem,3.5vw,2.9rem)] text-white
              leading-tight tracking-tight mb-5">
              Craft in Every <span className="text-gradient">Format</span>
            </h2>
            <div className="w-10 h-[2px] rounded-full bg-grad-btn mb-6" />
            <p className="text-muted text-[0.85rem] leading-relaxed font-light max-w-sm mb-8">
              From the intimate texture of a premium business card to the commanding presence of a city-scale banner — we master every medium.
            </p>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior:'smooth' }) }}
              className="inline-flex items-center gap-2 bg-grad-btn text-white text-[0.8rem] font-medium
                px-6 py-3 rounded-lg shadow-glow hover:opacity-90 hover:-translate-y-px
                transition-all duration-200 no-underline"
            >
              Request a Quote
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </SectionReveal>
        </div>

        {/* Right: cards grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { process } from '../data/content'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

const stepColors = ['#4F8EF7', '#7B5CF0', '#3ECFA0', '#F07B3F']

function ProcessCard({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22,1,0.36,1] }}
      data-hover
      className="group relative bg-surface border border-white/[0.07] rounded-xl p-7 overflow-hidden
        transition-all duration-300 hover:bg-s2 hover:border-white/[0.15] hover:-translate-y-1"
    >
      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-xl scale-x-0 group-hover:scale-x-100
        transition-transform duration-500 origin-left"
        style={{ background: stepColors[index] }} />

      {/* Big number bg */}
      <div className="absolute top-4 right-5 font-syne font-black text-[4.5rem] leading-none
        select-none pointer-events-none transition-colors duration-300"
        style={{ color: 'rgba(255,255,255,0.03)' }}>
        {step.num}
      </div>

      {/* Small num badge */}
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg mb-5
        text-[0.65rem] font-mono font-medium border border-white/[0.1]"
        style={{ color: stepColors[index], background: `${stepColors[index]}14` }}>
        {step.num}
      </div>

      <h3 className="font-syne font-bold text-[1.1rem] text-white mb-3">{step.title}</h3>
      <p className="text-muted text-[0.8rem] leading-relaxed font-light">{step.desc}</p>
    </motion.div>
  )
}

export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-bg py-24 md:py-36 px-6 md:px-12 lg:px-20">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <SectionReveal className="max-w-xl mb-14">
          <SectionLabel num="04">How We Work</SectionLabel>
          <h2 className="font-syne font-bold text-[clamp(2rem,3.5vw,2.9rem)] text-white
            leading-tight tracking-tight">
            The <span className="text-gradient">Lumino</span> Process
          </h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.map((step, i) => (
            <ProcessCard key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

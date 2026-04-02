import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '../data/content'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [])

  const cur = testimonials[idx]

  return (
    <section id="testimonials"
      className="relative bg-bg2 py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      {/* Glow blob centre */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px]
        rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(79,142,247,0.07) 0%, transparent 70%)' }} />

      <div className="relative max-w-3xl mx-auto text-center">
        <SectionReveal>
          <SectionLabel num="05">What Clients Say</SectionLabel>
        </SectionReveal>

        {/* Large quote mark */}
        <div className="font-syne font-black text-[6rem] leading-none text-white/[0.04]
          select-none pointer-events-none -mb-6">"</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
          >
            <blockquote className="font-syne font-semibold text-[clamp(1.1rem,2.2vw,1.55rem)]
              text-white/85 leading-snug tracking-tight mb-8">
              "{cur.quote}"
            </blockquote>
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-accent">
                {cur.author}
              </span>
              <span className="font-sans text-[0.72rem] text-muted">{cur.role}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              data-hover
              className={`rounded-full border-none transition-all duration-300
                ${i === idx
                  ? 'w-6 h-2 bg-accent'
                  : 'w-2 h-2 bg-white/15 hover:bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

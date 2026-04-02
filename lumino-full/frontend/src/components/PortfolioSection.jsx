import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { portfolio } from '../data/content'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

const CATS = ['All', 'Packaging', 'Signage', 'Stationery', 'Large Format']
const CAT_KEYS = { All: 'all', Packaging: 'packaging', Signage: 'signage', Stationery: 'stationery', 'Large Format': 'large' }

/* Abstract SVG per item */
const geoPatterns = [
  // concentric squares
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    <rect x="20" y="20" width="120" height="120" stroke="rgba(79,142,247,0.25)" strokeWidth="0.6"/>
    <rect x="40" y="40" width="80" height="80" stroke="rgba(79,142,247,0.18)" strokeWidth="0.6" transform="rotate(10 80 80)"/>
    <rect x="60" y="60" width="40" height="40" stroke="rgba(79,142,247,0.35)" strokeWidth="0.6" transform="rotate(25 80 80)"/>
    <circle cx="80" cy="80" r="4" fill="rgba(79,142,247,0.7)"/>
  </svg>,
  // lines grid
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    {[30,50,70,90,110,130].map(x => <line key={x} x1={x} y1="20" x2={x} y2="140" stroke="rgba(123,92,240,0.2)" strokeWidth="0.6"/>)}
    {[30,50,70,90,110,130].map(y => <line key={y} x1="20" y1={y} x2="140" y2={y} stroke="rgba(123,92,240,0.2)" strokeWidth="0.6"/>)}
    <rect x="55" y="55" width="50" height="50" stroke="rgba(123,92,240,0.5)" strokeWidth="0.8"/>
  </svg>,
  // triangles
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    <polygon points="80,20 140,130 20,130" stroke="rgba(62,207,160,0.3)" strokeWidth="0.7"/>
    <polygon points="80,44 120,120 40,120" stroke="rgba(62,207,160,0.22)" strokeWidth="0.7"/>
    <polygon points="80,68 100,110 60,110" stroke="rgba(62,207,160,0.45)" strokeWidth="0.7"/>
    <circle cx="80" cy="84" r="3" fill="rgba(62,207,160,0.6)"/>
  </svg>,
  // concentric circles
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    <circle cx="80" cy="80" r="60" stroke="rgba(240,123,63,0.15)" strokeWidth="0.6"/>
    <circle cx="80" cy="80" r="42" stroke="rgba(240,123,63,0.22)" strokeWidth="0.6"/>
    <circle cx="80" cy="80" r="24" stroke="rgba(240,123,63,0.35)" strokeWidth="0.6"/>
    <circle cx="80" cy="80" r="4" fill="rgba(240,123,63,0.7)"/>
    <line x1="20" y1="80" x2="140" y2="80" stroke="rgba(240,123,63,0.1)" strokeWidth="0.5"/>
    <line x1="80" y1="20" x2="80" y2="140" stroke="rgba(240,123,63,0.1)" strokeWidth="0.5"/>
  </svg>,
  // diamonds
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    <path d="M80 20 L140 80 L80 140 L20 80 Z" stroke="rgba(79,142,247,0.2)" strokeWidth="0.7"/>
    <path d="M80 44 L116 80 L80 116 L44 80 Z" stroke="rgba(79,142,247,0.3)" strokeWidth="0.7"/>
    <path d="M80 62 L98 80 L80 98 L62 80 Z" stroke="rgba(79,142,247,0.5)" strokeWidth="0.7"/>
    <circle cx="80" cy="80" r="4" fill="rgba(79,142,247,0.6)"/>
  </svg>,
  // cross/plus
  <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
    <line x1="80" y1="20" x2="80" y2="140" stroke="rgba(123,92,240,0.25)" strokeWidth="0.7"/>
    <line x1="20" y1="80" x2="140" y2="80" stroke="rgba(123,92,240,0.25)" strokeWidth="0.7"/>
    <line x1="36" y1="36" x2="124" y2="124" stroke="rgba(123,92,240,0.12)" strokeWidth="0.7"/>
    <line x1="124" y1="36" x2="36" y2="124" stroke="rgba(123,92,240,0.12)" strokeWidth="0.7"/>
    <rect x="56" y="56" width="48" height="48" stroke="rgba(123,92,240,0.4)" strokeWidth="0.7"/>
    <circle cx="80" cy="80" r="5" fill="rgba(123,92,240,0.5)"/>
  </svg>,
]

const catLabels = { packaging: 'Packaging', signage: 'Signage', stationery: 'Stationery', large: 'Large Format' }

function PortfolioCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const isLarge = item.span === 'lg'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22,1,0.36,1] }}
      data-hover
      className={`group relative overflow-hidden rounded-xl border border-white/[0.07]
        cursor-none transition-all duration-300 hover:border-white/20
        ${isLarge ? 'row-span-2' : ''}`}
    >
      {/* Background */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        style={{ background: item.color }}>
        <div className="absolute inset-0 flex items-center justify-center opacity-60">
          {geoPatterns[item.id - 1]}
        </div>
      </div>

      {/* Spacer to set height */}
      <div className={isLarge ? 'pt-[110%]' : 'pt-[72%]'} />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/70
        transition-all duration-400 flex items-end p-5">
        <motion.div
          className="opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0
            transition-all duration-300"
        >
          <p className="font-syne font-semibold text-white text-base leading-snug mb-1">
            {item.title}
          </p>
          <span className="font-mono text-[0.58rem] tracking-widest uppercase text-accent">
            {catLabels[item.cat]}
          </span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function PortfolioSection() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? portfolio
    : portfolio.filter(p => p.cat === CAT_KEYS[active])

  return (
    <section id="portfolio" className="relative bg-bg2 py-24 md:py-36 px-6 md:px-12 lg:px-20">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <SectionReveal>
            <SectionLabel num="03">Selected Works</SectionLabel>
            <h2 className="font-syne font-bold text-[clamp(2rem,3.5vw,2.9rem)] text-white
              leading-tight tracking-tight">
              Our <span className="text-gradient">Portfolio</span>
            </h2>
          </SectionReveal>

          {/* Filters */}
          <SectionReveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {CATS.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  data-hover
                  className={`font-mono text-[0.6rem] tracking-wide uppercase px-4 py-2 rounded-lg
                    border transition-all duration-200
                    ${active === cat
                      ? 'bg-accent/15 border-accent/40 text-accent'
                      : 'bg-transparent border-white/[0.08] text-muted hover:border-white/20 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-auto gap-4"
            style={{ gridAutoRows: 'minmax(160px, auto)' }}
          >
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className={
                  active === 'All'
                    ? i === 0
                      ? 'lg:col-span-7 lg:row-span-2'
                      : i < 3
                        ? 'lg:col-span-5'
                        : 'lg:col-span-4'
                    : 'lg:col-span-4'
                }
              >
                <PortfolioCard item={item} index={i} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

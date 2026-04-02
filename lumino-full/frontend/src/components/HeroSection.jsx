import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { stats } from '../data/content'
import useCountUp from '../hooks/useCountUp'

/* ── SVG Icons ── */
const IconPackaging = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
    <path d="M3 9l9-6 9 6v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9z"/><path d="M9 22V12h6v10"/>
  </svg>
)
const IconSignage = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 014 0v2"/><line x1="12" y1="12" x2="12" y2="16"/>
  </svg>
)
const IconCards = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
    <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
  </svg>
)

function StatCounter({ num, suffix, label, started }) {
  const val = useCountUp(started ? parseInt(num) : 0, 1800)
  return (
    <div className="flex-1 px-5 py-5 border-r border-white/[0.07] last:border-r-0">
      <div className="font-syne font-bold text-2xl text-white leading-none mb-1">
        {val}{suffix}
      </div>
      <div className="font-mono text-[0.52rem] tracking-widest uppercase text-dim">{label}</div>
    </div>
  )
}

/* ── Orbit visualisation ── */
function OrbitVisual() {
  return (
    <div className="relative w-[340px] h-[340px] lg:w-[400px] lg:h-[400px]">
      {/* Rings */}
      {[340, 240, 140].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/[0.08]"
          style={{
            width: size, height: size,
            top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            animation: `orbitSpin ${28 - i * 8}s linear infinite ${i % 2 === 1 ? 'reverse' : ''}`,
            borderColor: i === 1 ? 'rgba(123,92,240,0.12)' : 'rgba(79,142,247,0.1)',
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              width: i === 2 ? 6 : 8, height: i === 2 ? 6 : 8,
              top: i === 2 ? -3 : -4, left: '50%', marginLeft: i === 2 ? -3 : -4,
              background: i === 0 ? '#4F8EF7' : i === 1 ? '#7B5CF0' : '#3ECFA0',
              boxShadow: `0 0 12px ${i === 0 ? '#4F8EF7' : i === 1 ? '#7B5CF0' : '#3ECFA0'}`,
            }}
          />
        </div>
      ))}

      {/* Centre badge */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-[72px] h-[72px] rounded-2xl bg-surface border border-white/10 flex items-center justify-center
        shadow-[0_0_40px_rgba(79,142,247,0.15)] z-10">
        <span className="font-syne font-bold text-[0.65rem] tracking-widest text-white">PRESS</span>
      </div>

      {/* Floating chips */}
      {[
        { label: 'Offset Print', icon: <IconPackaging />, color: '#4F8EF7', top: '6%',  right: '-8%',  delay: '0s' },
        { label: 'Large Format', icon: <IconSignage />,   color: '#7B5CF0', bottom:'18%',left: '-10%', delay: '1.2s' },
        { label: 'Premium Cards',icon: <IconCards />,     color: '#3ECFA0', bottom:'4%', right: '-4%', delay: '0.6s' },
      ].map(({ label, icon, color, top, bottom, left, right, delay }) => (
        <div
          key={label}
          className="absolute flex items-center gap-2 bg-surface border border-white/10 rounded-lg px-3 py-2
            text-[0.7rem] text-white/80 shadow-card backdrop-blur-md z-20"
          style={{ top, bottom, left, right, animation: `floatY 5s ease-in-out infinite`, animationDelay: delay }}
        >
          <span style={{ color }}>{icon}</span>
          {label}
        </div>
      ))}

      {/* Glow blobs */}
      <div className="absolute inset-0 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(79,142,247,0.08) 0%, transparent 65%)' }} />
    </div>
  )
}

export default function HeroSection() {
  const statsStarted = useRef(false)
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const orbitY = useTransform(scrollY, [0, 600], [0, 60])

  // Start counter after loader (~2.4s)
  useEffect(() => {
    const t = setTimeout(() => { statsStarted.current = true }, 2600)
    return () => clearTimeout(t)
  }, [])

  const titleVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 2.6 } },
  }
  const wordVariant = {
    hidden: { opacity: 0, y: 36 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22,1,0.36,1] } },
  }

  return (
    <section id="hero" ref={heroRef}
      className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-bg">

      {/* BG layers */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 15% 45%, rgba(79,142,247,0.1) 0%, transparent 55%)' }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 85% 65%, rgba(123,92,240,0.08) 0%, transparent 55%)' }} />

      {/* LEFT */}
      <div className="relative z-10 flex flex-col justify-center
        px-6 md:px-12 lg:px-16 pt-32 pb-16 lg:py-0">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.6, duration: 0.6 }}
          className="flex items-center gap-3 mb-7"
        >
          <span className="font-mono text-[0.58rem] text-dim tracking-widest">{'// 01'}</span>
          <span className="w-5 h-[1px] bg-accent/40" />
          <span className="font-mono text-[0.6rem] tracking-[0.22em] uppercase text-accent">
            Dubai's Premier Print House
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="show"
          className="font-syne font-extrabold leading-[1.04] tracking-tight mb-7
            text-[clamp(2.8rem,5.5vw,5rem)]"
        >
          {['Where', 'Ink Meets', 'Artistry'].map((word, i) => (
            <motion.span key={i} variants={wordVariant} className="block text-white">
              {i === 1
                ? <><span className="text-gradient">{word.split(' ')[0]}</span>{' '}{word.split(' ')[1]}</>
                : word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.7 }}
          className="text-muted text-[0.9rem] leading-relaxed max-w-[420px] mb-10 font-light"
        >
          Crafting extraordinary print experiences for the world's most discerning brands — from intimate stationery to monumental signage, every piece bearing the mark of precision.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.25, duration: 0.6 }}
          className="flex flex-wrap gap-4 items-center"
        >
          <a
            href="#portfolio"
            onClick={e => { e.preventDefault(); document.querySelector('#portfolio').scrollIntoView({ behavior:'smooth' }) }}
            className="inline-flex items-center gap-2 bg-grad-btn text-white text-sm font-medium
              px-7 py-3.5 rounded-lg shadow-glow hover:opacity-90 hover:-translate-y-0.5
              transition-all duration-200 no-underline"
          >
            View Our Work
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a
            href="#services"
            onClick={e => { e.preventDefault(); document.querySelector('#services').scrollIntoView({ behavior:'smooth' }) }}
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 no-underline group"
          >
            Explore Services
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </motion.div>
      </div>

      {/* RIGHT */}
      <div className="relative hidden lg:flex items-center justify-center overflow-hidden bg-bg2">
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

        <motion.div style={{ y: orbitY }}>
          <OrbitVisual />
        </motion.div>

        {/* Stats bar at bottom */}
        <div className="absolute bottom-0 left-0 right-0 flex border-t border-white/[0.07]
          bg-bg/60 backdrop-blur-md z-20">
          {stats.map(s => (
            <StatCounter key={s.label} {...s} started={true} />
          ))}
        </div>
      </div>

      {/* Mobile stats */}
      <div className="lg:hidden flex border-t border-white/[0.07] bg-bg/80 backdrop-blur-sm">
        {stats.map(s => (
          <StatCounter key={s.label} {...s} started={true} />
        ))}
      </div>
    </section>
  )
}

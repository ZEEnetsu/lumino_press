import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Portfolio',href: '#portfolio' },
  { label: 'Process',  href: '#process' },
]

function scrollTo(hash) {
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between
          px-6 md:px-12 transition-all duration-400
          ${scrolled
            ? 'py-3 bg-bg/85 backdrop-blur-xl border-b border-white/[0.07]'
            : 'py-5 bg-transparent'
          }`}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); scrollTo('#hero') }}
          className="flex items-center gap-2 no-underline"
        >
          <span className="animate-pulse-glow w-2 h-2 rounded-full bg-accent inline-block" />
          <span className="font-syne font-bold text-[1.05rem] tracking-[0.14em] text-white">
            LUMINO<span className="text-accent text-[0.55em] align-super font-mono ml-0.5">®</span>
          </span>
        </a>

        {/* Desktop links — always white, visible on dark hero */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={e => { e.preventDefault(); scrollTo(href) }}
                className="relative font-sans text-[0.8rem] text-white/70 hover:text-white transition-colors duration-200
                  after:absolute after:bottom-[-3px] after:left-0 after:h-[1px] after:w-0 after:bg-accent
                  after:transition-all after:duration-300 hover:after:w-full"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); scrollTo('#contact') }}
              className="font-sans text-[0.78rem] font-medium text-white px-5 py-2.5 rounded-lg
                bg-grad-btn hover:opacity-90 hover:-translate-y-px transition-all duration-200
                shadow-glow no-underline"
            >
              Get a Quote
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="flex md:hidden flex-col gap-[5px] bg-transparent border-none p-2"
          aria-label="Menu"
        >
          <span className={`block w-6 h-[1.5px] bg-white transition-all duration-300 origin-right
            ${menuOpen ? 'rotate-[-45deg] translate-y-[-1px]' : ''}`} />
          <span className={`block h-[1.5px] bg-white transition-all duration-300
            ${menuOpen ? 'w-0 opacity-0' : 'w-6'}`} />
          <span className={`block w-6 h-[1.5px] bg-white transition-all duration-300 origin-right
            ${menuOpen ? 'rotate-[45deg] translate-y-[1px]' : ''}`} />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] bg-bg/95 backdrop-blur-xl flex flex-col items-center justify-center gap-9"
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22,1,0.36,1] }}
                onClick={e => { e.preventDefault(); scrollTo(href); setMenuOpen(false) }}
                className="font-syne font-bold text-4xl text-white/80 hover:text-white hover:text-gradient transition-all duration-200"
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07 + 0.05 }}
              onClick={e => { e.preventDefault(); scrollTo('#contact'); setMenuOpen(false) }}
              className="mt-4 font-sans text-sm font-medium text-white px-8 py-3 rounded-lg bg-grad-btn shadow-glow no-underline"
            >
              Get a Quote
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

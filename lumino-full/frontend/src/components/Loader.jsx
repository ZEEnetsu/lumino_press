import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTERS = 'LUMINO PRESS'.split('')

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); return 100 }
        return p + 2
      })
    }, 36)
    const hide = setTimeout(() => setVisible(false), 2400)
    return () => { clearInterval(t); clearTimeout(hide) }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[10000] bg-bg flex flex-col items-center justify-center gap-8"
        >
          {/* Grid bg */}
          <div className="absolute inset-0 bg-grid opacity-60" />

          {/* Logo letters */}
          <div className="relative flex gap-[0.06em]">
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.055, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-syne font-bold text-4xl md:text-5xl tracking-[0.18em] text-white"
              >
                {l === ' ' ? '\u00A0' : l}
              </motion.span>
            ))}
          </div>

          {/* Progress bar */}
          <div className="w-44 h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-grad-btn"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-dim"
          >
            Dubai · Est. 2008
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

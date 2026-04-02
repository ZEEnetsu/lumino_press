import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const dotX = useMotionValue(-40)
  const dotY = useMotionValue(-40)
  const ringX = useSpring(useMotionValue(-40), { stiffness: 120, damping: 18 })
  const ringY = useSpring(useMotionValue(-40), { stiffness: 120, damping: 18 })
  const hovering = useRef(false)

  useEffect(() => {
    const move = (e) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
    }
    const over = (e) => {
      if (e.target.closest('a,button,[data-hover]')) hovering.current = true
    }
    const out = (e) => {
      if (e.target.closest('a,button,[data-hover]')) hovering.current = false
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
    }
  }, [])

  return (
    <>
      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-9 h-9 rounded-full border border-accent/40 hidden md:block"
      />
      {/* Dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-[6px] h-[6px] rounded-full bg-accent hidden md:block"
        style2={{ boxShadow: '0 0 8px #4F8EF7' }}
      />
    </>
  )
}

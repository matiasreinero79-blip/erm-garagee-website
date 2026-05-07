import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onDone }) {
  const [pct, setPct]     = useState(0)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const total = 2400
    const start = performance.now()
    const tick  = (now) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100))
      setPct(p)
      if (p < 100) requestAnimationFrame(tick)
      else setTimeout(() => setHiding(true), 350)
    }
    requestAnimationFrame(tick)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!hiding && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center
                     justify-center overflow-hidden grain"
        >
          {/* Top gold line */}
          <motion.div
            initial={{ scaleX: 0, originX: '0%' }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 right-0 h-px
                       bg-gradient-to-r from-transparent via-gold to-transparent"
          />

          {/* Horizontal atmosphere lines */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '55%' }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"
            style={{ top: 'calc(50% - 64px)' }}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '35%' }}
            transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent"
            style={{ top: 'calc(50% + 64px)' }}
          />

          {/* Central content */}
          <div className="relative z-10 text-center flex flex-col items-center gap-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 24, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, y: 0,  letterSpacing: '0.04em' }}
              transition={{ duration: 1.3, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl select-none"
            >
              <span className="gold-text">ERM</span>
              <span className="text-white/20">.</span>
              <span className="text-white">GARAGEE</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="text-gold/40 text-xs tracking-[0.5em] uppercase"
            >
              Luxury Car Detailing · Buenos Aires
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-24 h-px bg-gold/30 origin-center"
            />
          </div>

          {/* Progress bar + counter */}
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-52">
            <div className="w-full h-px bg-white/5 relative overflow-hidden rounded-full">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light rounded-full"
                style={{ width: `${pct}%`, transition: 'width 60ms linear' }}
              />
            </div>
            <span className="text-gold/25 text-xs tracking-[0.4em] font-mono tabular-nums">
              {String(pct).padStart(3, '0')}
            </span>
          </div>

          {/* Bottom gold line */}
          <motion.div
            initial={{ scaleX: 0, originX: '100%' }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 h-px
                       bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

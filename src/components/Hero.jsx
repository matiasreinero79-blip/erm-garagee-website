import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size:  Math.random() * 3 + 1,
  left:  Math.random() * 100,
  delay: Math.random() * 8,
  dur:   Math.random() * 12 + 10,
  opacity: Math.random() * 0.5 + 0.1,
}))

const fade = (delay = 0) => ({
  initial:    { opacity: 0, y: 50 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset:  ['start start', 'end start'],
  })
  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%',   '28%'])
  const textY  = useTransform(scrollYProgress, [0, 1], ['0%',   '14%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=90"
          alt="Luxury car"
          className="w-full h-full object-cover object-center"
          style={{ animation: 'heroZoom 22s ease-in-out infinite alternate' }}
        />
        <style>{`
          @keyframes heroZoom {
            from { transform: scale(1.04); }
            to   { transform: scale(1.12); }
          }
        `}</style>
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />
      <div className="absolute inset-0 vignette" />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            width:  p.size,
            height: p.size,
            left:   `${p.left}%`,
            bottom: '-5%',
            opacity: p.opacity,
            background: `rgba(201,168,76,${p.opacity})`,
            animationDuration: `${p.dur}s`,
            animationDelay:    `${p.delay}s`,
          }}
        />
      ))}

      {/* Top gold line */}
      <motion.div
        initial={{ scaleX: 0, originX: '0%' }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
        className="absolute top-0 left-0 w-full h-px
                   bg-gradient-to-r from-transparent via-gold/40 to-transparent z-10"
      />

      {/* Vertical left accent */}
      <motion.div
        initial={{ scaleY: 0, originY: '0%' }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-6 md:left-12 top-0 bottom-0 w-px
                   bg-gradient-to-b from-transparent via-gold/20 to-transparent"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 md:pl-24"
        style={{ y: textY, opacity }}
      >

        {/* Tag line */}
        <motion.div {...fade(0.3)} className="mb-8 flex items-center gap-3">
          <span className="line-gold" />
          <span className="text-gold text-[10px] font-semibold tracking-[0.4em] uppercase">
            Premium Car Detailing · Buenos Aires
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="font-display font-black leading-[0.92] tracking-tight mb-8 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[90px] text-white"
          >
            PRECISION.
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[90px] gold-shimmer"
          >
            PASSION.
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[90px] text-white"
          >
            PERFECTION.
          </motion.div>
        </div>

        {/* Sub */}
        <motion.p
          {...fade(0.9)}
          className="text-gray-300/90 text-base md:text-lg max-w-lg leading-relaxed mb-12 font-light"
        >
          Transformamos tu vehículo en una obra de arte. Detailing de élite,
          recubrimiento cerámico y protección de pintura para quienes no aceptan
          nada menos que la perfección.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fade(1.1)}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contact"
            className="group px-8 py-4 bg-gold text-black font-bold text-xs
                       tracking-[0.2em] uppercase hover:bg-gold-light
                       transition-all duration-400 shadow-gold btn-gold-shine
                       hover:shadow-gold-lg hover:-translate-y-1 flex items-center gap-3"
          >
            Reservar Turno
            <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
          <a
            href="#services"
            className="px-8 py-4 border border-white/25 text-white font-semibold
                       text-xs tracking-[0.2em] uppercase
                       hover:border-gold/60 hover:text-gold
                       transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          {...fade(1.3)}
          className="mt-16 flex gap-10 border-t border-white/10 pt-8 max-w-sm"
        >
          {[
            { n: '500+', label: 'Vehículos' },
            { n: '8+',   label: 'Años' },
            { n: '100%', label: 'Satisfacción' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-display font-black gold-text stat-glow">{s.n}</div>
              <div className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center
                   gap-2 text-gray-500 hover:text-gold transition-colors cursor-pointer z-10"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}

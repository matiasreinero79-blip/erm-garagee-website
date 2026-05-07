import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pairs = [
  {
    label:  'Corrección de Pintura — BMW M4',
    before: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1000&q=85',
    after:  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&q=85',
  },
  {
    label:  'Recubrimiento Cerámico — Porsche 911',
    before: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1000&q=85',
    after:  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&q=85',
  },
  {
    label:  'Full Detail — Mercedes AMG',
    before: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1000&q=85',
    after:  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&q=85',
  },
]

function Slider({ before, after, label }) {
  const [value,   setValue]   = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    const pct  = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 2), 98)
    setValue(pct)
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-gray-400 tracking-[0.3em] uppercase text-center font-medium">
        {label}
      </p>
      <div
        ref={containerRef}
        className={`relative select-none overflow-hidden aspect-[16/9]
                    border border-dark-border hover:border-gold/20 transition-colors duration-300
                    ${dragging ? 'cursor-ew-resize' : 'cursor-ew-resize'}`}
        onMouseMove={(e)  => { if (e.buttons === 1) { setDragging(true); handleMove(e.clientX) } }}
        onMouseUp={()     => setDragging(false)}
        onMouseLeave={()  => setDragging(false)}
        onTouchMove={(e)  => handleMove(e.touches[0].clientX)}
      >
        {/* After image — full */}
        <img src={after}  alt="Después" className="absolute inset-0 w-full h-full object-cover" />

        {/* Before image — clipped */}
        <div
          className="absolute inset-0 overflow-hidden transition-none"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <img src={before} alt="Antes" className="w-full h-full object-cover" />
          {/* Before darkening overlay */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Divider line with glow */}
        <div
          className="absolute top-0 bottom-0 w-0.5 z-10"
          style={{
            left: `${value}%`,
            background: '#C9A84C',
            boxShadow: '0 0 12px rgba(201,168,76,0.9), 0 0 30px rgba(201,168,76,0.4)',
          }}
        />

        {/* Handle */}
        <motion.div
          className="absolute top-1/2 z-20 -translate-y-1/2 -translate-x-1/2
                     w-12 h-12 rounded-full border-2 border-white flex items-center
                     justify-center shadow-[0_0_20px_rgba(201,168,76,0.6)] cursor-ew-resize"
          style={{
            left: `${value}%`,
            background: 'linear-gradient(135deg, #9A7830, #C9A84C, #E8C97A, #C9A84C)',
          }}
          animate={{ scale: dragging ? 1.1 : 1 }}
          transition={{ duration: 0.15 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M8 4L2 12l6 8M16 4l6 8-6 8" stroke="black" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>

        {/* Labels */}
        <motion.span
          className="absolute bottom-3 left-3 text-xs font-bold tracking-[0.2em]
                     uppercase bg-black/75 text-white px-3 py-1.5 z-10 backdrop-blur-sm"
          animate={{ opacity: value > 10 ? 1 : 0 }}
        >
          Antes
        </motion.span>
        <motion.span
          className="absolute bottom-3 right-3 text-xs font-bold tracking-[0.2em]
                     uppercase text-black px-3 py-1.5 z-10"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}
          animate={{ opacity: value < 90 ? 1 : 0 }}
        >
          Después
        </motion.span>

        {/* Invisible range input */}
        <input
          type="range"
          min={2} max={98}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="ba-range"
        />
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="gallery" ref={ref} className="py-28 md:py-36 bg-dark relative overflow-hidden">

      <div className="max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.35em] uppercase">Resultados reales</span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Galería <span className="gold-text">Antes & Después</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Arrastrá el slider para ver la transformación real de cada vehículo.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {pairs.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="hover-glow"
            >
              <Slider {...p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

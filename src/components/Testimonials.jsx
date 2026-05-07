import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name:    'Rodrigo Fernández',
    vehicle: 'Porsche 911 Carrera',
    avatar:  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    rating:  5,
    text:    'ERM.GARAGEE transformó completamente mi Porsche. El recubrimiento cerámico quedó impecable y el equipo fue increíblemente profesional. Sin dudas el mejor detailing que tuve en años.',
  },
  {
    name:    'Valentina López',
    vehicle: 'Ferrari 488 GTB',
    avatar:  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating:  5,
    text:    'Llevé mi Ferrari con mucho miedo a que algo saliera mal. Quedé absolutamente impresionada. La corrección de pintura eliminó todos los swirls y el auto quedó como salido de fábrica. Recomendado 100%.',
  },
  {
    name:    'Matías Guerrero',
    vehicle: 'BMW M4 Competition',
    avatar:  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating:  5,
    text:    'El paquete Elite superó todas mis expectativas. La corrección de pintura en 2 etapas dejó la carrocería perfecta, y el cerámico le da un brillo espectacular. La atención al cliente fue excepcional.',
  },
  {
    name:    'Luciana Martínez',
    vehicle: 'Mercedes AMG C63',
    avatar:  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating:  5,
    text:    'Entregué el auto completamente opaco y lo recibí brillando como espejo. El equipo de ERM.GARAGEE trabaja con una dedicación increíble. El PPF que me colocaron en el capot vale cada peso.',
  },
  {
    name:    'Sebastián Torres',
    vehicle: 'Lamborghini Huracán',
    avatar:  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    rating:  5,
    text:    'Confiar tu Lambo a alguien no es fácil, pero ERM.GARAGEE se ganó mi confianza desde el primer momento. Instalación de PPF completo y cerámico. Un trabajo de nivel mundial.',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [auto,    setAuto]    = useState(true)
  const [dir,     setDir]     = useState(1)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => {
      setDir(1)
      setCurrent(c => (c + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(id)
  }, [auto])

  const prev = () => { setAuto(false); setDir(-1); setCurrent(c => (c - 1 + testimonials.length) % testimonials.length) }
  const next = () => { setAuto(false); setDir(1);  setCurrent(c => (c + 1) % testimonials.length) }

  const t = testimonials[current]

  return (
    <section ref={ref} className="py-28 md:py-36 bg-[#0d0d0d] relative overflow-hidden">

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[700px] h-[700px] rounded-full bg-gold/[0.03] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.35em] uppercase">Testimonios</span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            Lo que dicen nuestros <span className="gold-text">clientes</span>
          </h2>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setAuto(false)}
          onMouseLeave={() => setAuto(true)}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={current}
              custom={dir}
              initial={  (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }) }
              animate={{ opacity: 1, x: 0 }}
              exit={     (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }) }
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass border border-gold/20 p-8 md:p-12 relative card-glossy
                         hover:border-gold/35 transition-colors duration-500"
            >
              {/* Large quote */}
              <Quote
                size={80}
                className="absolute top-6 right-6 text-gold/[0.06]"
                strokeWidth={1}
              />

              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.07, duration: 0.3 }}
                  >
                    <Star size={15} className="text-gold fill-gold" />
                  </motion.span>
                ))}
              </div>

              {/* Quote text */}
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed font-light
                             italic mb-10 max-w-3xl">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-5">
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold/40">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  {/* Gold ring */}
                  <div className="absolute -inset-1 rounded-full border border-gold/20 animate-[spin_8s_linear_infinite]" />
                </div>
                <div>
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-gold text-sm tracking-wide">{t.vehicle}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          {/* Dots */}
          <div className="flex gap-2 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setAuto(false); setDir(i > current ? 1 : -1); setCurrent(i) }}
                className={`h-1 rounded-full transition-all duration-400
                            ${i === current ? 'bg-gold w-8 shadow-gold-sm' : 'bg-gray-700 w-4 hover:bg-gold/40'}`}
              />
            ))}
          </div>

          {/* Counter + arrows */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-600 font-mono tabular-nums">
              {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 border border-gold/30 text-gold flex items-center
                           justify-center hover:bg-gold hover:text-black
                           transition-all duration-300 hover:shadow-gold-sm"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-gold/30 text-gold flex items-center
                           justify-center hover:bg-gold hover:text-black
                           transition-all duration-300 hover:shadow-gold-sm"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

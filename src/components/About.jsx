import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Award, Clock, Sparkles } from 'lucide-react'

const stats = [
  { icon: Shield,   value: 500, suffix: '+', label: 'Vehículos detallados' },
  { icon: Award,    value: 8,   suffix: '+', label: 'Años de experiencia' },
  { icon: Clock,    value: 100, suffix: '%', label: 'Clientes satisfechos' },
  { icon: Sparkles, value: 12,  suffix: '',  label: 'Premios recibidos' },
]

const values = [
  { icon: Shield,   title: 'Productos de Élite',         desc: 'Usamos exclusivamente marcas certificadas: Gyeon, Koch-Chemie y Gtechniq.' },
  { icon: Award,    title: 'Especialistas Certificados', desc: 'Equipo formado y certificado por las principales marcas del sector.' },
  { icon: Sparkles, title: 'Resultados Garantizados',    desc: 'Control de calidad riguroso antes de cada entrega.' },
]

function Counter({ value, suffix, inView }) {
  const [count, setCount] = useState(0)
  const [done,  setDone]  = useState(false)

  useEffect(() => {
    if (!inView) return
    let raf
    const duration  = 2000
    const startTime = performance.now()
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease     = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(ease * value))
      if (progress < 1) raf = requestAnimationFrame(step)
      else setDone(true)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span className={done ? 'stat-glow' : ''}>
      {count}{suffix}
    </span>
  )
}

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-28 md:py-36 bg-dark relative overflow-hidden">

      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[700px] h-[700px] rounded-full bg-gold/[0.025] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4 justify-center"
        >
          <span className="line-gold" />
          <span className="text-gold text-xs font-semibold tracking-[0.35em] uppercase">Quiénes somos</span>
          <span className="line-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-4xl md:text-5xl text-center text-white mb-20"
        >
          El arte del <span className="gold-text">detailing</span> perfecto
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden img-zoom aspect-[4/5] hover-glow">
              <img
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=900&q=90"
                alt="Car detailing artisan work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 md:right-0 glass border border-gold/30
                         px-6 py-4 shadow-gold-sm"
            >
              <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-1">Certificado</p>
              <p className="text-gold font-display font-bold text-lg">Gyeon Certified</p>
            </motion.div>

            {/* Corner accents */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/80"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gray-200 text-lg leading-relaxed mb-5 font-light">
              En <span className="text-gold font-semibold">ERM.GARAGEE</span> no
              simplemente limpiamos autos. Somos artesanos que entienden la pasión
              detrás de cada vehículo.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              Desde 2016 nos especializamos en detailing de alta gama, corrección de
              pintura y recubrimientos cerámicos para los vehículos más exclusivos.
              Cada proyecto es tratado con la máxima atención al detalle, utilizando
              productos premium certificados y técnicas de última generación.
            </p>

            <div className="flex flex-col gap-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 items-start group"
                >
                  <div className="flex-shrink-0 w-10 h-10 border border-gold/30 flex items-center
                                  justify-center text-gold group-hover:bg-gold/10
                                  group-hover:border-gold/60 transition-all duration-300">
                    <v.icon size={17} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1 group-hover:text-gold
                                   transition-colors duration-300">{v.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="section-divider mb-14" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.7 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center group hover-glow border border-transparent
                         hover:border-gold/20 p-6 transition-all duration-400"
            >
              <div className="inline-flex items-center justify-center w-12 h-12
                              border border-gold/20 text-gold mb-4
                              group-hover:bg-gold/10 group-hover:border-gold/50
                              group-hover:shadow-gold-sm transition-all duration-300">
                <s.icon size={22} />
              </div>
              <div className="font-display font-black text-4xl md:text-5xl gold-text mb-2 transition-all duration-300">
                <Counter value={s.value} suffix={s.suffix} inView={inView} />
              </div>
              <div className="text-xs text-gray-500 tracking-[0.2em] uppercase leading-relaxed">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

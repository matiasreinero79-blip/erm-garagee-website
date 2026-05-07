import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Droplets, Zap, Shield, Sparkles, Car, Star } from 'lucide-react'

const services = [
  {
    icon:  Droplets,
    title: 'Lavado & Secado Premium',
    desc:  'Lavado a mano con shampoo pH neutro, secado con microfibras de alta gama y tratamiento de llantas.',
    img:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85',
    tag:   'Básico',
  },
  {
    icon:     Zap,
    title:    'Corrección de Pintura',
    desc:     'Eliminación de swirls, arañazos y holograma. Pulido a una o dos etapas con máquinas profesionales.',
    img:      'https://images.unsplash.com/photo-1609611173797-56b8206e1fd0?w=800&q=85',
    tag:      'Popular',
    featured: true,
  },
  {
    icon:  Shield,
    title: 'Recubrimiento Cerámico',
    desc:  'Protección duradera de 3 a 10 años con nanocerámica. Efecto hidrofóbico extremo y brillo cristalino.',
    img:   'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=85',
    tag:   'Premium',
  },
  {
    icon:  Sparkles,
    title: 'Detailing Interior',
    desc:  'Limpieza profunda de tapicería, cueros, plásticos y vidrios. Ozono y perfumación incluidos.',
    img:   'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=85',
    tag:   'Interior',
  },
  {
    icon:  Car,
    title: 'Paint Protection Film',
    desc:  'PPF de poliuretano auto-sanante para áreas de alto impacto. Protección invisible total.',
    img:   'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85',
    tag:   'Protección',
  },
  {
    icon:  Star,
    title: 'Full Detail Completo',
    desc:  'El paquete definitivo: exterior + interior + corrección + cerámico. Transformación total del vehículo.',
    img:   'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=85',
    tag:   'Elite',
  },
]

export default function Services() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" ref={ref} className="py-28 md:py-36 bg-[#0d0d0d] relative overflow-hidden">

      {/* Subtle background grid */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.35em] uppercase">Lo que hacemos</span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Nuestros <span className="gold-text">Servicios</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Cada servicio está diseñado para superar tus expectativas,
            usando exclusivamente productos certificados de primera línea.
          </p>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent max-w-xs mx-auto mb-16" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden bg-dark-card border card-glossy hover-glow
                          ${s.featured
                            ? 'border-gold/50 shadow-gold'
                            : 'border-dark-border hover:border-gold/40'}
                          transition-all duration-500`}
            >
              {/* Featured tag */}
              {s.featured && (
                <div className="absolute top-4 right-4 z-10 bg-gold text-black
                                text-xs font-bold tracking-[0.2em] uppercase px-3 py-1">
                  {s.tag}
                </div>
              )}

              {/* Image */}
              <div className="relative h-52 overflow-hidden img-zoom">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover brightness-[0.7]
                             group-hover:brightness-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/30 to-transparent" />
                {/* Hover gold overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6 relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`flex-shrink-0 w-9 h-9 flex items-center justify-center
                                   border transition-all duration-300
                                   ${s.featured
                                     ? 'border-gold bg-gold/10 text-gold'
                                     : 'border-gold/30 text-gold group-hover:bg-gold/10 group-hover:border-gold/60'}`}>
                    <s.icon size={16} />
                  </div>
                  <span className="text-[10px] text-gold/60 tracking-[0.25em] uppercase font-medium">
                    {s.tag}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-gold
                               transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{s.desc}</p>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[11px] text-gold tracking-[0.25em] uppercase font-semibold
                             flex items-center gap-2 group-hover:gap-3 transition-all duration-300
                             hover:text-gold-light"
                >
                  Consultar precio
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </div>

              {/* Hover glow ring */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                              transition-opacity duration-500 pointer-events-none
                              ring-1 ring-inset ring-gold/15" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

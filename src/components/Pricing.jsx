import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name:    'Esencial',
    tier:    'Bronze',
    price:   '149',
    desc:    'Ideal para mantenimiento regular de tu vehículo.',
    items:   [
      'Lavado exterior a mano',
      'Secado con microfibra',
      'Limpieza de llantas y arcos',
      'Aspirado interior',
      'Limpieza de vidrios',
    ],
    excluded: [
      'Corrección de pintura',
      'Recubrimiento cerámico',
      'Pulido de faros',
    ],
  },
  {
    name:     'Premium',
    tier:     'Silver',
    price:    '399',
    desc:     'Nuestro más popular. Transformación completa exterior e interior.',
    featured: true,
    items:    [
      'Todo lo del plan Esencial',
      'Descontaminación de pintura',
      'Pulido a una etapa',
      'Cera / sealant de protección',
      'Detailing interior profundo',
      'Limpieza de cueros',
      'Pulido de faros',
    ],
    excluded: ['Recubrimiento cerámico'],
  },
  {
    name:    'Elite',
    tier:    'Gold',
    price:   '799',
    desc:    'La experiencia definitiva. Protección máxima garantizada.',
    items:   [
      'Todo lo del plan Premium',
      'Corrección de pintura 2 etapas',
      'Recubrimiento cerámico 2 años',
      'Tratamiento de vidrios hidrofóbico',
      'Tratamiento de cueros premium',
      'Certificado de garantía',
      'Kit de mantenimiento incluido',
    ],
    excluded: [],
  },
]

export default function Pricing() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" ref={ref} className="py-28 md:py-36 bg-[#0d0d0d] relative overflow-hidden">

      {/* Background radial */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[900px] h-[500px] bg-gold/[0.025] blur-3xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.35em] uppercase">Inversión</span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Planes y <span className="gold-text">Precios</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Transparencia total. Sin costos ocultos.
            Todos los precios incluyen IVA y productos premium.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col card-glossy hover-glow
                          ${p.featured
                            ? 'bg-dark-card border-2 border-gold shadow-gold scale-100 md:scale-105'
                            : 'bg-dark-muted border border-dark-border hover:border-gold/35 transition-colors'}`}
            >
              {/* Featured ribbon */}
              {p.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2
                                text-black text-xs font-bold tracking-[0.2em]
                                uppercase px-6 py-1.5 whitespace-nowrap"
                     style={{ background: 'linear-gradient(90deg, #9A7830, #C9A84C, #E8C97A, #C9A84C, #9A7830)' }}>
                  Más Popular
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                {/* Tier */}
                <div className={`inline-flex items-center gap-2 mb-4 ${p.featured ? 'text-gold' : 'text-gray-500'}`}>
                  <span className="text-xs font-bold tracking-[0.3em] uppercase">{p.tier}</span>
                </div>

                <h3 className="font-display font-black text-2xl text-white mb-1">{p.name}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{p.desc}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-gray-500 text-lg mb-1">$</span>
                    <span className={`font-display font-black text-5xl leading-none
                                     ${p.featured ? 'gold-text stat-glow' : 'text-white'}`}>
                      {p.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 tracking-[0.2em] uppercase mt-1">por vehículo</p>
                </div>

                <div className={`h-px mb-6 ${p.featured ? 'bg-gold/30' : 'bg-dark-border'}`} />

                {/* Items */}
                <ul className="flex flex-col gap-3 mb-6 flex-1">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check size={14} className="text-gold mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                  {p.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm opacity-30">
                      <span className="w-3.5 h-px bg-gray-600 mt-2 flex-shrink-0" />
                      <span className="text-gray-500 line-through">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3.5 text-xs font-bold tracking-[0.2em] uppercase
                              transition-all duration-300 btn-gold-shine
                              ${p.featured
                                ? 'text-black hover:opacity-90 shadow-gold'
                                : 'border border-gold/50 text-gold hover:bg-gold/10 hover:border-gold/70'}`}
                  style={p.featured ? { background: 'linear-gradient(90deg, #9A7830, #C9A84C, #E8C97A, #C9A84C, #9A7830)', backgroundSize: '200% auto' } : {}}
                >
                  Reservar este plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="text-center text-xs text-gray-600 mt-12"
        >
          * Precios para vehículos medianos. Consultar para SUVs, pickups y vehículos de lujo.
          Precio final confirmado previa inspección.
        </motion.p>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const info = [
  { icon: Phone,  label: 'Teléfono',  value: '+54 11 4567-8901' },
  { icon: Mail,   label: 'Email',     value: 'contacto@ermgaragee.com' },
  { icon: MapPin, label: 'Dirección', value: 'Av. del Libertador 4520, CABA' },
  { icon: Clock,  label: 'Horarios',  value: 'Lun – Sáb · 8:00 – 19:00' },
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm]   = useState({ name: '', phone: '', vehicle: '', service: '', message: '' })
  const [sent, setSent]   = useState(false)
  const [busy, setBusy]   = useState(false)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setBusy(true)
    setTimeout(() => { setBusy(false); setSent(true) }, 1400)
  }

  return (
    <section id="contact" ref={ref} className="py-28 md:py-36 bg-dark">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.3em] uppercase">
              Contacto
            </span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Reservá tu <span className="gold-text">Turno</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Contanos sobre tu vehículo y el servicio que necesitás.
            Te respondemos en menos de 24 horas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/40 flex items-center justify-center
                                flex-shrink-0 text-gold">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-gold tracking-[0.2em] uppercase mb-1">{label}</p>
                  <p className="text-gray-300">{value}</p>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-48 border border-dark-border overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=60"
                alt="Ubicación ERM.GARAGEE"
                className="w-full h-full object-cover brightness-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <MapPin className="text-gold" size={28} />
                  <span className="text-white text-xs tracking-widest uppercase">Ver en Maps</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass border border-gold/30 p-12 flex flex-col items-center
                           justify-center gap-5 text-center min-h-[440px]"
              >
                <CheckCircle size={56} className="text-gold" strokeWidth={1.5} />
                <h3 className="font-display font-black text-2xl text-white">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-gray-400 max-w-sm">
                  Gracias por contactarnos. Nuestro equipo se comunicará con vos
                  a la brevedad para confirmar tu turno.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name:'', phone:'', vehicle:'', service:'', message:'' }) }}
                  className="mt-2 text-xs text-gold tracking-widest uppercase font-semibold
                             hover:text-gold-light transition-colors duration-300"
                >
                  Enviar otro mensaje →
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={submit}
                className="glass border border-gold/20 p-8 md:p-10 flex flex-col gap-5"
              >
                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Nombre *" name="name"     type="text"  value={form.name}    onChange={handle} required placeholder="Ej. Juan Pérez" />
                  <Field label="Teléfono" name="phone"    type="tel"   value={form.phone}   onChange={handle} placeholder="+54 11 ..." />
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Vehículo *" name="vehicle" type="text" value={form.vehicle} onChange={handle} required placeholder="Ej. BMW M3 2022" />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gold/80 tracking-[0.15em] uppercase">Servicio</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handle}
                      className="bg-dark-muted border border-dark-border text-gray-300 text-sm
                                 px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors
                                 appearance-none"
                    >
                      <option value="">Seleccionar…</option>
                      <option>Lavado &amp; Secado Premium</option>
                      <option>Corrección de Pintura</option>
                      <option>Recubrimiento Cerámico</option>
                      <option>Detailing Interior</option>
                      <option>Paint Protection Film</option>
                      <option>Full Detail Completo</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold/80 tracking-[0.15em] uppercase">Mensaje</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handle}
                    placeholder="Contanos más sobre tu vehículo y lo que necesitás…"
                    className="bg-dark-muted border border-dark-border text-gray-300 text-sm
                               px-4 py-3 resize-none focus:outline-none focus:border-gold/50
                               transition-colors placeholder:text-gray-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="mt-2 bg-gold text-black py-4 text-sm font-bold tracking-[0.2em]
                             uppercase flex items-center justify-center gap-3
                             hover:bg-gold-light disabled:opacity-60 transition-all duration-300
                             shadow-lg shadow-gold/20"
                >
                  {busy ? (
                    <span className="animate-spin w-4 h-4 border-2 border-black/30 border-t-black rounded-full" />
                  ) : (
                    <Send size={16} />
                  )}
                  {busy ? 'Enviando…' : 'Enviar Consulta'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type, value, onChange, required, placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-gold/80 tracking-[0.15em] uppercase">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="bg-dark-muted border border-dark-border text-gray-300 text-sm
                   px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors
                   placeholder:text-gray-600"
      />
    </div>
  )
}

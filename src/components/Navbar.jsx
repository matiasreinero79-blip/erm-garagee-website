import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Instagram, Phone } from 'lucide-react'

const links = [
  { label: 'Inicio',    href: '#hero' },
  { label: 'Nosotros',  href: '#about' },
  { label: 'Servicios', href: '#services' },
  { label: 'Galería',   href: '#gallery' },
  { label: 'Precios',   href: '#pricing' },
  { label: 'Contacto',  href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (href) => {
    setOpen(false)
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 80)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/95 backdrop-blur-2xl border-b border-gold/15 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <button onClick={() => go('#hero')} className="flex items-center gap-0.5 group">
            <span className="font-display font-black text-xl md:text-2xl tracking-tight gold-text
                             group-hover:opacity-90 transition-opacity">ERM</span>
            <span className="font-display font-black text-xl md:text-2xl tracking-tight text-white/25">.</span>
            <span className="font-display font-black text-xl md:text-2xl tracking-tight text-white
                             group-hover:opacity-90 transition-opacity">GARAGEE</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="text-[11px] font-medium tracking-[0.18em] uppercase text-gray-400
                           hover:text-gold transition-colors duration-300 relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold/70
                                 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <button
              onClick={() => go('#contact')}
              className="px-5 py-2.5 border border-gold/60 text-gold text-[11px] font-semibold
                         tracking-[0.2em] uppercase hover:bg-gold hover:text-black
                         transition-all duration-300 btn-gold-shine"
            >
              Reservar
            </button>
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden relative z-[60] text-white hover:text-gold transition-colors p-1"
            onClick={() => setOpen(o => !o)}
            aria-label="Menú"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span key="x"
                  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span key="m"
                  initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-black flex flex-col md:hidden"
          >
            {/* Top gold line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent origin-left"
            />

            {/* Nav links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-2 px-8">
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(l.href)}
                  className="w-full text-left py-4 border-b border-white/5 group"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-gold/40 text-xs font-mono tracking-widest w-6">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-black text-3xl text-white
                                     group-hover:text-gold transition-colors duration-300
                                     tracking-tight">
                      {l.label}
                    </span>
                  </span>
                </motion.button>
              ))}

              {/* CTA */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                onClick={() => go('#contact')}
                className="mt-8 w-full py-4 bg-gold text-black font-bold tracking-[0.2em]
                           uppercase text-sm hover:bg-gold-light transition-colors duration-300
                           btn-gold-shine"
              >
                Reservar turno
              </motion.button>
            </div>

            {/* Bottom info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="px-8 pb-10 flex items-center justify-between"
            >
              <div className="flex items-center gap-2 text-gray-500 text-xs tracking-widest">
                <Phone size={13} className="text-gold/50" />
                +54 11 4567-8901
              </div>
              <a
                href="https://instagram.com/erm.garagee"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gold transition-colors"
              >
                <Instagram size={18} />
              </a>
            </motion.div>

            {/* Bottom gold line */}
            <motion.div
              initial={{ scaleX: 0, originX: '100%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

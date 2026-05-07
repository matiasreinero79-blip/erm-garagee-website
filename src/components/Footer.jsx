import { Instagram, Facebook, Youtube, ChevronRight } from 'lucide-react'

const nav = {
  Servicios: [
    'Lavado Premium',
    'Corrección de Pintura',
    'Recubrimiento Cerámico',
    'Detailing Interior',
    'Paint Protection Film',
    'Full Detail',
  ],
  Empresa: [
    'Nosotros',
    'Galería',
    'Precios',
    'Testimonios',
    'Contacto',
  ],
  Legal: [
    'Política de Privacidad',
    'Términos y Condiciones',
  ],
}

const socials = [
  { icon: Instagram, href: 'https://instagram.com/erm.garagee', label: 'Instagram' },
  { icon: Facebook,  href: '#', label: 'Facebook' },
  { icon: Youtube,   href: '#', label: 'YouTube' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-dark-border">

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="font-display font-black text-2xl tracking-tight mb-4">
            <span className="gold-text">ERM</span>
            <span className="text-white">.GARAGEE</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
            El estudio de detailing más exclusivo de Buenos Aires.
            Protegemos y transformamos vehículos de alta gama con precisión artesanal.
          </p>

          {/* Socials */}
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 border border-dark-border flex items-center justify-center
                           text-gray-500 hover:border-gold/50 hover:text-gold
                           transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        {Object.entries(nav).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="text-white text-xs font-bold tracking-[0.25em] uppercase mb-5">
              {heading}
            </h4>
            <ul className="flex flex-col gap-3">
              {links.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-500 text-sm flex items-center gap-1.5
                               hover:text-gold transition-colors duration-300 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gold"
                    />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row
                        items-center justify-between gap-3">
          <p className="text-gray-600 text-xs tracking-wider">
            © {year} ERM.GARAGEE · Todos los derechos reservados.
          </p>
          <p className="text-gray-700 text-xs tracking-wider">
            Diseñado &amp; desarrollado con pasión por la excelencia.
          </p>
        </div>
      </div>

    </footer>
  )
}

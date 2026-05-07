import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Instagram, Heart, MessageCircle } from 'lucide-react'

const posts = [
  { img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80', likes: '1.2k', comments: '48' },
  { img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80', likes: '2.1k', comments: '73' },
  { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', likes: '987',  comments: '31' },
  { img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80', likes: '1.8k', comments: '59' },
  { img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80', likes: '3.4k', comments: '102' },
  { img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80', likes: '1.5k', comments: '44' },
  { img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80', likes: '2.7k', comments: '88' },
  { img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&q=80', likes: '1.1k', comments: '37' },
  { img: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&q=80', likes: '2.3k', comments: '65' },
]

export default function InstagramSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 md:py-36 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="line-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.3em] uppercase">
              Síguenos
            </span>
            <span className="line-gold" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-3">
            <span className="gold-text">@erm.garagee</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Seguí nuestro trabajo diario en Instagram. Nuevos proyectos cada semana.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1 sm:gap-2 max-w-4xl mx-auto mb-10">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative aspect-square overflow-hidden cursor-pointer img-zoom"
            >
              <img
                src={post.img}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover brightness-80 group-hover:brightness-50
                           transition-all duration-500"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center
                              gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram className="text-white" size={28} />
                <div className="flex items-center gap-4 text-white text-sm font-medium">
                  <span className="flex items-center gap-1">
                    <Heart size={14} className="text-gold" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={14} className="text-gold" />
                    {post.comments}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <a
            href="https://instagram.com/erm.garagee"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-gold/50
                       text-gold text-sm font-semibold tracking-[0.15em] uppercase
                       hover:bg-gold hover:text-black transition-all duration-300"
          >
            <Instagram size={18} />
            Seguir en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}

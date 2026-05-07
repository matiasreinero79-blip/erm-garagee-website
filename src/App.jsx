import { useState } from 'react'
import { useScroll, motion } from 'framer-motion'
import Loader         from './components/Loader'
import Cursor         from './components/Cursor'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import About          from './components/About'
import Services       from './components/Services'
import BeforeAfter    from './components/BeforeAfter'
import Pricing        from './components/Pricing'
import Testimonials   from './components/Testimonials'
import Instagram      from './components/Instagram'
import Contact        from './components/Contact'
import Footer         from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const { scrollYProgress } = useScroll()

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />

      {/* Gold scroll-progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[9995] origin-left h-[2px]"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, #9A7830, #C9A84C, #E8C97A, #C9A84C, #9A7830)',
        }}
      />

      {/* Desktop-only custom cursor */}
      <div className="hidden md:block">
        <Cursor />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />

        <main>
          <Hero />
          <About />
          <Services />
          <BeforeAfter />
          <Pricing />
          <Testimonials />
          <Instagram />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />
      </motion.div>
    </>
  )
}

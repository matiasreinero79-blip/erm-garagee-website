import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos]     = useState({ x: -200, y: -200 })
  const [hovered, setHovered] = useState(false)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    document.body.classList.add('custom-cursor')

    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, select, label')) setHovered(true)
    }
    const onOut  = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, select, label')) setHovered(false)
    }
    const onDown = () => setClicking(true)
    const onUp   = () => setClicking(false)

    window.addEventListener('mousemove',  onMove)
    window.addEventListener('mouseover',  onOver)
    window.addEventListener('mouseout',   onOut)
    window.addEventListener('mousedown',  onDown)
    window.addEventListener('mouseup',    onUp)

    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout',  onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
    }
  }, [])

  return (
    <>
      {/* Outer ring — follows with spring lag */}
      <motion.div
        className="fixed pointer-events-none z-[9996] rounded-full border border-gold/50"
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale:   clicking ? 0.7 : hovered ? 1.6 : 1,
          opacity: hovered  ? 0.9 : 0.45,
          borderColor: hovered ? 'rgba(232,201,122,0.9)' : 'rgba(201,168,76,0.5)',
        }}
        transition={{ type: 'spring', mass: 0.25, damping: 18, stiffness: 180 }}
        style={{ width: 40, height: 40, top: 0, left: 0 }}
      />

      {/* Inner dot — instantaneous */}
      <motion.div
        className="fixed pointer-events-none z-[9997] rounded-full bg-gold"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale:   clicking ? 1.8 : hovered ? 0 : 1,
          opacity: hovered  ? 0 : 1,
        }}
        transition={{ type: 'spring', mass: 0.08, damping: 8, stiffness: 600 }}
        style={{ width: 6, height: 6, top: 0, left: 0 }}
      />
    </>
  )
}

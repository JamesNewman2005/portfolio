import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function AuroraBackground() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 30, damping: 40 })
  const springY = useSpring(mouseY, { stiffness: 30, damping: 40 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 80
      const y = (e.clientY / window.innerHeight - 0.5) * 80
      mouseX.set(x)
      mouseY.set(y)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Aurora gradient layer - follows mouse */}
      <motion.div
        className="absolute -inset-[100px] opacity-30 blur-[100px] will-change-transform animate-aurora"
        style={{
          x: springX,
          y: springY,
          backgroundImage: `
            repeating-linear-gradient(100deg, #3b82f6 10%, #8b5cf6 15%, #06b6d4 20%, #3b82f6 25%, #6366f1 30%),
            repeating-linear-gradient(100deg, #0a0a0a 0%, #0a0a0a 7%, transparent 10%, transparent 12%, #0a0a0a 16%)
          `,
          backgroundSize: '300% 300%, 200% 200%',
        }}
      />

      {/* Radial vignette overlay for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 20%, #0a0a0a 80%)',
        }}
      />
    </div>
  )
}

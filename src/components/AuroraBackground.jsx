import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

const orbs = [
  { color: '#3b82f6', size: 800, left: '20%', top: '20%', speed: 0.15 },
  { color: '#8b5cf6', size: 700, left: '70%', top: '25%', speed: 0.1 },
  { color: '#06b6d4', size: 650, left: '30%', top: '65%', speed: 0.2 },
  { color: '#6366f1', size: 750, left: '75%', top: '70%', speed: 0.12 },
]

export default function AuroraBackground() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 25, damping: 30 })
  const smoothY = useSpring(mouseY, { stiffness: 25, damping: 30 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth / 2)
      mouseY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <Orb key={i} orb={orb} smoothX={smoothX} smoothY={smoothY} />
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, #0a0a0a 85%)',
        }}
      />
    </div>
  )
}

function Orb({ orb, smoothX, smoothY }) {
  const x = useTransform(smoothX, (v) => v * orb.speed)
  const y = useTransform(smoothY, (v) => v * orb.speed)

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: orb.left,
        top: orb.top,
        width: orb.size,
        height: orb.size,
        background: `radial-gradient(circle, ${orb.color} 0%, ${orb.color}90 25%, ${orb.color}30 50%, transparent 70%)`,
        filter: 'blur(60px)',
        opacity: 0.45,
        x,
        y,
        translate: '-50% -50%',
      }}
    />
  )
}

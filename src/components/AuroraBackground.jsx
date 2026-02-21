import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

const orbs = [
  { color: '#3b82f6', size: 600, left: '15%', top: '15%', speed: 0.12 },
  { color: '#8b5cf6', size: 500, left: '65%', top: '25%', speed: 0.08 },
  { color: '#06b6d4', size: 450, left: '35%', top: '65%', speed: 0.15 },
  { color: '#6366f1', size: 550, left: '75%', top: '70%', speed: 0.1 },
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
          background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, #0a0a0a 70%)',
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
        background: `radial-gradient(circle, ${orb.color}80 0%, ${orb.color}20 40%, transparent 70%)`,
        filter: 'blur(80px)',
        x,
        y,
        translate: '-50% -50%',
      }}
    />
  )
}

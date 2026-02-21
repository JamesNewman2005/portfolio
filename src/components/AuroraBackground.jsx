import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

const ambientOrbs = [
  { color: '#3b82f6', size: 800, left: '20%', top: '20%', speed: 0.15 },
  { color: '#8b5cf6', size: 700, left: '70%', top: '25%', speed: 0.1 },
  { color: '#06b6d4', size: 650, left: '30%', top: '65%', speed: 0.2 },
  { color: '#6366f1', size: 750, left: '75%', top: '70%', speed: 0.12 },
]

const floatingOrbs = [
  { color: '#60a5fa', size: 250, left: '10%', top: '30%', speed: 0.4, opacity: 0.6 },
  { color: '#a78bfa', size: 200, left: '80%', top: '15%', speed: 0.35, opacity: 0.55 },
  { color: '#22d3ee', size: 180, left: '55%', top: '80%', speed: 0.5, opacity: 0.5 },
  { color: '#818cf8', size: 220, left: '25%', top: '50%', speed: 0.45, opacity: 0.65 },
  { color: '#38bdf8', size: 160, left: '90%', top: '55%', speed: 0.55, opacity: 0.5 },
  { color: '#c084fc', size: 190, left: '50%', top: '10%', speed: 0.38, opacity: 0.6 },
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
      {ambientOrbs.map((orb, i) => (
        <DriftingOrb key={`ambient-${i}`} orb={orb} smoothX={smoothX} smoothY={smoothY} blur={60} opacity={0.45} driftRange={80} driftSpeed={0.3} />
      ))}

      {floatingOrbs.map((orb, i) => (
        <DriftingOrb key={`float-${i}`} orb={orb} smoothX={smoothX} smoothY={smoothY} blur={40} opacity={orb.opacity} driftRange={150} driftSpeed={0.6} />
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

function useDrift(range, speed) {
  const [drift, setDrift] = useState({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const animRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    function pickTarget() {
      const angle = Math.random() * Math.PI * 2
      const dist = range * 0.5 + Math.random() * range * 0.5
      target.current = {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      }
      timer.current = setTimeout(pickTarget, 2000 + Math.random() * 3000)
    }

    function animate() {
      const lerp = 0.005 + speed * 0.01
      current.current.x += (target.current.x - current.current.x) * lerp
      current.current.y += (target.current.y - current.current.y) * lerp
      setDrift({ x: current.current.x, y: current.current.y })
      animRef.current = requestAnimationFrame(animate)
    }

    pickTarget()
    animRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animRef.current)
      clearTimeout(timer.current)
    }
  }, [range, speed])

  return drift
}

function DriftingOrb({ orb, smoothX, smoothY, blur, opacity, driftRange, driftSpeed }) {
  const mouseOffsetX = useTransform(smoothX, (v) => v * orb.speed)
  const mouseOffsetY = useTransform(smoothY, (v) => v * orb.speed)
  const drift = useDrift(driftRange, driftSpeed)

  const x = useTransform(mouseOffsetX, (v) => v + drift.x)
  const y = useTransform(mouseOffsetY, (v) => v + drift.y)

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: orb.left,
        top: orb.top,
        width: orb.size,
        height: orb.size,
        background: `radial-gradient(circle, ${orb.color} 0%, ${orb.color}90 25%, ${orb.color}30 50%, transparent 70%)`,
        filter: `blur(${blur}px)`,
        opacity,
        x,
        y,
        translate: '-50% -50%',
      }}
    />
  )
}

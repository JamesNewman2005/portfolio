import { useState, useEffect, useCallback } from 'react'
import { motion } from 'motion/react'

const name = 'James Newman'
const roles = ['A Python Developer', 'A Frontend Developer', 'A Backend Developer']

const TYPING_SPEED = 150
const DELETING_SPEED = 80
const PAUSE_AFTER_TYPE = 3000
const PAUSE_AFTER_DELETE = 800

function useTypewriter(strings) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const tick = useCallback(() => {
    const current = strings[index]

    if (!isDeleting) {
      setText(current.slice(0, text.length + 1))
      if (text.length + 1 === current.length) {
        setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE)
        return
      }
    } else {
      setText(current.slice(0, text.length - 1))
      if (text.length - 1 === 0) {
        setIsDeleting(false)
        setIndex((index + 1) % strings.length)
        return PAUSE_AFTER_DELETE
      }
    }
    return isDeleting ? DELETING_SPEED : TYPING_SPEED
  }, [text, index, isDeleting, strings])

  useEffect(() => {
    const delay = tick()
    if (delay == null) return
    const timeout = setTimeout(tick, delay)
    return () => clearTimeout(timeout)
  }, [tick])

  return text
}

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Name with staggered letter animation */}
      <motion.h1
        className="relative text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.04 } },
        }}
      >
        {name.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Typewriter roles */}
      <motion.div
        className="relative mt-6 h-8 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <span className="text-lg sm:text-xl text-muted font-medium">
          {typed}
        </span>
        <span className="inline-block w-[2px] h-6 bg-accent ml-0.5 animate-pulse" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          y: { delay: 1.5, duration: 1.5, repeat: Infinity },
        }}
      >
        <svg
          className="w-6 h-6 text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}

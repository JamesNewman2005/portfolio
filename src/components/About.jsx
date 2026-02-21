import { motion } from 'motion/react'
import {
  SiPython, SiJavascript, SiReact, SiNodedotjs,
  SiGit, SiGithubactions, SiDocker, SiTailwindcss,
} from 'react-icons/si'
import { FiCloud, FiCpu, FiZap, FiServer } from 'react-icons/fi'

const skills = [
  { label: 'Python', icon: SiPython },
  { label: 'JavaScript', icon: SiJavascript },
  { label: 'React', icon: SiReact },
  { label: 'Node.js', icon: SiNodedotjs },
  { label: 'Git', icon: SiGit },
  { label: 'CI/CD', icon: SiGithubactions },
  { label: 'Docker', icon: SiDocker },
  { label: 'REST APIs', icon: FiServer },
  { label: 'Tailwind CSS', icon: SiTailwindcss },
  { label: 'Automation', icon: FiZap },
  { label: 'Cloud', icon: FiCloud },
  { label: 'AI / ML', icon: FiCpu },
]

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-muted text-lg leading-relaxed mb-4">
              I'm James, a 20-year-old full-stack software engineer with a
              passion for building robust, production-ready systems. I work
              across the entire stack -from designing responsive frontends to
              architecting backend services and infrastructure.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              My skills span a wide range, from automation technologies and
              AI-driven pipelines to full-blown scalable systems with CI/CD,
              containerisation, and cloud deployment. I thrive on taking
              complex problems and engineering clean, maintainable solutions
              that actually ship.
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {skills.map(({ label, icon: Icon }) => (
              <motion.span
                key={label}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-card-border text-sm text-muted hover:text-accent hover:border-accent/50 transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
                {label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

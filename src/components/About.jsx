import { motion } from 'motion/react'

const skills = [
  'Python', 'JavaScript', 'React', 'Node.js',
  'Git', 'CI/CD', 'REST APIs', 'Tailwind CSS',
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
            <p className="text-muted text-lg leading-relaxed">
              I'm James, a 20-year-old full-time software engineer passionate about
              building things that solve real problems. From NFT automation to
              AI-powered content pipelines and production CI/CD systems, I love
              working across the stack and turning ideas into polished products.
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
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.3 }}
                className="px-4 py-2 rounded-full bg-card border border-card-border text-sm text-muted hover:text-accent hover:border-accent/50 transition-colors duration-200"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'motion/react'
import { FiGithub } from 'react-icons/fi'

const projects = [
  {
    title: 'MotionAIO',
    description:
      'An open-source NFT sniping bot for the VeVe marketplace. Automated detection and purchase of undervalued NFTs using real-time market analysis.',
    tech: ['Python'],
    github: 'https://github.com/JamesNewman2005/MotionAIO-Python',
  },
  {
    title: 'YouTube Automation AI',
    description:
      'An automated pipeline that identifies viral YouTube Shorts niches and generates high-quality scripts for content production.',
    tech: ['Python'],
    github: 'https://github.com/JamesNewman2005/youtube-automation-ai',
  },
  {
    title: 'Ziply CI/CD Pipeline',
    description:
      'A CI/CD pipeline automating testing and deployment workflows for the Ziply platform.',
    tech: ['JavaScript'],
    github: 'https://github.com/JamesNewman2005/ziply_ci_cd_pipeline',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative rounded-xl bg-card/80 backdrop-blur-sm border border-card-border p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)] flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent transition-colors duration-200"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <FiGithub className="w-5 h-5" />
                </a>
              </div>

              <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

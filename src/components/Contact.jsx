import { motion } from 'motion/react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const socials = [
  {
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/JamesNewman2005',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/james-newman-7156b53b1/',
  },
  {
    icon: FiMail,
    label: 'Email',
    href: 'mailto:jamienewman2005@gmail.com',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="text-muted text-lg mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Feel free to reach out if you'd like to connect.
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {socials.map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
              className="text-muted hover:text-accent transition-colors duration-200"
            >
              <Icon className="w-7 h-7" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

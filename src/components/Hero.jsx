import { motion } from 'framer-motion'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../data/content'
import './Hero.css'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <motion.div
        className="container hero-inner"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1 variants={item} className="hero-title">
          Hola, soy <span className="gradient-text">{profile.name}</span>
          <br />
          {profile.role}
        </motion.h1>

        <motion.p variants={item} className="hero-tagline">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="hero-actions">
          <a href="#trabajo" className="btn btn-primary">
            Ver mi trabajo <FiArrowUpRight />
          </a>
          <a href="#contacto" className="btn btn-ghost">
            Contactar
          </a>
        </motion.div>

        <motion.div variants={item} className="hero-stats">
          {profile.highlights.map((h) => (
            <div key={h.label} className="hero-stat">
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#sobre-mi"
        className="hero-scroll"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Desplázate hacia abajo"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  )
}

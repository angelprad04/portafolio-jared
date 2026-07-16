import { motion } from 'framer-motion'
import { profile } from '../data/content'
import profilePhoto from '../assets/profile.jpeg'
import './About.css'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="sobre-mi" className="section about">
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="about-card">
            <div className="about-card-initial">
              <img className="about-card-image" style={{ maskImage: 'radial-gradient(black 55%, transparent)' }} src={profilePhoto} alt="Jared Martínez" />
            </div>
          </div>
          <div className="about-visual-ring" aria-hidden="true" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span variants={fadeUp} className="section-tag">
            Sobre mí
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            Estrategia creativa con resultados medibles
          </motion.h2>

          {profile.bio.map((paragraph, i) => (
            <motion.p key={i} variants={fadeUp} className="about-paragraph">
              {paragraph}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="about-skills">
            {profile.skills.map((skill) => (
              <span key={skill} className="about-skill-pill">
                {skill}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

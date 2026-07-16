import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { workItems } from '../data/content'
import './Work.css'

export default function Work() {
  return (
    <section id="trabajo" className="section work">
      <div className="container">
        <span className="section-tag">Trabajo</span>
        <h2 className="section-heading">
          Proyectos que <span className="gradient-text">generan impacto</span>
        </h2>
        <p className="section-sub">
          Una selección de campañas y proyectos de marketing en los que he trabajado.
        </p>

        <div className="work-grid">
          {workItems.map((work, i) => (
            <motion.a
              href={work.link}
              target="_blank"
              key={work.id}
              className="work-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: (i % 2) * 0.1 }}
              whileHover="hover"
            >
              <div
                className={`work-card-media ${work.image ? 'has-image' : ''}`}
                style={{ background: work.image ? undefined : work.gradient }}
              >
                {work.image && <img src={work.image} alt={work.title} className="work-card-image" />}
                <motion.span
                  className="work-card-icon"
                  variants={{ hover: { scale: 1.1, rotate: 8 } }}
                  transition={{ duration: 0.3 }}
                >
                  <FiArrowUpRight />
                </motion.span>
              </div>
              <div className="work-card-body">
                <span className="work-card-category">{work.category}</span>
                <h3>{work.title}</h3>
                <p>{work.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

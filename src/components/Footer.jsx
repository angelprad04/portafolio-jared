import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { profile, socialLinks } from '../data/content'
import './Footer.css'

export default function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container footer-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="footer-cta"
        >
          <h2 className="section-heading">
            ¿Listos para crear <span className="gradient-text">algo memorable?</span>
          </h2>
          <p className="section-sub">
            Escríbeme y hablemos sobre tu próxima campaña o proyecto de marca.
          </p>
          <a href="mailto:martineznavarrojareddavid@gmail.com" className="btn btn-primary footer-email">
            martineznavarrojareddavid@gmail.com <FiArrowUpRight />
          </a>
        </motion.div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. Todos los derechos reservados.</span>
          <div className="footer-social">
            {socialLinks.map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                {link.platform}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-credit">
          <span>
            Página creada por:{' '}
            <a href="https://github.com/angelprad04" target="_blank" rel="noreferrer">
              <FiGithub /> angelprad04
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

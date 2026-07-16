import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Navbar.css'

const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#promos', label: 'Promociones' },
  { href: '#trabajo', label: 'Trabajo' },
  { href: '#social', label: 'Redes' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo">
          JD Martínez<span className="gradient-text">.</span>
        </a>

        <nav className="navbar-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="btn btn-primary navbar-cta">
          Hablemos
        </a>

        <button
          className={`navbar-toggle ${open ? 'is-open' : ''}`}
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <motion.nav
          className="navbar-mobile"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  )
}

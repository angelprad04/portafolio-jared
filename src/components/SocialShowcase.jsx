import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiChevronLeft,
  FiChevronRight,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMusic,
  FiPlay,
} from 'react-icons/fi'
import { socialLinks, videos } from '../data/content'
import './SocialShowcase.css'

const iconMap = {
  instagram: FiInstagram,
  linkedin: FiLinkedin,
  mail: FiMail,
}

const AUTOSCROLL_SPEED = 0.6 // px por frame (~36px/s)
const AUTOSCROLL_EDGE_PAUSE_MS = 800 // pausa al llegar a un extremo antes de rebotar

export default function SocialShowcase() {
  const videoTrackRef = useRef(null)
  const [isVideoPaused, setIsVideoPaused] = useState(false)
  const scrollDirectionRef = useRef(1)
  const resumeAtRef = useRef(0)

  const scrollVideos = (direction) => {
    const el = videoTrackRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.9 })
  }

  useEffect(() => {
    const el = videoTrackRef.current
    if (!el || isVideoPaused) return undefined

    let rafId

    const tick = (now) => {
      const maxScroll = el.scrollWidth - el.clientWidth
      if (maxScroll > 0 && now >= resumeAtRef.current) {
        let next = el.scrollLeft + AUTOSCROLL_SPEED * scrollDirectionRef.current

        if (next >= maxScroll) {
          next = maxScroll
          scrollDirectionRef.current = -1
          resumeAtRef.current = now + AUTOSCROLL_EDGE_PAUSE_MS
        } else if (next <= 0) {
          next = 0
          scrollDirectionRef.current = 1
          resumeAtRef.current = now + AUTOSCROLL_EDGE_PAUSE_MS
        }

        el.scrollTo({ left: next, behavior: 'instant' })
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isVideoPaused])

  return (
    <section id="social" className="section social">
      <div className="container">
        <span className="section-tag">Redes & Video</span>
        <h2 className="section-heading">
          Sígueme y mira <span className="gradient-text">el contenido en acción</span>
        </h2>
        <p className="section-sub">
          Enlaces directos a mis publicaciones de Instagram y piezas de video destacadas.
        </p>

        <div className="social-links">
          {socialLinks.map((link, i) => {
            const Icon = iconMap[link.icon] ?? FiInstagram
            return (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="social-link-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <span className="social-link-icon">
                  <Icon />
                </span>
                <span>
                  <strong>{link.platform}</strong>
                  <small>{link.label}</small>
                </span>
              </motion.a>
            )
          })}
        </div>

        <div
          className="video-carousel"
          onMouseEnter={() => setIsVideoPaused(true)}
          onMouseLeave={() => setIsVideoPaused(false)}
          onTouchStart={() => setIsVideoPaused(true)}
          onTouchEnd={() => setIsVideoPaused(false)}
        >
          <button
            className="video-nav-btn video-nav-btn-left"
            onClick={() => scrollVideos(-1)}
            aria-label="Videos anteriores"
          >
            <FiChevronLeft />
          </button>

          <div className="video-grid" ref={videoTrackRef}>
            {videos.map((video, i) => {
              const isLink = Boolean(video.url)
              const Wrapper = isLink ? motion.a : motion.div
              const linkProps = isLink ? { href: video.url, target: '_blank', rel: 'noreferrer' } : {}

              const placeholderStyle = video.background
                ? {
                  backgroundImage: `url(${video.background})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }
                : { background: video.gradient }

              return (
                <Wrapper
                  key={video.id}
                  className="video-card"
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={isLink ? { y: -6 } : undefined}
                  {...linkProps}
                >
                  <div className="video-placeholder" style={placeholderStyle}>
                    <motion.span
                      className="video-play"
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.94 }}
                    >
                      <FiPlay />
                    </motion.span>
                    {isLink && (
                      <span className="video-ig-badge">
                        <FiInstagram />
                      </span>
                    )}
                  </div>
                  <p className="video-title">{video.title}</p>
                </Wrapper>
              )
            })}
          </div>

          <button
            className="video-nav-btn video-nav-btn-right"
            onClick={() => scrollVideos(1)}
            aria-label="Videos siguientes"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section >
  )
}

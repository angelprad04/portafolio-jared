import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiBookmark,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiMessageCircle,
  FiMoreHorizontal,
  FiSend,
} from 'react-icons/fi'
import { instagramPosts } from '../data/content'
import './Carousel.css'

const SLIDE_AUTOPLAY_MS = 3400

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction >= 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction >= 0 ? -60 : 60 }),
}

export default function Carousel() {
  const [postIndex, setPostIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const post = instagramPosts[postIndex]
  const slide = post.slides[slideIndex]
  const totalSlides = post.slides.length

  const stepPost = (delta) => {
    setDirection(delta)
    setPostIndex((prev) => (prev + delta + instagramPosts.length) % instagramPosts.length)
    setSlideIndex(0)
  }

  const goToPost = (target) => {
    setDirection(target > postIndex ? 1 : -1)
    setPostIndex(target)
    setSlideIndex(0)
  }

  const stepSlide = (delta) => {
    setDirection(delta)
    setSlideIndex((prev) => (prev + delta + totalSlides) % totalSlides)
  }

  // Si ya estás en el primer/último slide de la publicación, seguir en esa dirección
  // pasa a la publicación anterior/siguiente en vez de quedarse sin hacer nada.
  const stepSlideOrPost = (delta) => {
    const atLastSlide = delta > 0 && slideIndex >= totalSlides - 1
    const atFirstSlide = delta < 0 && slideIndex <= 0
    if (atLastSlide || atFirstSlide) {
      stepPost(delta)
    } else {
      stepSlide(delta)
    }
  }

  useEffect(() => {
    if (isPaused) return undefined
    const timer = setInterval(() => {
      setSlideIndex((prev) => {
        const isLastSlide = prev + 1 >= instagramPosts[postIndex].slides.length
        if (isLastSlide) {
          setDirection(1)
          setPostIndex((p) => (p + 1) % instagramPosts.length)
          return 0
        }
        setDirection(1)
        return prev + 1
      })
    }, SLIDE_AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [isPaused, postIndex])

  return (
    <section id="promos" className="section promos">
      <div className="container">
        <span className="section-tag">Promociones</span>
        <h2 className="section-heading">
          Campañas que <span className="gradient-text">llaman la atención</span>
        </h2>
        <p className="section-sub">
          Artes promocionales tal como se ven en Instagram — navega entre publicaciones y desliza
          dentro de cada una para ver todas mis piezas.
        </p>

        <div
          className="ig-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <button
            className="ig-nav-btn ig-nav-btn-left"
            onClick={() => stepPost(-1)}
            aria-label="Publicación anterior"
          >
            <FiChevronLeft />
          </button>

          <div className="ig-phone">
            <div className="ig-post">
              <div className="ig-post-header">
                <span className="ig-post-avatar">{post.handle.replace('@', '').charAt(0).toUpperCase()}</span>
                <div className="ig-post-headertext">
                  <strong>{post.handle}</strong>
                  <small>{post.title}</small>
                </div>
                <FiMoreHorizontal className="ig-post-more" />
              </div>

              <div className="ig-post-media">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={`${post.id}-${slide.id}`}
                    className="ig-slide"
                    style={{ background: slide.image ? undefined : slide.gradient }}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragStart={() => setIsPaused(true)}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) stepSlideOrPost(1)
                      else if (info.offset.x > 60) stepSlideOrPost(-1)
                      setIsPaused(false)
                    }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect()
                      const isRightHalf = e.clientX - rect.left > rect.width / 2
                      stepSlideOrPost(isRightHalf ? 1 : -1)
                    }}
                  >
                    {slide.image && <img src={slide.image} alt={post.title} className="ig-slide-image" />}
                  </motion.div>
                </AnimatePresence>

                {post.link && (
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noreferrer"
                    className="ig-post-link-btn"
                    aria-label={`Ver "${post.title}" en Instagram`}
                    data-tooltip="Ver con mayor calidad en Canva"
                  >
                    <FiArrowUpRight />
                  </a>
                )}

                {totalSlides > 1 && (
                  <>
                    <span className="ig-counter-badge">
                      {slideIndex + 1}/{totalSlides}
                    </span>

                    <button
                      className="ig-slide-arrow ig-slide-arrow-left"
                      onClick={() => stepSlide(-1)}
                      aria-label="Página anterior de la publicación"
                    >
                      <FiChevronLeft />
                    </button>
                    <button
                      className="ig-slide-arrow ig-slide-arrow-right"
                      onClick={() => stepSlide(1)}
                      aria-label="Página siguiente de la publicación"
                    >
                      <FiChevronRight />
                    </button>

                    <div className="ig-slide-dots">
                      {post.slides.map((s, i) => (
                        <span key={s.id} className={`ig-slide-dot ${i === slideIndex ? 'is-active' : ''}`} />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="ig-post-actions">
                <FiHeart />
                <FiMessageCircle />
                <FiSend />
                <FiBookmark className="ig-spacer" />
              </div>

              <p className="ig-post-caption">
                <strong>{post.handle}</strong>
                {post.caption}
              </p>
            </div>
          </div>

          <button
            className="ig-nav-btn ig-nav-btn-right"
            onClick={() => stepPost(1)}
            aria-label="Publicación siguiente"
          >
            <FiChevronRight />
          </button>
        </div>

        <div className="ig-post-dots">
          {instagramPosts.map((item, i) => (
            <button
              key={item.id}
              className={`ig-post-dot ${i === postIndex ? 'is-active' : ''}`}
              onClick={() => goToPost(i)}
              aria-label={`Ir a la publicación ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

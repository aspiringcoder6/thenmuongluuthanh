import { Children, useCallback, useEffect, useRef, useState } from 'react'

export default function Carousel({ label, children, size = 'three', autoPlay = false }) {
  const track = useRef(null)
  const [overflow, setOverflow] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const slideCount = Children.count(children)

  const move = useCallback((direction) => {
    const slider = track.current
    const max = slider.scrollWidth - slider.clientWidth
    const slides = slider.children
    if (max <= 1 || slides.length < 2) return

    const step = slides[1].offsetLeft - slides[0].offsetLeft
    const atEdge = direction < 0 ? slider.scrollLeft < 2 : slider.scrollLeft >= max - 2
    const destination = atEdge ? (direction < 0 ? max : 0) : slider.scrollLeft + direction * step
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    slider.scrollTo({ left: destination, behavior: reducedMotion ? 'instant' : 'smooth' })
  }, [])

  useEffect(() => {
    const slider = track.current
    const measure = () => setOverflow(slider.scrollWidth - slider.clientWidth > 1)
    const observer = new ResizeObserver(measure)
    observer.observe(slider)
    measure()
    return () => observer.disconnect()
  }, [slideCount])

  useEffect(() => {
    if (!autoPlay || !overflow || paused || hovered || focused) return
    const timer = window.setInterval(() => move(1), 4500)
    return () => window.clearInterval(timer)
  }, [autoPlay, overflow, paused, hovered, focused, move])

  return (
    <div className={`carousel carousel--${size}`} role="region" aria-label={label}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}>
      <div className="carousel-frame">
        <button type="button" className="carousel-arrow" disabled={!overflow} onClick={() => move(-1)} aria-label={`Trước: ${label}`}>‹</button>
        <ul className="carousel-track" ref={track}>{children}</ul>
        <button type="button" className="carousel-arrow" disabled={!overflow} onClick={() => move(1)} aria-label={`Sau: ${label}`}>›</button>
      </div>
      {autoPlay && overflow && (
        <button type="button" className="carousel-pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Bật tự động chuyển ảnh' : 'Tạm dừng chuyển ảnh'}
        </button>
      )}
    </div>
  )
}

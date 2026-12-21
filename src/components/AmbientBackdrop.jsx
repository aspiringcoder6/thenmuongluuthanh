import { useEffect, useRef } from 'react'

// Each pattern uses percentage positions to fit both desktop and mobile layouts.
const heroLights = [
  [4, 16, 3, 18, -7], [10, 34, 2, 22, -15], [13, 68, 4, 19, -3],
  [18, 9, 2, 17, -10], [22, 55, 2, 25, -23], [27, 32, 3, 20, -17],
  [31, 83, 2, 23, -4], [38, 13, 3, 21, -14], [44, 59, 2, 24, -9],
  [49, 28, 3, 16, -12], [54, 76, 4, 22, -19], [60, 8, 2, 20, -2],
  [64, 42, 3, 24, -20], [70, 66, 2, 18, -6], [76, 26, 4, 22, -11],
  [82, 11, 3, 23, -18], [85, 78, 2, 16, -13], [89, 53, 3, 19, -8],
  [94, 31, 2, 22, -5], [96, 68, 3, 21, -17],
  [6, 85, 2, 23, -6], [15, 25, 2, 19, -12], [24, 78, 3, 26, -19],
  [35, 48, 2, 24, -8], [43, 87, 2, 21, -14], [57, 37, 3, 20, -4],
  [66, 86, 2, 27, -21], [79, 50, 3, 19, -9], [92, 89, 2, 25, -16],
]

const heroNotes = [
  ['♪', 7, 52, 34, 20, -5],
  ['♫', 21, 19, 26, 24, -17],
  ['♪', 72, 15, 35, 22, -12],
  ['♫', 89, 43, 45, 26, -3],
  ['♩', 76, 75, 28, 21, -14],
  ['♬', 37, 21, 25, 26, -9],
  ['♪', 51, 83, 23, 23, -16],
  ['♩', 95, 77, 30, 28, -21],
]

const heroSparkles = [
  [8, 10, 13, 16, -6], [17, 44, 9, 19, -12], [30, 14, 12, 18, -3],
  [34, 74, 10, 22, -15], [53, 21, 13, 20, -9], [68, 84, 11, 21, -17],
  [84, 28, 14, 17, -5], [94, 56, 10, 19, -13],
]

const heroHalos = [
  [12, 29, 180, 29, -8], [47, 77, 160, 34, -19], [87, 31, 205, 31, -14],
]

const sectionLights = [
  [2.5, 14, 2.5, 25, -9], [96.5, 10, 2, 28, -7],
  [4.5, 43, 2, 30, -15], [95.5, 45, 2.5, 27, -20],
  [2, 76, 2, 29, -12], [97, 78, 2.5, 26, -4],
  [6, 92, 2, 31, -23], [94, 92, 2, 25, -13],
  [5.5, 24, 1.5, 27, -4], [94, 25, 2, 31, -19],
  [2.5, 56, 2, 26, -17], [97.5, 61, 2, 28, -8],
  [12, 67, 1.5, 30, -12], [88, 16, 1.5, 29, -21],
]

const sectionNotes = [
  ['♪', 3, 28, 24, 30, -16],
  ['♫', 97, 44, 27, 34, -11],
  ['♩', 3.5, 72, 21, 32, -22],
  ['♬', 95, 86, 21, 31, -6],
]

const sectionSparkles = [
  [4, 12, 9, 23, -9], [96, 19, 10, 26, -17], [3, 52, 8, 24, -4],
  [97, 73, 9, 27, -21], [7, 88, 7, 25, -13],
]

const sectionHalos = [
  [3, 26, 125, 33, -16], [97, 71, 150, 36, -9],
]

function placement(x, y, size, duration, delay) {
  return { left: `${x}%`, top: `${y}%`, '--ambient-size': `${size}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }
}

export default function AmbientBackdrop({ subtle = false }) {
  const backdropRef = useRef(null)
  const lights = subtle ? sectionLights : heroLights
  const notes = subtle ? sectionNotes : heroNotes
  const sparkles = subtle ? sectionSparkles : heroSparkles
  const halos = subtle ? sectionHalos : heroHalos

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const backdrop = backdropRef.current
    const observer = new IntersectionObserver(([entry]) => {
      backdrop.dataset.active = String(entry.isIntersecting)
    }, { rootMargin: '100px 0px' })

    observer.observe(backdrop)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={backdropRef} className={subtle ? 'ambient-backdrop ambient-backdrop--subtle' : 'ambient-backdrop'} aria-hidden="true">
      <div className="ambient-field">
        <div className="ambient-halos">
          {halos.map(([x, y, size, duration, delay]) => (
            <span className="ambient-halo" key={x} style={placement(x, y, size, duration, delay)} />
          ))}
        </div>
        <div className="ambient-lights">
          {lights.map(([x, y, size, duration, delay]) => (
            <span className="ambient-light" key={`${x}-${y}`} style={placement(x, y, size, duration, delay)} />
          ))}
        </div>
        <div className="ambient-sparkles">
          {sparkles.map(([x, y, size, duration, delay]) => (
            <span className="ambient-sparkle" key={x} style={placement(x, y, size, duration, delay)} />
          ))}
        </div>
        <div className="ambient-notes">
          {notes.map(([note, x, y, size, duration, delay]) => (
            <span className="ambient-note" key={x} style={placement(x, y, size, duration, delay)}>{note}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

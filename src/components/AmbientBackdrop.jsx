// Positions are percentages of the area so the patterns scale with the layout.
const heroLights = [
  [4, 16, 3, 18, -7], [10, 34, 2, 22, -15], [13, 68, 4, 19, -3],
  [18, 9, 2, 17, -10], [22, 55, 2, 25, -23], [27, 32, 3, 20, -17],
  [31, 83, 2, 23, -4], [38, 13, 3, 21, -14], [44, 59, 2, 24, -9],
  [49, 28, 3, 16, -12], [54, 76, 4, 22, -19], [60, 8, 2, 20, -2],
  [64, 42, 3, 24, -20], [70, 66, 2, 18, -6], [76, 26, 4, 22, -11],
  [82, 11, 3, 23, -18], [85, 78, 2, 16, -13], [89, 53, 3, 19, -8],
  [94, 31, 2, 22, -5], [96, 68, 3, 21, -17],
]

const heroNotes = [
  ['♪', 7, 52, 34, 20, -5],
  ['♫', 21, 19, 26, 24, -17],
  ['♪', 72, 15, 35, 22, -12],
  ['♫', 89, 43, 45, 26, -3],
  ['♩', 76, 75, 28, 21, -14],
]

const sectionLights = [
  [2.5, 14, 2.5, 25, -9], [96.5, 10, 2, 28, -7],
  [4.5, 43, 2, 30, -15], [95.5, 45, 2.5, 27, -20],
  [2, 76, 2, 29, -12], [97, 78, 2.5, 26, -4],
  [11, 93, 1.5, 31, -23], [89, 92, 1.5, 25, -13],
]

const sectionNotes = [
  ['♪', 3, 31, 23, 28, -16],
  ['♫', 97, 66, 24, 32, -11],
]

function placement(x, y, size, duration, delay) {
  return { left: `${x}%`, top: `${y}%`, '--ambient-size': `${size}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }
}

export default function AmbientBackdrop({ subtle = false }) {
  const lights = subtle ? sectionLights : heroLights
  const notes = subtle ? sectionNotes : heroNotes

  return (
    <div className={subtle ? 'ambient-backdrop ambient-backdrop--subtle' : 'ambient-backdrop'} aria-hidden="true">
      <div className="ambient-lights">
        {lights.map(([x, y, size, duration, delay]) => (
          <span className="ambient-light" key={x} style={placement(x, y, size, duration, delay)} />
        ))}
      </div>
      <div className="ambient-notes">
        {notes.map(([note, x, y, size, duration, delay]) => (
          <span className="ambient-note" key={x} style={placement(x, y, size, duration, delay)}>{note}</span>
        ))}
      </div>
    </div>
  )
}

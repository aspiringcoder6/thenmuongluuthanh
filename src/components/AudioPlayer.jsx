import { useEffect, useRef, useState } from 'react'

const barCount = 36
const bars = Array.from({ length: barCount }, (_, index) => index)
let audioContext

function createAudioGraph(player) {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null

  const context = audioContext ??= new AudioContext()
  const gain = context.createGain()
  const analyser = context.createAnalyser()
  analyser.fftSize = 2048
  analyser.minDecibels = -78
  analyser.maxDecibels = -16
  analyser.smoothingTimeConstant = 0.75

  const samples = new Uint8Array(analyser.frequencyBinCount)
  const lastBin = samples.length - 1
  const bins = Array.from({ length: barCount + 1 }, (_, index) => {
    const frequency = 60 * (12_000 / 60) ** (index / barCount)
    return Math.min(lastBin, Math.floor(frequency * analyser.fftSize / context.sampleRate))
  })

  const source = context.createMediaElementSource(player)
  source.connect(gain).connect(analyser).connect(context.destination)
  return { context, source, gain, analyser, samples, bins }
}

function formatTime(time) {
  const seconds = Math.floor(time)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function VolumeIcon({ muted }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4z" />
      {muted ? <path d="m15 9 6 6m0-6-6 6" /> : <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />}
    </svg>
  )
}

export default function AudioPlayer({ label, src, description }) {
  const player = useRef(null)
  const wave = useRef(null)
  const graph = useRef(null)
  const frame = useRef(0)
  const lastVolume = useRef(100)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [volume, setVolume] = useState(100)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const muted = volume === 0

  useEffect(() => () => {
    cancelAnimationFrame(frame.current)
    graph.current?.source.disconnect()
    graph.current?.gain.disconnect()
    graph.current?.analyser.disconnect()
  }, [])

  function stopMeter() {
    cancelAnimationFrame(frame.current)
    for (const bar of wave.current.children) bar.style.removeProperty('--level')
  }

  function startMeter() {
    if (!graph.current) return
    stopMeter()

    const { analyser, samples, bins } = graph.current
    const elements = wave.current.children
    let lastDraw = 0

    function update(now) {
      if (now - lastDraw >= 30) {
        lastDraw = now
        analyser.getByteFrequencyData(samples)
        for (const index of bars) {
          const start = bins[index]
          const end = Math.max(start + 1, bins[index + 1])
          let peak = 0
          for (let bin = start; bin < end; bin++) peak = Math.max(peak, samples[bin])
          elements[index].style.setProperty('--level', (peak / 255).toFixed(2))
        }
      }
      frame.current = requestAnimationFrame(update)
    }

    frame.current = requestAnimationFrame(update)
  }

  function stopPlayback() {
    setPlaying(false)
    stopMeter()
  }

  function setOutputVolume(value) {
    setVolume(value)
    if (value > 0) lastVolume.current = value
    if (graph.current) {
      graph.current.gain.gain.value = value / 100
      player.current.volume = 1
    } else {
      player.current.volume = value / 100
    }
  }

  function showPlaybackError() {
    setFailed(true)
    stopPlayback()
  }

  async function togglePlayback() {
    const element = player.current
    if (!element.paused) {
      element.pause()
      return
    }

    setFailed(false)
    try {
      graph.current ??= createAudioGraph(element)
    } catch {
      // Keep the media element usable if the analyser is unavailable.
    }
    setOutputVolume(volume)

    try {
      const context = graph.current?.context
      await Promise.all([context?.resume(), element.play()])
    } catch (error) {
      if (error.name === 'AbortError') return
      element.pause()
      showPlaybackError()
    }
  }

  return (
    <div className="audio-slot" role="group" aria-label={label}>
      <div className="audio-slot-label">
        <span className="audio-icon" aria-hidden="true">♫</span>
        <div>
          <div>{label}</div>
          {description && <small>{description}</small>}
        </div>
      </div>
      <div className="audio-wave" ref={wave} aria-hidden="true">
        {bars.map((index) => <i key={index} />)}
      </div>
      <div className="audio-controls">
        <button type="button" className="audio-play" aria-label={playing ? 'Tạm dừng' : 'Phát'} disabled={!src} onClick={togglePlayback}>
          <span className={playing ? 'audio-pause-icon' : 'audio-play-icon'} aria-hidden="true" />
        </button>
        <div className="audio-progress">
          <input
            className="audio-range"
            type="range"
            aria-label="Vị trí phát"
            aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
            min={0}
            max={duration || 1}
            step="any"
            value={time}
            disabled={!duration}
            style={{ '--range-progress': `${duration ? time / duration * 100 : 0}%` }}
            onChange={(event) => {
              const position = event.currentTarget.valueAsNumber
              player.current.currentTime = position
              setTime(position)
            }}
          />
          <div className="audio-times"><span>{formatTime(time)}</span><span>{duration ? formatTime(duration) : '–:––'}</span></div>
        </div>
        <div className="audio-volume">
          <button type="button" className="audio-mute" aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} onClick={() => setOutputVolume(muted ? lastVolume.current : 0)}>
            <VolumeIcon muted={muted} />
          </button>
          <input
            className="audio-range"
            type="range"
            aria-label="Âm lượng"
            aria-valuetext={`${volume}%`}
            min={0}
            max={100}
            value={volume}
            style={{ '--range-progress': `${volume}%` }}
            onChange={(event) => setOutputVolume(event.currentTarget.valueAsNumber)}
          />
        </div>
      </div>
      {failed && <small role="status">Chưa phát được âm thanh. Vui lòng thử lại.</small>}
      <audio
        ref={player}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPlaying={startMeter}
        onWaiting={stopMeter}
        onPause={stopPlayback}
        onEnded={stopPlayback}
        onError={showPlaybackError}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
      />
    </div>
  )
}

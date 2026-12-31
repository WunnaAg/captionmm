import { useEffect, useState } from 'react'

// The sample is an illustration, not a video file, so this keeps the time.
export function useSamplePlayer(duration: number) {
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [scrubbing, setScrubbing] = useState(false)

  const ended = time >= duration
  const running = playing && !scrubbing && !ended

  useEffect(() => {
    if (!running) return

    let previous = performance.now()

    let frame = requestAnimationFrame(function update(now) {
      const elapsed = Math.max(now - previous, 0) / 1000

      previous = now
      setTime((current) => Math.min(current + elapsed, duration))

      frame = requestAnimationFrame(update)
    })

    return () => cancelAnimationFrame(frame)
  }, [running, duration])

  // Stop at the end, unless the slider is still being dragged.
  if (playing && ended && !scrubbing) setPlaying(false)

  function togglePlay() {
    if (!playing && ended) setTime(0)

    setPlaying(!playing)
  }

  // Hold the time still while the slider is dragged, then carry on from there.
  function startScrubbing() {
    setScrubbing(true)

    const stop = () => {
      setScrubbing(false)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }

    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }

  return { time, playing, togglePlay, seek: setTime, startScrubbing }
}

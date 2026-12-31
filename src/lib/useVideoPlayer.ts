import { useEffect, useRef, useState } from 'react'

// Keeps React's time and play state in sync with a <video> element.
export function useVideoPlayer(duration: number) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [resumeAfterScrub, setResumeAfterScrub] = useState(false)

  // The video's own timeupdate event is too slow (about 4 a second) for captions.
  useEffect(() => {
    if (!playing) return

    let frame = requestAnimationFrame(function update() {
      if (videoRef.current) setTime(videoRef.current.currentTime)

      frame = requestAnimationFrame(update)
    })

    return () => cancelAnimationFrame(frame)
  }, [playing])

  function play() {
    // Rejects if the video is paused or removed before it starts.
    videoRef.current?.play().catch(() => {})
  }

  function pause() {
    videoRef.current?.pause()
  }

  function seek(newTime: number) {
    const target = Math.min(newTime, duration)

    if (videoRef.current) videoRef.current.currentTime = target

    setTime(target)
  }

  // Pause while the slider is dragged, then carry on from there.
  function startScrubbing() {
    if (!playing) return

    pause()
    setResumeAfterScrub(true)

    const stop = () => {
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
      setResumeAfterScrub(false)
      play()
    }

    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }

  return {
    time,
    playing: playing || resumeAfterScrub,
    togglePlay: playing ? pause : play,
    pause,
    seek,
    startScrubbing,

    videoProps: {
      ref: videoRef,
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onTimeUpdate: () => {
        if (videoRef.current) setTime(videoRef.current.currentTime)
      },
    },
  }
}

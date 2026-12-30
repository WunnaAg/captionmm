import { useEffect, useRef, useState } from 'react'

import { findCaptionIndex, type Caption, type CaptionStyle } from '../../captions'
import type { Content } from '../../content'
import { sample } from '../../samples'
import { CaptionList } from './CaptionList'
import { PlayerBar } from './PlayerBar'
import { StyleControls } from './StyleControls'
import { TestVideoPicker } from './TestVideoPicker'
import { VideoPreview } from './VideoPreview'

type Props = {
  text: Content['demo']
}

export function CaptionEditor({ text }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const [captions, setCaptions] = useState<Caption[]>([])
  const [style, setStyle] = useState<CaptionStyle>({
    size: 'medium',
    colour: 'yellow',
    background: 'box',
  })

  const [testVideoUrl, setTestVideoUrl] = useState<string | null>(null)
  const [videoDuration, setVideoDuration] = useState<number | null>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)

  const videoUrl = testVideoUrl ?? sample.videoUrl
  const duration = videoDuration ?? captions.at(-1)?.end ?? 0
  const activeIndex = findCaptionIndex(captions, time)

  useEffect(() => {
    let cancelled = false

    sample
      .loadCaptions()
      .then((loaded) => {
        if (!cancelled) setCaptions(loaded)
      })
      .catch((error: unknown) => console.error('Could not load the sample captions', error))

    return () => {
      cancelled = true
    }
  }, [])

  // Free the previous test video when it is replaced or the editor closes.
  useEffect(() => {
    if (!testVideoUrl) return

    return () => URL.revokeObjectURL(testVideoUrl)
  }, [testVideoUrl])

  // The video's own timeupdate event is too slow (about 4 a second) for captions.
  useEffect(() => {
    if (!playing) return

    let frame = requestAnimationFrame(function update() {
      if (videoRef.current) setTime(videoRef.current.currentTime)

      frame = requestAnimationFrame(update)
    })

    return () => cancelAnimationFrame(frame)
  }, [playing])

  function resetPlayer() {
    setVideoDuration(null)
    setPlaying(false)
    setTime(0)
  }

  function chooseTestVideo(file: File) {
    resetPlayer()
    setVideoFailed(false)
    setTestVideoUrl(URL.createObjectURL(file))
  }

  function handleVideoError() {
    resetPlayer()
    setVideoFailed(true)
    setTestVideoUrl(null)
  }

  function seek(newTime: number) {
    if (videoRef.current) videoRef.current.currentTime = newTime

    setTime(newTime)
  }

  function togglePlay() {
    const video = videoRef.current

    if (!video) return

    if (video.paused) {
      // Rejects if the video is replaced before it starts. onError covers bad files.
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  function startEditing(index: number) {
    videoRef.current?.pause()

    // Show the line being edited on the video.
    if (index !== activeIndex) seek(captions[index].start)
  }

  function changeText(index: number, newText: string) {
    setCaptions((current) =>
      current.map((caption, i) => (i === index ? { ...caption, text: newText } : caption)),
    )
  }

  return (
    <div className="on-dark grid overflow-hidden rounded-3xl bg-green text-white lg:grid-cols-[55fr_45fr]">
      <div className="flex min-w-0 flex-col bg-night">
        <VideoPreview
          videoRef={videoRef}
          videoUrl={videoUrl}
          caption={captions[activeIndex]?.text ?? ''}
          style={style}
          onDurationChange={setVideoDuration}
          onPlayingChange={setPlaying}
          onError={handleVideoError}
        />

        <PlayerBar
          text={text}
          captions={captions}
          time={time}
          duration={duration}
          playing={playing}
          canPlay={videoUrl !== null}
          onTogglePlay={togglePlay}
          onSeek={seek}
        />

        <TestVideoPicker text={text} failed={videoFailed} onChoose={chooseTestVideo} />
      </div>

      <div className="flex min-w-0 flex-col justify-center p-3 sm:p-6">
        <p className="px-3 pt-2 pb-3 font-semibold">{text.note}</p>

        <CaptionList
          text={text}
          captions={captions}
          activeIndex={activeIndex}
          onSeek={seek}
          onStartEditing={startEditing}
          onChangeText={changeText}
        />

        <StyleControls text={text} style={style} onChange={setStyle} />
      </div>
    </div>
  )
}

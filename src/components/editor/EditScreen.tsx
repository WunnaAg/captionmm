import { useState } from 'react'

import { findCaptionIndex, type Caption } from '../../captions'
import type { EditorContent, Language } from '../../content'
import type { UploadedVideo } from '../../lib/readVideo'
import { useVideoPlayer } from '../../lib/useVideoPlayer'
import { PlayerControls } from '../PlayerControls'
import { CaptionsTab } from './CaptionsTab'
import { EditToolbar } from './EditToolbar'
import { SettingsTabs } from './SettingsTabs'
import { VideoStage } from './VideoStage'

type Props = {
  text: EditorContent
  language: Language
  uploadsLeft: number
  video: UploadedVideo
  initialCaptions: Caption[]
  onStartOver: () => void
}

export function EditScreen({
  text,
  language,
  uploadsLeft,
  video,
  initialCaptions,
  onStartOver,
}: Props) {
  const [captions, setCaptions] = useState(initialCaptions)
  const player = useVideoPlayer(video.duration)

  const activeIndex = findCaptionIndex(captions, player.time)

  function changeText(index: number, newText: string) {
    setCaptions((current) =>
      current.map((caption, i) => (i === index ? { ...caption, text: newText } : caption)),
    )
  }

  function startEditing(index: number) {
    // Otherwise the video plays on to the next caption while you type.
    player.pause()
    player.seek(captions[index].start)
  }

  return (
    <>
      <EditToolbar
        text={text}
        language={language}
        uploadsLeft={uploadsLeft}
        onStartOver={onStartOver}
      />

      <div className="on-dark mt-5 grid overflow-hidden rounded-3xl bg-green text-white lg:grid-cols-[57fr_43fr]">
        <section aria-label={text.video} className="min-w-0 p-5">
          <p className="mb-3 truncate text-lg font-semibold">{video.name}</p>

          <VideoStage
            video={video}
            videoProps={player.videoProps}
            caption={captions[activeIndex]?.text ?? ''}
          />

          <PlayerControls
            labels={text}
            time={player.time}
            duration={video.duration}
            playing={player.playing}
            onTogglePlay={player.togglePlay}
            onSeek={player.seek}
            onScrubStart={player.startScrubbing}
          />
        </section>

        <section aria-label={text.settings} className="min-w-0 bg-panel p-5">
          <SettingsTabs labels={text.tabs} label={text.settings}>
            <CaptionsTab
              text={text}
              captions={captions}
              activeIndex={activeIndex}
              onSeek={player.seek}
              onStartEditing={startEditing}
              onChangeText={changeText}
            />
          </SettingsTabs>
        </section>
      </div>
    </>
  )
}

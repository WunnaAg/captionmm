import { useState } from 'react'

import { findCaptionIndex, type Caption } from '../../captions'
import type { EditorContent, Language } from '../../content'
import { defaultCaptionStyle, type CaptionStyle } from '../../lib/captionStyle'
import type { UploadedVideo } from '../../lib/readVideo'
import { useVideoPlayer } from '../../lib/useVideoPlayer'
import { PlayerControls } from '../PlayerControls'
import { AnimationTab } from './AnimationTab'
import { CaptionsTab } from './CaptionsTab'
import { EditToolbar } from './EditToolbar'
import { SettingsTabs } from './SettingsTabs'
import { StyleTab } from './StyleTab'
import { TextTab } from './TextTab'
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
  const [style, setStyle] = useState(defaultCaptionStyle)
  const [replays, setReplays] = useState(0)

  const player = useVideoPlayer(video.duration)

  const activeIndex = findCaptionIndex(captions, player.time)

  function changeText(index: number, newText: string) {
    setCaptions((current) =>
      current.map((caption, i) => (i === index ? { ...caption, text: newText } : caption)),
    )
  }

  function changeStyle(changes: Partial<CaptionStyle>) {
    setStyle((current) => ({ ...current, ...changes }))
  }

  function replayEntrance() {
    // Between captions there is nothing to animate, so go to the first one.
    if (activeIndex === -1) player.seek(captions[0].start)

    setReplays((current) => current + 1)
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
            captionKey={`${activeIndex}-${style.animation}-${replays}`}
            captionLabel={text.caparia}
            style={style}
            onMoveCaption={changeStyle}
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

        <section aria-label={text.settings} className="relative min-w-0 bg-panel lg:min-h-[31rem]">
          <SettingsTabs
            label={text.settings}
            labels={text.tabs}
            panels={[
              <CaptionsTab
                text={text}
                captions={captions}
                activeIndex={activeIndex}
                onSeek={player.seek}
                onStartEditing={startEditing}
                onChangeText={changeText}
              />,
              <TextTab text={text} style={style} onChange={changeStyle} />,
              <StyleTab text={text} style={style} onChange={changeStyle} />,
              <AnimationTab
                text={text}
                style={style}
                onChange={changeStyle}
                onPlay={replayEntrance}
              />,
            ]}
          />
        </section>
      </div>
    </>
  )
}

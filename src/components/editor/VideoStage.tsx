import type { ComponentProps } from 'react'

import { keepPhrases } from '../../keepPhrases'
import type { UploadedVideo } from '../../lib/readVideo'

type Props = {
  video: UploadedVideo
  videoProps: ComponentProps<'video'>
  caption: string
}

const MAX_HEIGHT = 520

export function VideoStage({ video, videoProps, caption }: Props) {
  const ratio = video.width / video.height

  return (
    <div
      className="@container-size relative mx-auto w-full overflow-hidden rounded-2xl bg-night"
      style={{ aspectRatio: ratio, maxWidth: MAX_HEIGHT * ratio }}
    >
      <video
        {...videoProps}
        src={video.url}
        playsInline
        preload="auto"
        className="absolute inset-0 size-full"
      />

      {/* cqmin is 1% of the video's shorter side, so captions suit wide and tall videos. */}
      {caption.trim() && (
        <p
          lang="my"
          className="absolute bottom-[7%] left-1/2 w-max max-w-full -translate-x-1/2 rounded-lg border-2 border-dashed border-white/60 bg-black/70 px-[0.45em] text-center text-[max(0.875rem,7cqmin)] leading-[1.75] font-semibold whitespace-pre-line text-yellow"
        >
          {keepPhrases(caption)}
        </p>
      )}
    </div>
  )
}

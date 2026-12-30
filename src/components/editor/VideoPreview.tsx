import type { RefObject } from 'react'

import type {
  CaptionBackground,
  CaptionColour,
  CaptionSize,
  CaptionStyle,
} from '../../captions'
import { keepPhrases } from '../../keepPhrases'
import { TeaIllustration } from '../TeaIllustration'

type Props = {
  videoRef: RefObject<HTMLVideoElement | null>
  videoUrl: string | null
  caption: string
  style: CaptionStyle
  onDurationChange: (duration: number | null) => void
  onPlayingChange: (playing: boolean) => void
  onError: () => void
}

// Sizes follow the width of the video (cqw), so captions scale with it.
const sizeClasses: Record<CaptionSize, string> = {
  small: 'text-[max(0.75rem,2.8cqw)]',
  medium: 'text-[max(0.875rem,3.5cqw)]',
  large: 'text-[max(1.0625rem,4.5cqw)]',
}

const colourClasses: Record<CaptionColour, string> = {
  yellow: 'text-yellow',
  white: 'text-white',
  blue: 'text-sky',
}

const backgroundClasses: Record<CaptionBackground, string> = {
  box: 'bg-black/70',
  none: '[text-shadow:0_0_4px_#000,0_1px_3px_#000]',
}

export function VideoPreview({
  videoRef,
  videoUrl,
  caption,
  style,
  onDurationChange,
  onPlayingChange,
  onError,
}: Props) {
  return (
    <div className="@container relative aspect-video overflow-hidden">
      {videoUrl ? (
        <video
          key={videoUrl}
          ref={videoRef}
          src={videoUrl}
          playsInline
          preload="auto"
          onDurationChange={(event) => {
            const { duration } = event.currentTarget

            // Some recordings report an infinite duration.
            onDurationChange(Number.isFinite(duration) ? duration : null)
          }}
          onPlay={() => onPlayingChange(true)}
          onPause={() => onPlayingChange(false)}
          onError={onError}
          className="absolute inset-0 size-full bg-black object-contain"
        />
      ) : (
        <TeaIllustration />
      )}

      {caption.trim() && (
        <p
          lang="my"
          className={`absolute bottom-[4%] left-1/2 w-max max-w-[94%] -translate-x-1/2 rounded-lg px-[0.7em] py-0.5 text-center font-semibold whitespace-pre-line ${sizeClasses[style.size]} ${colourClasses[style.colour]} ${backgroundClasses[style.background]}`}
        >
          {keepPhrases(caption)}
        </p>
      )}
    </div>
  )
}

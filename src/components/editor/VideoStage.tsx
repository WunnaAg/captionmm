import { useRef, type ComponentProps } from 'react'

import type { CaptionStyle } from '../../lib/captionStyle'
import type { UploadedVideo } from '../../lib/readVideo'
import { useElementSize } from '../../lib/useElementSize'
import { CaptionOverlay } from './CaptionOverlay'

type Props = {
  video: UploadedVideo
  videoProps: ComponentProps<'video'>
  caption: string
  captionKey: string // a new key replays the entrance
  captionLabel: string
  style: CaptionStyle
  onMoveCaption: (position: Pick<CaptionStyle, 'x' | 'y'>) => void
}

const MAX_HEIGHT = 520

export function VideoStage({
  video,
  videoProps,
  caption,
  captionKey,
  captionLabel,
  style,
  onMoveCaption,
}: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const boxSize = useElementSize(boxRef)

  const ratio = video.width / video.height

  return (
    <div
      ref={boxRef}
      className="relative mx-auto w-full overflow-hidden rounded-2xl bg-night"
      style={{ aspectRatio: ratio, maxWidth: MAX_HEIGHT * ratio }}
    >
      <video
        {...videoProps}
        src={video.url}
        playsInline
        preload="auto"
        className="absolute inset-0 size-full"
      />

      {caption.trim() && boxSize.width > 0 && (
        <CaptionOverlay
          text={caption}
          entranceKey={captionKey}
          label={captionLabel}
          style={style}
          boxSize={boxSize}
          onMove={onMoveCaption}
        />
      )}
    </div>
  )
}

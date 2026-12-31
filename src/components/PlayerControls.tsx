import { formatTime } from '../captions'
import { Slider } from './Slider'

type Props = {
  labels: { play: string; pause: string; seek: string }
  time: number
  duration: number
  playing: boolean
  onTogglePlay: () => void
  onSeek: (time: number) => void
  onScrubStart: () => void
}

export function PlayerControls({
  labels,
  time,
  duration,
  playing,
  onTogglePlay,
  onSeek,
  onScrubStart,
}: Props) {
  const timeLabel = `${formatTime(time)} / ${formatTime(duration)}`

  return (
    <div className="mt-3 flex items-center gap-4">
      <button
        type="button"
        aria-label={playing ? labels.pause : labels.play}
        onClick={onTogglePlay}
        className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white hover:bg-pale lg:size-14"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true" className="size-5 fill-green">
          <path d={playing ? 'M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z' : 'M3 1.5v9l7-4.5z'} />
        </svg>
      </button>

      <Slider
        min={0}
        max={duration}
        step="any"
        value={time}
        label={labels.seek}
        valueText={timeLabel}
        onChange={onSeek}
        onPointerDown={onScrubStart}
      />

      <span className="shrink-0 text-sm tabular-nums lg:text-base">{timeLabel}</span>
    </div>
  )
}

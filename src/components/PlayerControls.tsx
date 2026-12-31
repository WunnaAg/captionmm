import { formatTime } from '../captions'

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
  const progress = `${duration ? Math.min(time / duration, 1) * 100 : 0}%`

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

      {/* The real slider is invisible on top of the drawn one. */}
      <div className="relative h-11 grow rounded-md has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white">
        <div aria-hidden="true" className="absolute inset-x-2 inset-y-0">
          <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
            <div className="h-full bg-yellow" style={{ width: progress }} />
          </div>

          <div
            className="absolute top-1/2 size-4 -translate-1/2 rounded-full bg-yellow"
            style={{ left: progress }}
          />
        </div>

        <input
          type="range"
          min={0}
          max={duration}
          step="any"
          value={time}
          aria-label={labels.seek}
          aria-valuetext={timeLabel}
          onPointerDown={onScrubStart}
          onChange={(event) => onSeek(event.target.valueAsNumber)}
          className="absolute inset-0 size-full cursor-pointer touch-pan-y opacity-0"
        />
      </div>

      <span className="shrink-0 text-sm tabular-nums lg:text-base">{timeLabel}</span>
    </div>
  )
}

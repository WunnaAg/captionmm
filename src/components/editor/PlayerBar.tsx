import { formatTime, type Caption } from '../../captions'
import type { Content } from '../../content'

type Props = {
  text: Content['demo']
  captions: Caption[]
  time: number
  duration: number
  playing: boolean
  canPlay: boolean
  onTogglePlay: () => void
  onSeek: (time: number) => void
}

export function PlayerBar({
  text,
  captions,
  time,
  duration,
  playing,
  canPlay,
  onTogglePlay,
  onSeek,
}: Props) {
  const percent = (seconds: number) => (duration ? Math.min(seconds / duration, 1) * 100 : 0)

  return (
    <div className="flex items-center gap-4 px-4 pt-4">
      <button
        type="button"
        aria-label={playing ? text.pause : text.play}
        disabled={!canPlay}
        onClick={onTogglePlay}
        className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white hover:bg-pale disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true" className="size-4 fill-green">
          <path d={playing ? 'M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z' : 'M3 1.5v9l7-4.5z'} />
        </svg>
      </button>

      <div className="relative h-8 grow rounded-md has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-3 h-2 overflow-hidden rounded-full bg-white/15">
          {captions.map((caption) => (
            <div
              key={caption.start}
              className="absolute inset-y-0 border-r-4 border-night bg-white/30"
              style={{
                left: `${percent(caption.start)}%`,
                width: `${percent(caption.end) - percent(caption.start)}%`,
              }}
            />
          ))}

          <div className="absolute inset-y-0 left-0 bg-yellow" style={{ width: `${percent(time)}%` }} />
        </div>

        <div
          aria-hidden="true"
          className="absolute top-2 size-4 -translate-x-1/2 rounded-full bg-yellow"
          style={{ left: `${percent(time)}%` }}
        />

        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={Math.min(time, duration)}
          aria-label={text.position}
          aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
          onChange={(event) => onSeek(event.target.valueAsNumber)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </div>

      <span className="shrink-0 text-sm tabular-nums">
        {formatTime(time)} / {formatTime(duration)}
      </span>
    </div>
  )
}

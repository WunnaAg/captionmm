import { formatTime, type Caption } from '../../captions'
import { keepPhrases } from '../../keepPhrases'

type Props = {
  captions: Caption[]
  activeIndex: number
  onSeek: (time: number) => void
}

export function CaptionLines({ captions, activeIndex, onSeek }: Props) {
  return (
    <ol lang="my" className="space-y-1">
      {captions.map((caption, index) => {
        const active = index === activeIndex

        return (
          <li key={caption.start}>
            <button
              type="button"
              aria-current={active || undefined}
              onClick={() => onSeek(caption.start)}
              className={`flex min-h-11 w-full cursor-pointer items-baseline gap-4 rounded-xl px-3 py-2.5 text-left lg:gap-6 ${
                active ? 'bg-yellow text-green' : 'hover:bg-white/10'
              }`}
            >
              <span className="w-9 shrink-0 text-sm font-semibold">{formatTime(caption.start)}</span>
              <span className="min-w-0">{keepPhrases(caption.text)}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

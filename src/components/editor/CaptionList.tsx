import { formatTime, type Caption } from '../../captions'
import type { Content } from '../../content'

type Props = {
  text: Content['demo']
  captions: Caption[]
  activeIndex: number
  onSeek: (time: number) => void
  onStartEditing: (index: number) => void
  onChangeText: (index: number, text: string) => void
}

export function CaptionList({
  text,
  captions,
  activeIndex,
  onSeek,
  onStartEditing,
  onChangeText,
}: Props) {
  return (
    <ol>
      {captions.map((caption, index) => {
        const active = index === activeIndex
        const time = formatTime(caption.start)

        return (
          <li
            key={caption.start}
            aria-current={active || undefined}
            className={`flex items-start gap-2 rounded-xl p-1.5 font-semibold sm:gap-4 ${
              active ? 'bg-yellow text-green [&_:focus-visible]:outline-green' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => onSeek(caption.start)}
              className="h-11 w-12 shrink-0 cursor-pointer rounded-lg px-2 text-left text-sm hover:underline"
            >
              {time}
            </button>

            {/* The hidden copy of the text makes the textarea grow with it. */}
            <div lang="my" className="grid min-w-0 grow *:col-start-1 *:row-start-1 *:rounded-lg *:px-2 *:py-1.5">
              <div aria-hidden="true" className="invisible break-words whitespace-pre-wrap">
                {caption.text + ' '}
              </div>

              <textarea
                rows={1}
                value={caption.text}
                aria-label={`${text.captionAt} ${time}`}
                onFocus={() => onStartEditing(index)}
                onChange={(event) => onChangeText(index, event.target.value)}
                className={`w-full resize-none overflow-hidden focus-visible:outline-offset-0 ${
                  active ? '' : 'hover:bg-white/10'
                }`}
              />
            </div>
          </li>
        )
      })}
    </ol>
  )
}

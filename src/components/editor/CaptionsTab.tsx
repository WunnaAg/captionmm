import { formatTime, type Caption } from '../../captions'
import type { EditorContent } from '../../content'

type Props = {
  text: EditorContent
  captions: Caption[]
  activeIndex: number
  onSeek: (time: number) => void
  onStartEditing: (index: number) => void
  onChangeText: (index: number, text: string) => void
}

export function CaptionsTab({
  text,
  captions,
  activeIndex,
  onSeek,
  onStartEditing,
  onChangeText,
}: Props) {
  return (
    <>
      <p className="text-[0.9375rem] text-white/85">{text.hint}</p>

      <ol className="mt-2 space-y-1.5">
        {captions.map((caption, index) => {
          const active = index === activeIndex
          const time = formatTime(caption.start)

          return (
            <li
              key={caption.start}
              aria-current={active || undefined}
              className={`flex items-start gap-1 rounded-xl p-1.5 sm:gap-3 ${
                active ? 'bg-yellow text-green [&_:focus-visible]:outline-green' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSeek(caption.start)}
                className="h-11 min-w-12 shrink-0 cursor-pointer rounded-lg px-1 text-left text-[0.9375rem] hover:underline"
              >
                {time}
              </button>

              {/* The hidden copy of the text makes the textarea grow with it. */}
              <div
                lang="my"
                className="grid min-w-0 grow text-[1.0625rem] *:col-start-1 *:row-start-1 *:rounded-lg *:px-2 *:py-1.5"
              >
                <div aria-hidden="true" className="invisible break-words whitespace-pre-wrap">
                  {caption.text + ' '}
                </div>

                <textarea
                  rows={1}
                  value={caption.text}
                  aria-label={`${text.editTimeLabel} ${time}`}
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
    </>
  )
}

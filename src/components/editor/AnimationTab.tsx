import type { EditorContent } from '../../content'
import { entrances, type CaptionStyle } from '../../lib/captionStyle'
import { SettingsSection, SliderRow } from './controls'
import { EntranceIcon } from './icons'

type Props = {
  text: EditorContent
  style: CaptionStyle
  onChange: (changes: Partial<CaptionStyle>) => void
  onPlay: () => void
}

export function AnimationTab({ text, style, onChange, onPlay }: Props) {
  return (
    <>
      <SettingsSection title={text.entrance}>
        <div role="group" aria-label={text.entrance} className="grid grid-cols-3 gap-2">
          {entrances.map((entrance, index) => (
            <button
              key={entrance}
              type="button"
              aria-pressed={entrance === style.animation}
              onClick={() => onChange({ animation: entrance })}
              className="flex min-h-16 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-transparent bg-night px-1 py-1.5 text-[0.9375rem] hover:border-white/30 aria-pressed:border-yellow"
            >
              <EntranceIcon entrance={entrance} />
              {text.anims[index]}
            </button>
          ))}
        </div>
      </SettingsSection>

      <div className="border-t border-white/20 py-4">
        <SliderRow
          label={text.speed}
          value={style.animationSpeed}
          min={0.2}
          max={1.2}
          step={0.1}
          unit={text.sec}
          onChange={(animationSpeed) => onChange({ animationSpeed })}
        />

        <button
          type="button"
          onClick={onPlay}
          className="mt-2 min-h-11 cursor-pointer rounded-full bg-yellow px-5 text-[0.9375rem] font-semibold text-green hover:bg-white"
        >
          {text.playanim}
        </button>
      </div>
    </>
  )
}

import type {
  CaptionBackground,
  CaptionColour,
  CaptionSize,
  CaptionStyle,
} from '../../captions'
import type { Content } from '../../content'
import { OptionGroup } from './OptionGroup'

type Props = {
  text: Content['demo']
  style: CaptionStyle
  onChange: (style: CaptionStyle) => void
}

const sizes: CaptionSize[] = ['small', 'medium', 'large']
const colours: CaptionColour[] = ['yellow', 'white', 'blue']
const backgrounds: CaptionBackground[] = ['box', 'none']

const swatchClasses: Record<CaptionColour, string> = {
  yellow: 'bg-yellow',
  white: 'bg-white',
  blue: 'bg-sky',
}

export function StyleControls({ text, style, onChange }: Props) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 px-3 pt-4 pb-1 text-sm font-semibold">
      <OptionGroup
        name="caption-size"
        label={text.size}
        options={sizes}
        value={style.size}
        onChange={(size) => onChange({ ...style, size })}
        renderOption={(size) => <Chip label={text.sizes[size]} />}
      />

      <OptionGroup
        name="caption-colour"
        label={text.colour}
        options={colours}
        value={style.colour}
        onChange={(colour) => onChange({ ...style, colour })}
        renderOption={(colour) => (
          <span className="grid size-10 place-items-center rounded-full border-2 border-transparent group-has-checked:border-white/80">
            <span className={`size-6 rounded-full ${swatchClasses[colour]}`} />
            <span className="sr-only">{text.colours[colour]}</span>
          </span>
        )}
      />

      <OptionGroup
        name="caption-background"
        label={text.background}
        options={backgrounds}
        value={style.background}
        onChange={(background) => onChange({ ...style, background })}
        renderOption={(background) => <Chip label={text.backgrounds[background]} />}
      />
    </div>
  )
}

function Chip({ label }: { label: string }) {
  return (
    <span className="grid h-10 min-w-10 place-items-center rounded-full border border-white/25 px-3 group-hover:border-white group-has-checked:border-white group-has-checked:bg-white group-has-checked:text-green">
      {label}
    </span>
  )
}

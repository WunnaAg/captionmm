export type Swatch = {
  name: string
  colour: string
}

type Props = {
  label: string
  customLabel: string
  swatches: Swatch[]
  value: string
  onChange: (colour: string) => void
}

export function ColourRow({ label, customLabel, swatches, value, onChange }: Props) {
  const isCustom = !swatches.some(({ colour }) => isSameColour(colour, value))

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-0.5">
      {swatches.map(({ name, colour }) => (
        <button
          key={colour}
          type="button"
          aria-label={name}
          aria-pressed={isSameColour(colour, value)}
          onClick={() => onChange(colour)}
          className="group grid size-11 cursor-pointer place-items-center rounded-full"
        >
          <span className="grid size-10 place-items-center rounded-full border-2 border-transparent group-hover:border-white/40 group-aria-pressed:border-white">
            <ColourDot colour={colour} className="size-6.5" />
          </span>
        </button>
      ))}

      <label className="relative grid size-11 cursor-pointer place-items-center rounded-full has-focus-visible:outline-3 has-focus-visible:outline-white">
        <span
          aria-hidden="true"
          className={`grid size-10 place-items-center rounded-full border-2 font-semibold ${
            isCustom ? 'border-white' : 'border-white/25'
          }`}
          style={
            isCustom
              ? { backgroundColor: value, color: isLight(value) ? '#000000' : '#ffffff' }
              : undefined
          }
        >
          +
        </span>

        <input
          type="color"
          aria-label={customLabel}
          value={value.toLowerCase()}
          onChange={(event) => onChange(event.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </label>
    </div>
  )
}

type DotProps = {
  colour: string | null // null when the setting is off
  className: string
}

export function ColourDot({ colour, className }: DotProps) {
  return (
    <span
      aria-hidden="true"
      className={`rounded-full border border-white/35 ${className}`}
      style={{ backgroundColor: colour ?? 'transparent' }}
    />
  )
}

function isSameColour(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase()
}

function isLight(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))

  return red * 0.299 + green * 0.587 + blue * 0.114 > 140
}

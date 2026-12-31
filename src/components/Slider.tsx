type Props = {
  min: number
  max: number
  step: number | 'any'
  value: number
  label: string
  valueText: string
  onChange: (value: number) => void
  onPointerDown?: () => void
}

// The real slider is invisible on top of the drawn one.
export function Slider({
  min,
  max,
  step,
  value,
  label,
  valueText,
  onChange,
  onPointerDown,
}: Props) {
  const fraction = max > min ? (value - min) / (max - min) : 0
  const progress = `${Math.min(Math.max(fraction, 0), 1) * 100}%`

  return (
    <div className="relative h-11 grow rounded-md has-focus-visible:outline-3 has-focus-visible:-outline-offset-1 has-focus-visible:outline-white">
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
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={valueText}
        onPointerDown={onPointerDown}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="absolute inset-0 size-full cursor-pointer touch-pan-y opacity-0"
      />
    </div>
  )
}

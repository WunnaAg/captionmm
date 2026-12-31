import type { ReactNode } from 'react'

import { Slider } from '../Slider'

type SectionProps = {
  title: string
  children: ReactNode
}

export function SettingsSection({ title, children }: SectionProps) {
  return (
    <section className="border-t border-white/20 py-4">
      <h2 className="mb-2 text-base">{title}</h2>

      {children}
    </section>
  )
}

type SliderRowProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit: string
  onChange: (value: number) => void
}

export function SliderRow({ label, value, min, max, step = 1, unit, onChange }: SliderRowProps) {
  const valueText = `${value}${unit}`

  return (
    <div>
      <div aria-hidden="true" className="flex justify-between gap-4 text-[0.9375rem]">
        <span className="text-white/80">{label}</span>
        <span className="tabular-nums">{valueText}</span>
      </div>

      <div className="flex">
        <Slider
          min={min}
          max={max}
          step={step}
          value={value}
          label={label}
          valueText={valueText}
          onChange={onChange}
        />
      </div>
    </div>
  )
}

type ChoiceProps<Value> = {
  label: string
  options: { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

export function Choice<Value extends string | boolean>({
  label,
  options,
  value,
  onChange,
}: ChoiceProps<Value>) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-[0.875rem] bg-night p-[3px]">
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 min-w-11 cursor-pointer rounded-xl px-3 text-[0.9375rem] font-semibold hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-green"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

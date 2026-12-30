import type { ReactNode } from 'react'

type Props<Option extends string> = {
  name: string
  label: string
  options: Option[]
  value: Option
  onChange: (option: Option) => void
  renderOption: (option: Option) => ReactNode
}

export function OptionGroup<Option extends string>({
  name,
  label,
  options,
  value,
  onChange,
  renderOption,
}: Props<Option>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center gap-2">
      <span aria-hidden="true" className="mr-1">
        {label}
      </span>

      {options.map((option) => (
        <label
          key={option}
          className="group relative cursor-pointer rounded-full has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={option === value}
            onChange={() => onChange(option)}
            className="sr-only"
          />

          {renderOption(option)}
        </label>
      ))}
    </div>
  )
}

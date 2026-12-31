import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

type Props = {
  label: string
  labels: string[]
  children: ReactNode // the first tab. The others are empty for now.
}

export function SettingsTabs({ label, labels, children }: Props) {
  const id = useId()
  const listRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(0)

  function handleKeyDown(event: KeyboardEvent) {
    const last = labels.length - 1

    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key]

    if (next === undefined) return

    event.preventDefault()
    setSelected(next)
    listRef.current?.querySelectorAll('button')[next].focus()
  }

  return (
    <>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="flex rounded-[0.875rem] bg-night p-[3px]"
      >
        {labels.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === selected}
            aria-controls={`${id}-panel`}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            className="min-h-11 min-w-11 grow basis-0 cursor-pointer rounded-xl px-0.5 text-sm font-semibold hover:bg-white/10 aria-selected:bg-white aria-selected:text-green"
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
        className="min-h-60 pt-3"
      >
        {selected === 0 && children}
      </div>
    </>
  )
}

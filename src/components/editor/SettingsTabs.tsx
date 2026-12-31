import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

type Props = {
  label: string
  labels: string[]
  panels: ReactNode[] // one for each label
}

export function SettingsTabs({ label, labels, panels }: Props) {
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
    // From lg up, the panel is as tall as the video side and scrolls inside.
    <div className="flex flex-col p-5 lg:absolute lg:inset-0">
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="flex shrink-0 rounded-[0.875rem] bg-night p-[3px]"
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
        className="-mx-2 mt-2 min-h-60 overflow-y-auto px-2 pt-1 lg:min-h-0 lg:grow"
      >
        {panels[selected]}
      </div>
    </div>
  )
}

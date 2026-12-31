import { useId, useRef, useState, type ReactNode } from 'react'

import type { EditorContent } from '../../content'
import type { CaptionStyle } from '../../lib/captionStyle'
import { ColourDot, ColourRow, type Swatch } from './ColourRow'
import { Choice, SliderRow } from './controls'
import { ChevronIcon } from './icons'

type Props = {
  text: EditorContent
  style: CaptionStyle
  onChange: (changes: Partial<CaptionStyle>) => void
}

type SectionName = 'colour' | 'outline' | 'background' | 'shadow'

export function StyleTab({ text, style, onChange }: Props) {
  const [openSection, setOpenSection] = useState<SectionName | null>('colour')

  const { cols } = text

  const textSwatches: Swatch[] = [
    { name: cols.yellow, colour: '#FFC629' },
    { name: cols.white, colour: '#FFFFFF' },
    { name: cols.lblue, colour: '#8FE3FF' },
    { name: cols.pink, colour: '#FF9FB0' },
    { name: cols.lgreen, colour: '#B6F09C' },
  ]

  const darkSwatches: Swatch[] = [
    { name: cols.darkbox, colour: '#06180F' },
    { name: cols.black, colour: '#000000' },
    { name: cols.dgreen, colour: '#10392F' },
    { name: cols.white, colour: '#FFFFFF' },
    { name: cols.yellow, colour: '#FFC629' },
  ]

  const offOn = [
    { value: false, label: text.off },
    { value: true, label: text.on },
  ]

  const noneBox = [
    { value: false, label: text.none },
    { value: true, label: text.box },
  ]

  function sectionProps(name: SectionName) {
    return {
      open: openSection === name,
      onToggle: () => setOpenSection(openSection === name ? null : name),
    }
  }

  return (
    <>
      <FoldingSection {...sectionProps('colour')} title={text.textcol} colour={style.color}>
        <ColourRow
          label={text.textcol}
          customLabel={text.custom}
          swatches={textSwatches}
          value={style.color}
          onChange={(color) => onChange({ color })}
        />
      </FoldingSection>

      <FoldingSection
        {...sectionProps('outline')}
        title={text.outline}
        state={style.outlineOn ? text.on : text.off}
        colour={style.outlineOn ? style.outlineColor : null}
      >
        <Choice
          label={text.outline}
          options={offOn}
          value={style.outlineOn}
          onChange={(outlineOn) => onChange({ outlineOn })}
        />

        {style.outlineOn && (
          <>
            <SliderRow
              label={text.thick}
              value={style.outlineWidth}
              min={1}
              max={8}
              unit=" px"
              onChange={(outlineWidth) => onChange({ outlineWidth })}
            />

            <ColourRow
              label={text.outcol}
              customLabel={text.custom}
              swatches={darkSwatches}
              value={style.outlineColor}
              onChange={(outlineColor) => onChange({ outlineColor })}
            />
          </>
        )}
      </FoldingSection>

      <FoldingSection
        {...sectionProps('background')}
        title={text.bg}
        state={style.bgOn ? text.box : text.none}
        colour={style.bgOn ? style.bgColor : null}
      >
        <Choice
          label={text.bg}
          options={noneBox}
          value={style.bgOn}
          onChange={(bgOn) => onChange({ bgOn })}
        />

        {style.bgOn && (
          <>
            <ColourRow
              label={text.bgcol}
              customLabel={text.custom}
              swatches={darkSwatches}
              value={style.bgColor}
              onChange={(bgColor) => onChange({ bgColor })}
            />

            <SliderRow
              label={text.op}
              value={style.bgOpacity}
              min={0}
              max={100}
              unit="%"
              onChange={(bgOpacity) => onChange({ bgOpacity })}
            />

            <SliderRow
              label={text.radius}
              value={style.radius}
              min={0}
              max={24}
              unit=" px"
              onChange={(radius) => onChange({ radius })}
            />
          </>
        )}
      </FoldingSection>

      <FoldingSection
        {...sectionProps('shadow')}
        title={text.shadow}
        state={style.shadowOn ? text.on : text.off}
        colour={style.shadowOn ? style.shadowColor : null}
      >
        <Choice
          label={text.shadow}
          options={offOn}
          value={style.shadowOn}
          onChange={(shadowOn) => onChange({ shadowOn })}
        />

        {style.shadowOn && (
          <>
            <ColourRow
              label={text.shcol}
              customLabel={text.custom}
              swatches={darkSwatches}
              value={style.shadowColor}
              onChange={(shadowColor) => onChange({ shadowColor })}
            />

            <SliderRow
              label={text.blur}
              value={style.shadowBlur}
              min={0}
              max={24}
              unit=" px"
              onChange={(shadowBlur) => onChange({ shadowBlur })}
            />

            <SliderRow
              label={text.hx}
              value={style.shadowX}
              min={-12}
              max={12}
              unit=" px"
              onChange={(shadowX) => onChange({ shadowX })}
            />

            <SliderRow
              label={text.vy}
              value={style.shadowY}
              min={-12}
              max={12}
              unit=" px"
              onChange={(shadowY) => onChange({ shadowY })}
            />

            <SliderRow
              label={text.op}
              value={style.shadowOpacity}
              min={0}
              max={100}
              unit="%"
              onChange={(shadowOpacity) => onChange({ shadowOpacity })}
            />
          </>
        )}
      </FoldingSection>
    </>
  )
}

type FoldingSectionProps = {
  title: string
  state?: string
  colour: string | null
  open: boolean
  onToggle: () => void
  children: ReactNode
}

function FoldingSection({ title, state, colour, open, onToggle, children }: FoldingSectionProps) {
  const id = useId()
  const sectionRef = useRef<HTMLElement>(null)

  function handleToggle() {
    onToggle()

    // A section near the bottom opens below the visible part of the panel.
    if (!open) {
      requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: 'nearest' }))
    }
  }

  return (
    <section ref={sectionRef} className="border-t border-white/20">
      <h2 className="text-base">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={handleToggle}
          className="flex min-h-14 w-full cursor-pointer items-center gap-2.5 rounded-lg text-left focus-visible:-outline-offset-3"
        >
          <span className="mr-auto">{title}</span>

          {state && <span className="text-sm font-normal text-white/80">{state}</span>}

          <ColourDot colour={colour} className="size-4.5" />
          <ChevronIcon open={open} />
        </button>
      </h2>

      <div id={id} hidden={!open} className="space-y-2.5 pb-4">
        {open && children}
      </div>
    </section>
  )
}

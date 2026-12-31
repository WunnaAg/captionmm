import type { EditorContent } from '../../content'
import { alignX, type CaptionStyle } from '../../lib/captionStyle'
import { Choice, SettingsSection, SliderRow } from './controls'

type Props = {
  text: EditorContent
  style: CaptionStyle
  onChange: (changes: Partial<CaptionStyle>) => void
}

export function TextTab({ text, style, onChange }: Props) {
  return (
    <>
      <SettingsSection title={text.fontsize}>
        <SliderRow
          label={text.size}
          value={style.size}
          min={14}
          max={48}
          unit=" px"
          onChange={(size) => onChange({ size })}
        />
      </SettingsSection>

      <SettingsSection title={text.weight}>
        <Choice
          label={text.weight}
          options={[
            { value: false, label: text.regular },
            { value: true, label: text.bold },
          ]}
          value={style.bold}
          onChange={(bold) => onChange({ bold })}
        />
      </SettingsSection>

      <SettingsSection title={text.align}>
        <Choice
          label={text.align}
          options={[
            { value: 'left', label: text.left },
            { value: 'center', label: text.centre },
            { value: 'right', label: text.right },
          ]}
          value={style.align}
          // The caption also moves to that edge, or to the centre.
          onChange={(align) => onChange({ align, x: alignX[align] })}
        />
      </SettingsSection>
    </>
  )
}

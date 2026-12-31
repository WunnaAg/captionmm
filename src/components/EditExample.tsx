import type { Content } from '../content'
import { Reveal } from './Reveal'

type Props = {
  text: Content
}

export function EditExample({ text }: Props) {
  const { before, after, changedBefore, changedAfter } = text.editExample

  return (
    <Reveal as="section" className="bg-pale">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[38fr_55fr] lg:gap-[7%] lg:py-24">
        <div>
          <h2 className="section-title">{text.edith}</h2>

          <p className="mt-4 text-lg burmese:text-base">{text.editp}</p>
        </div>

        <div className="space-y-6">
          <ExampleLine
            label={text.draft}
            sentence={before}
            changedWords={changedBefore}
            markClass="bg-blush"
          />

          <ExampleLine
            label={text.fixed}
            sentence={after}
            changedWords={changedAfter}
            markClass="bg-yellow"
          />
        </div>
      </div>
    </Reveal>
  )
}

type ExampleLineProps = {
  label: string
  sentence: string
  changedWords: string[]
  markClass: string
}

function ExampleLine({ label, sentence, changedWords, markClass }: ExampleLineProps) {
  // The capturing group keeps the changed words in the result.
  const parts = sentence.split(new RegExp(`(${changedWords.join('|')})`))

  return (
    <div>
      <p className="text-muted">{label}</p>

      <p lang="my" className="mt-1 text-[clamp(1.375rem,3.6vw,2.625rem)]">
        {parts.map((part, index) =>
          changedWords.includes(part) ? (
            <mark key={index} className={`rounded-md px-1 py-[0.2em] text-green ${markClass}`}>
              {part}
            </mark>
          ) : (
            <span key={index}>{part}</span>
          ),
        )}
      </p>
    </div>
  )
}

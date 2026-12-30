import { editExample, type Content, type TextPart } from '../content'

type Props = {
  text: Content['edit']
}

export function EditExample({ text }: Props) {
  return (
    <section className="bg-pale">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[38fr_55fr] lg:gap-[7%] lg:py-24">
        <div>
          <h2 className="section-title">{text.title}</h2>

          <p className="mt-4 text-lg burmese:text-base">{text.text}</p>
        </div>

        <div>
          <ExampleLine label={text.beforeLabel} parts={editExample.before} markClass="bg-blush" />

          <div className="mt-6">
            <ExampleLine label={text.afterLabel} parts={editExample.after} markClass="bg-yellow" />
          </div>

          <p className="mt-6 text-sm text-green/85">{text.note}</p>
        </div>
      </div>
    </section>
  )
}

type ExampleLineProps = {
  label: string
  parts: TextPart[]
  markClass: string
}

function ExampleLine({ label, parts, markClass }: ExampleLineProps) {
  return (
    <div>
      <p>{label}</p>

      <p lang="my" className="mt-1 text-[clamp(1.375rem,3.6vw,2.625rem)] font-semibold">
        {parts.map((part, index) =>
          part.changed ? (
            <mark key={index} className={`rounded-md px-1 py-[0.2em] text-green ${markClass}`}>
              {part.text}
            </mark>
          ) : (
            <span key={index}>{part.text}</span>
          ),
        )}
      </p>
    </div>
  )
}

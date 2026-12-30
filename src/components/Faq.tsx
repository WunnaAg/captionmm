import type { Content } from '../content'

type Props = {
  text: Content['faq']
}

export function Faq({ text }: Props) {
  return (
    <section className="container-page py-16 lg:py-24">
      <h2 className="section-title">{text.title}</h2>

      <dl className="mt-8">
        {text.items.map((item) => (
          <div
            key={item.question}
            className="grid gap-x-8 gap-y-1 border-t border-green/15 py-6 md:grid-cols-[46fr_54fr]"
          >
            <dt className="text-lg font-semibold burmese:text-base">{item.question}</dt>

            <dd className="text-lg text-green/85 burmese:text-base">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

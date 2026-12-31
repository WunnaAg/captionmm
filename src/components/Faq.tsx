import type { Content } from '../content'

type Props = {
  text: Content
}

export function Faq({ text }: Props) {
  return (
    <section className="container-page py-16 lg:py-24">
      <h2 className="section-title">{text.faqh}</h2>

      <dl className="mt-8">
        {text.faq.map((item) => (
          <div
            key={item.q}
            className="grid gap-x-8 gap-y-1 border-t border-green/15 py-6 lg:py-7 md:grid-cols-[46fr_54fr]"
          >
            <dt className="text-lg font-semibold burmese:text-base">{item.q}</dt>

            <dd className="text-lg text-muted burmese:text-base">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

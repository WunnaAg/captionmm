import type { Content } from '../content'
import { Reveal } from './Reveal'

type Props = {
  text: Content
}

export function Faq({ text }: Props) {
  return (
    <section className="container-page py-16 lg:py-24">
      <Reveal as="h2" className="section-title">
        {text.faqh}
      </Reveal>

      <dl className="mt-8">
        {text.faq.map((item, index) => (
          <Reveal
            key={index}
            delay={Math.min(index * 50, 300)}
            className="grid gap-x-8 gap-y-1 border-t border-green/15 py-6 lg:py-7 md:grid-cols-[46fr_54fr]"
          >
            <dt className="text-lg font-semibold burmese:text-base">{item.q}</dt>

            <dd className="text-lg text-muted burmese:text-base">{item.a}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}

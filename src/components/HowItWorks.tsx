import { stepNumbers, type Content } from '../content'
import { Reveal } from './Reveal'

type Props = {
  text: Content
}

export function HowItWorks({ text }: Props) {
  return (
    <section className="container-page py-16 lg:py-24">
      <Reveal as="h2" className="section-title">
        {text.howh}
      </Reveal>

      <ol className="mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {text.steps.map((step, index) => (
          <Reveal key={index} as="li" delay={index * 80}>
            <span
              lang="my"
              aria-hidden="true"
              className="block pb-5 text-[4.5rem] leading-[1.5] lg:text-[5.25rem]"
            >
              {stepNumbers[index]}
            </span>

            <h3 className="text-xl font-semibold burmese:text-lg">{step.title}</h3>

            <p className="mt-1 max-w-xs text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

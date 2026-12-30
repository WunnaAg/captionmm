import { stepNumbers, type Content } from '../content'

type Props = {
  text: Content['steps']
}

export function HowItWorks({ text }: Props) {
  return (
    <section className="container-page py-16 lg:py-24">
      <h2 className="section-title">{text.title}</h2>

      <ol className="mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {text.items.map((step, index) => (
          <li key={step.title}>
            <span
              lang="my"
              aria-hidden="true"
              className="block pb-5 text-[4.5rem] leading-[1.5] font-semibold lg:text-[5.25rem]"
            >
              {stepNumbers[index]}
            </span>

            <h3 className="text-xl font-semibold burmese:text-lg">{step.title}</h3>

            <p className="mt-1 max-w-xs text-green/85">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

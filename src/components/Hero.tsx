import type { Content } from '../content'

type Props = {
  text: Content['hero']
}

export function Hero({ text }: Props) {
  return (
    <section className="bg-yellow">
      <div className="container-page grid items-end gap-8 pt-10 pb-12 lg:grid-cols-[59fr_41fr] lg:pt-14">
        <h1 className="max-w-[6.6em] text-[clamp(2.875rem,6.7vw,6rem)] tracking-tight burmese:max-w-none burmese:whitespace-pre burmese:text-[clamp(2.125rem,5.2vw,4.75rem)] burmese:tracking-normal">
          {text.title}
        </h1>

        <div className="max-w-xl lg:pb-3">
          <p className="text-lg lg:text-xl burmese:lg:text-lg">{text.text}</p>

          <a href="#upload" className="pill-button mt-6">
            {text.button}
          </a>
        </div>
      </div>
    </section>
  )
}

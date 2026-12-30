import type { Content } from '../content'

type Props = {
  text: Content['footer']
}

export function Footer({ text }: Props) {
  return (
    <footer className="container-page flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
      <p>CaptionMM</p>

      <p>{text.credit}</p>

      <a
        href="https://github.com/WunnaAg"
        className="self-start rounded-sm underline underline-offset-4 hover:decoration-2 sm:self-auto"
      >
        GitHub
      </a>
    </footer>
  )
}

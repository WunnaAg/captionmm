import type { Content } from '../content'
import { Reveal } from './Reveal'

type Props = {
  text: Content
}

export function Footer({ text }: Props) {
  return (
    <Reveal
      as="footer"
      className="container-page flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between"
    >
      <p>CaptionMM</p>

      <p>{text.credit}</p>

      <a
        href="https://github.com/WunnaAg"
        className="text-link self-start sm:self-auto"
      >
        GitHub
      </a>
    </Reveal>
  )
}

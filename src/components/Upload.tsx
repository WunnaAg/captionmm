import { Link } from 'react-router-dom'

import type { Content } from '../content'
import { Reveal } from './Reveal'

type Props = {
  text: Content
}

export function Upload({ text }: Props) {
  return (
    <Reveal as="section" className="bg-yellow">
      <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-[47fr_53fr] lg:gap-0 lg:py-24">
        <div>
          <h2 className="section-title max-w-[9.5em] burmese:max-w-none">{text.uph}</h2>

          <p className="mt-3 text-lg burmese:text-base">{text.upp}</p>
        </div>

        <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-8 text-center lg:py-9">
          <Link to="/editor" className="pill-button">
            {text.cta}
          </Link>

          <p className="mt-4">{text.limits}</p>
        </div>
      </div>
    </Reveal>
  )
}

import { Link } from 'react-router-dom'

import type { Content } from '../content'
import { TypedHeadline } from './TypedHeadline'

type Props = {
  text: Content
}

export function Hero({ text }: Props) {
  return (
    <section className="bg-yellow">
      <div className="container-page grid items-end gap-6 pt-6 pb-9 lg:grid-cols-[59fr_41fr] lg:pt-14 lg:pb-12">
        <TypedHeadline
          key={text.h1}
          headline={text.h1}
          className="max-w-[6.6em] text-[clamp(2.875rem,6.7vw,6rem)] tracking-tight burmese:max-w-none burmese:text-[clamp(2.125rem,5.2vw,4.75rem)] burmese:tracking-normal"
        />

        <div className="max-w-xl lg:pb-3">
          <p className="text-lg lg:text-xl burmese:lg:text-lg">{text.sub}</p>

          <Link to="/editor" className="pill-button mt-6">
            {text.cta}
          </Link>
        </div>
      </div>
    </section>
  )
}

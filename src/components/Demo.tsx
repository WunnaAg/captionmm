import type { Content } from '../content'
import { CaptionEditor } from './editor/CaptionEditor'

type Props = {
  text: Content['demo']
}

export function Demo({ text }: Props) {
  return (
    <section id="demo" aria-label={text.label} className="relative scroll-mt-6">
      <div className="absolute inset-x-0 top-0 h-[65%] bg-yellow" />

      <div className="container-page relative">
        <CaptionEditor text={text} />
      </div>
    </section>
  )
}

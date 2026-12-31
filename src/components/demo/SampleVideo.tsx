import type { Caption } from '../../captions'
import { keepPhrases } from '../../keepPhrases'
import { TeaIllustration } from './TeaIllustration'

type Props = {
  caption: Caption
}

export function SampleVideo({ caption }: Props) {
  return (
    <div className="@container relative aspect-video overflow-hidden rounded-2xl">
      <TeaIllustration />

      {/* The key restarts the fade for each new caption. */}
      <p
        key={caption.start}
        lang="my"
        className="absolute bottom-[8%] left-1/2 w-max max-w-[98%] -translate-x-1/2 rounded-lg bg-black/70 px-[0.5em] text-center text-[max(min(0.9375rem,4.8cqw),3.6cqw)] font-semibold text-yellow motion-safe:animate-caption-fade"
      >
        {keepPhrases(caption.text)}
      </p>
    </div>
  )
}

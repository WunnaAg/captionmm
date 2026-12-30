import { sampleCaptions, type Content } from '../content'
import { TeaIllustration } from './TeaIllustration'

type Props = {
  text: Content['demo']
}

const swatches = ['bg-yellow ring-2 ring-white/80 ring-offset-4 ring-offset-green', 'bg-white', 'bg-[#9bdcff]']

// Static placeholder. The real editor will replace it.
export function Demo({ text }: Props) {
  return (
    <section id="demo" aria-label={text.label} className="relative scroll-mt-6">
      <div className="absolute inset-x-0 top-0 h-[65%] bg-yellow" />

      <div className="container-page relative">
        <div className="grid overflow-hidden rounded-3xl bg-green text-white lg:grid-cols-[55fr_45fr]">
          <div className="flex flex-col bg-[#0a2620]">
            <div className="relative aspect-video overflow-hidden">
              <TeaIllustration />

              <p
                lang="my"
                className="absolute bottom-[4%] left-1/2 w-max max-w-[94%] -translate-x-1/2 rounded-lg bg-black/70 px-3 py-0.5 text-center text-[clamp(0.875rem,2vw,1.625rem)] font-semibold text-yellow md:px-5"
              >
                {sampleCaptions[0].text}
              </p>
            </div>

            <PlayerBar />
          </div>

          <div className="flex flex-col justify-center p-3 sm:p-6">
            <p className="px-3 pt-2 pb-3 font-semibold">{text.note}</p>

            <ol lang="my">
              {sampleCaptions.map((caption, index) => (
                <li
                  key={caption.time}
                  className={`flex items-baseline gap-5 rounded-xl px-3 py-3 font-semibold sm:gap-8 ${
                    index === 0 ? 'bg-yellow text-green' : ''
                  }`}
                >
                  <span className="w-8 shrink-0 text-sm">{caption.time}</span>
                  <span>{caption.text}</span>
                </li>
              ))}
            </ol>

            <StylePreview text={text} />
          </div>
        </div>
      </div>
    </section>
  )
}

function PlayerBar() {
  return (
    <div aria-hidden="true" className="flex grow items-center gap-2 px-4 py-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
        <svg viewBox="0 0 12 12" className="size-4 fill-green">
          <path d="M3 1.5v9l7-4.5z" />
        </svg>
      </span>

      {sampleCaptions.map((caption, index) => (
        <span
          key={caption.time}
          className={`h-2 grow rounded-full ${index === 0 ? 'bg-yellow' : 'bg-white/35'}`}
        />
      ))}
    </div>
  )
}

function StylePreview({ text }: Props) {
  return (
    <div
      aria-hidden="true"
      className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 px-3 pt-4 pb-1 text-sm font-semibold"
    >
      <div className="flex items-center gap-2">
        <span className="mr-1">{text.size}</span>

        {text.sizes.map((size, index) => (
          <Chip key={size} label={size} selected={index === 1} />
        ))}
      </div>

      <div className="flex items-center gap-5">
        <span>{text.colour}</span>

        {swatches.map((swatch) => (
          <span key={swatch} className={`size-6 rounded-full ${swatch}`} />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="mr-1">{text.background}</span>

        {text.backgrounds.map((background, index) => (
          <Chip key={background} label={background} selected={index === 0} />
        ))}
      </div>
    </div>
  )
}

type ChipProps = {
  label: string
  selected: boolean
}

function Chip({ label, selected }: ChipProps) {
  return (
    <span
      className={`grid h-10 min-w-10 place-items-center rounded-full border px-3 ${
        selected ? 'border-white bg-white text-green' : 'border-white/25'
      }`}
    >
      {label}
    </span>
  )
}

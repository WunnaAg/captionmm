import { sampleCaptions, type Content } from '../../content'
import { useSamplePlayer } from '../../useSamplePlayer'
import { PlayerControls } from '../PlayerControls'
import { Reveal } from '../Reveal'
import { CaptionLines } from './CaptionLines'
import { SampleVideo } from './SampleVideo'

type Props = {
  text: Content
}

const duration = sampleCaptions[sampleCaptions.length - 1].end

export function Demo({ text }: Props) {
  const player = useSamplePlayer(duration)

  // The last caption stays on screen when the sample ends.
  const activeIndex = sampleCaptions.findLastIndex((caption) => player.time >= caption.start)

  return (
    <section id="demo" aria-label={text.demo} className="relative scroll-mt-6">
      <div className="absolute inset-x-0 top-0 h-[74%] bg-yellow lg:h-[61%]" />

      <div className="container-page relative">
        <Reveal className="on-dark grid overflow-hidden rounded-3xl bg-green text-white lg:grid-cols-[57fr_43fr]">
          <div className="min-w-0 p-5">
            <SampleVideo caption={sampleCaptions[activeIndex]} />

            <PlayerControls
              labels={{ play: text.play, pause: text.pause, seek: text.seekLabel }}
              time={player.time}
              duration={duration}
              playing={player.playing}
              onTogglePlay={player.togglePlay}
              onSeek={player.seek}
              onScrubStart={player.startScrubbing}
            />
          </div>

          <div className="min-w-0 bg-panel p-6 lg:pt-7">
            <h2 className="mb-3 text-lg">{text.demoPanelTitle}</h2>

            <CaptionLines
              captions={sampleCaptions}
              activeIndex={activeIndex}
              onSeek={player.seek}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

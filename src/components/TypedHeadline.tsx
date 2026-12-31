import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'

import { splitSyllables } from '../lib/splitSyllables'

type Props = {
  headline: string
  className: string
}

const START_DELAY = 300
const GRAPHEME_TIME = 60

// Remembered until the page is reloaded, so coming back from the editor does not type it again.
let lastTyped = ''

// Give this a key of the headline, so a new headline starts from the beginning.
export function TypedHeadline({ headline, className }: Props) {
  // Phrases never wrap here, so the word joiners from keepPhrases are not needed.
  const phrases = useMemo(
    () => headline.replaceAll('\u2060', '').split(' ').map(splitSyllables),
    [headline],
  )

  const syllables = useMemo(() => phrases.flat(), [phrases])

  const [typedCount, setTypedCount] = useState(() =>
    lastTyped === headline || prefersReducedMotion() ? syllables.length : 0,
  )

  useEffect(() => {
    if (typedCount === syllables.length) {
      lastTyped = headline

      return
    }

    // A syllable takes as long as the graphemes in it.
    const delay =
      typedCount === 0 ? START_DELAY : syllables[typedCount - 1].graphemes * GRAPHEME_TIME

    const timer = setTimeout(() => setTypedCount(typedCount + 1), delay)

    return () => clearTimeout(timer)
  }, [headline, syllables, typedCount])

  const phraseStarts = phrases.map((_, index) => phrases.slice(0, index).flat().length)
  const cursorPhrase = Math.max(phraseStarts.findLastIndex((start) => start < typedCount), 0)

  return (
    <h1 aria-label={headline.replaceAll('\u2060', '')} className={`relative ${className}`}>
      {/* Reserves the space, so nothing on the page moves. */}
      <span aria-hidden="true" className="invisible leading-[inherit]">
        {phrases.map((phrase, index) => (
          <Phrase key={index}>{joinText(phrase)}</Phrase>
        ))}
      </span>

      {/* The letters still to come are there but invisible, so words never jump to a new line. */}
      <span aria-hidden="true" className="absolute inset-0 leading-[inherit]">
        {phrases.map((phrase, index) => {
          const typedHere = Math.max(typedCount - phraseStarts[index], 0)

          return (
            <Phrase key={index}>
              {joinText(phrase.slice(0, typedHere))}

              {index === cursorPhrase && <Cursor />}

              <span className="invisible leading-[inherit]">
                {joinText(phrase.slice(typedHere))}
              </span>
            </Phrase>
          )
        })}
      </span>
    </h1>
  )
}

// In Burmese, each phrase gets its own line and is never split.
function Phrase({ children }: { children: ReactNode }) {
  return (
    <Fragment>
      <span className="leading-[inherit] whitespace-nowrap burmese:block">{children}</span>{' '}
    </Fragment>
  )
}

// Takes up no width, so the letters after it stay where they are.
function Cursor() {
  return (
    <span className="relative leading-[inherit]">
      <span
        data-cursor
        className="absolute bottom-[0.12em] left-[0.06em] h-[0.95em] w-[max(2px,0.045em)] bg-green motion-safe:animate-cursor-blink"
      />
    </span>
  )
}

function joinText(syllables: { text: string }[]) {
  return syllables.map(({ text }) => text).join('')
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

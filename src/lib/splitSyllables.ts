// Pieces that belong to the syllable before them: marks such as ာ and း,
// and final consonants such as န် or င့်.
const BELONGS_TO_PREVIOUS = /^(?:\p{M}|[\u1000-\u1021]\u1037?\u103a)/u

// A stacking sign (္) joins the next letter to this one.
const JOINS_NEXT = /\u1039$/

export type Syllable = {
  text: string
  graphemes: number
}

// Splits by grapheme. That alone cuts Burmese syllables into pieces (မာ becomes မ and ာ),
// so those are put back together. In English, every letter is its own piece.
export function splitSyllables(text: string): Syllable[] {
  const syllables: Syllable[] = []

  for (const grapheme of splitGraphemes(text)) {
    const previous = syllables.at(-1)

    if (previous && (BELONGS_TO_PREVIOUS.test(grapheme) || JOINS_NEXT.test(previous.text))) {
      previous.text += grapheme
      previous.graphemes += 1
    } else {
      syllables.push({ text: grapheme, graphemes: 1 })
    }
  }

  return syllables
}

function splitGraphemes(text: string) {
  // Older browsers. The marks are joined again above.
  if (!('Segmenter' in Intl)) return Array.from(text)

  const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

  return Array.from(segmenter.segment(text), ({ segment }) => segment)
}

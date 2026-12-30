// Burmese puts spaces between phrases, not words, and browsers often break
// lines at bad places inside a phrase (for example မြန်|မာ or လု|ဒ်).
// Invisible word joiners between syllables make lines break at the spaces.
const WORD_JOINER = '\u2060'

// Before each Burmese letter that follows another Burmese character,
// except letters stacked under the previous one (္).
const INSIDE_PHRASE = /(?<=[\u1000-\u1038\u103a-\u109f])(?=[\u1000-\u102a])/g

export function keepPhrases<T>(content: T): T {
  return JSON.parse(JSON.stringify(content), (_key, value: unknown) =>
    typeof value === 'string' ? value.replace(INSIDE_PHRASE, WORD_JOINER) : value,
  )
}

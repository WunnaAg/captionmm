import source from './captionmm-landing-content.json'
import type { Caption } from './captions'
import { keepPhrases } from './keepPhrases'

export type Language = 'my' | 'en'

export type Content = typeof source.en

// All page text lives in captionmm-landing-content.json. Edit it there.
export const content: Record<Language, Content> = {
  my: keepPhrases(source.my),
  en: keepPhrases(source.en),
}

export const sampleCaptions: Caption[] = keepPhrases(source.sampleCaptions)

export const colors = source.colors

export const languageNames: Record<Language, string> = {
  my: 'မြန်မာ',
  en: 'English',
}

export const stepNumbers = ['၁', '၂', '၃', '၄']

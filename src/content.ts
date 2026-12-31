import editorSource from './captionmm-editor-content.json'
import source from './captionmm-landing-content.json'
import type { Caption } from './captions'
import { keepPhrases } from './keepPhrases'

export type Language = 'my' | 'en'

export type Content = typeof source.en
export type EditorContent = typeof editorSource.en

// Page text lives in the two JSON files. Edit it there.
export const content: Record<Language, Content> = {
  my: keepPhrases(source.my),
  en: keepPhrases(source.en),
}

export const editorContent: Record<Language, EditorContent> = {
  my: keepPhrases(editorSource.my),
  en: keepPhrases(editorSource.en),
}

// Plain text, because the editor changes it. Use keepPhrases when showing it.
export const sampleCaptions: Caption[] = source.sampleCaptions

export const colors = source.colors

export const languageNames: Record<Language, string> = {
  my: 'မြန်မာ',
  en: 'English',
}

export const stepNumbers = ['၁', '၂', '၃', '၄']

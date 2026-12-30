import { useEffect, useState } from 'react'

import type { Language } from './content'

const STORAGE_KEY = 'captionmm-language'

function readSavedLanguage(): Language {
  // Storage can be blocked, for example in some private windows.
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'my'
  } catch {
    return 'my'
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(readSavedLanguage)

  useEffect(() => {
    document.documentElement.lang = language

    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // The switch still works for this visit.
    }
  }, [language])

  return [language, setLanguage] as const
}

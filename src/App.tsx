import { Outlet, ScrollRestoration, useOutletContext } from 'react-router-dom'

import { Header } from './components/Header'
import { content, type Language } from './content'
import { useLanguage } from './useLanguage'

type PageContext = {
  language: Language
}

export default function App() {
  const [language, setLanguage] = useLanguage()

  return (
    <>
      <Header
        label={content[language].langnav}
        language={language}
        onLanguageChange={setLanguage}
      />

      <Outlet context={{ language } satisfies PageContext} />

      <ScrollRestoration />
    </>
  )
}

export function usePageLanguage() {
  return useOutletContext<PageContext>().language
}

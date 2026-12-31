import { Link } from 'react-router-dom'

import { usePageLanguage } from '../App'
import type { Language } from '../content'

const headings: Record<Language, string> = {
  my: 'ဗီဒီယို တင်ပါ',
  en: 'Upload a video',
}

// Placeholder. The real editor comes next.
export function EditorPage() {
  const language = usePageLanguage()

  return (
    <main className="container-page py-10 lg:py-14">
      <Link to="/" className="text-link">
        ← CaptionMM
      </Link>

      <h1 className="section-title mt-4">{headings[language]}</h1>
    </main>
  )
}

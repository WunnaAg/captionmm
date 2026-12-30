import { languageNames, type Content, type Language } from '../content'

type Props = {
  text: Content['header']
  language: Language
  onLanguageChange: (language: Language) => void
}

const languages: Language[] = ['my', 'en']

export function Header({ text, language, onLanguageChange }: Props) {
  return (
    <header className="bg-yellow">
      <div className="container-page flex items-center justify-between py-5">
        <p className="text-xl font-semibold md:text-2xl">CaptionMM</p>

        <div role="group" aria-label={text.languageLabel} className="flex gap-1">
          {languages.map((option) => (
            <button
              key={option}
              type="button"
              lang={option}
              aria-pressed={option === language}
              onClick={() => onLanguageChange(option)}
              className="flex h-11 cursor-pointer items-center rounded-full px-4 text-base font-semibold hover:bg-green/10 aria-pressed:bg-green aria-pressed:text-white"
            >
              {languageNames[option]}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

import { Demo } from './components/Demo'
import { EditExample } from './components/EditExample'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Upload } from './components/Upload'
import { content } from './content'
import { useLanguage } from './useLanguage'

export default function App() {
  const [language, setLanguage] = useLanguage()

  const text = content[language]

  return (
    <>
      <Header text={text.header} language={language} onLanguageChange={setLanguage} />

      <main>
        <Hero text={text.hero} />
        <Demo text={text.demo} />
        <HowItWorks text={text.steps} />
        <EditExample text={text.edit} />
        <Faq text={text.faq} />
        <Upload text={text.upload} />
      </main>

      <Footer text={text.footer} />
    </>
  )
}

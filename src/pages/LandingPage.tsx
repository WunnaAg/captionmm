import { usePageLanguage } from '../App'
import { Demo } from '../components/demo/Demo'
import { EditExample } from '../components/EditExample'
import { Faq } from '../components/Faq'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { HowItWorks } from '../components/HowItWorks'
import { Upload } from '../components/Upload'
import { content } from '../content'

export function LandingPage() {
  const text = content[usePageLanguage()]

  return (
    // Clipped, so sections waiting to slide up don't make the page longer.
    <div className="overflow-clip">
      <main>
        <Hero text={text} />
        <Demo text={text} />
        <HowItWorks text={text} />
        <EditExample text={text} />
        <Faq text={text} />
        <Upload text={text} />
      </main>

      <Footer text={text} />
    </div>
  )
}

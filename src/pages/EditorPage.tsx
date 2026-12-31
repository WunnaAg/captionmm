import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { usePageLanguage } from '../App'
import { EditScreen } from '../components/editor/EditScreen'
import { ProcessingScreen } from '../components/editor/ProcessingScreen'
import { UploadScreen } from '../components/editor/UploadScreen'
import { editorContent, sampleCaptions } from '../content'
import type { UploadedVideo } from '../lib/readVideo'
import { getUploadsLeft, isSiteFull, recordUpload } from '../lib/uploadLimit'

type Screen = 'upload' | 'processing' | 'edit'

export function EditorPage() {
  const language = usePageLanguage()
  const [searchParams] = useSearchParams()
  const mainRef = useRef<HTMLElement>(null)

  const [screen, setScreen] = useState<Screen>('upload')
  const [video, setVideo] = useState<UploadedVideo | null>(null)
  const [uploadsLeft, setUploadsLeft] = useState(getUploadsLeft)

  const text = editorContent[language]

  // Catch a new day, or an upload made in another tab.
  useEffect(() => {
    const refresh = () => setUploadsLeft(getUploadsLeft())

    window.addEventListener('focus', refresh)
    window.addEventListener('storage', refresh)

    return () => {
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  // Free the video when it is replaced or the page closes.
  useEffect(() => {
    if (!video) return

    return () => URL.revokeObjectURL(video.url)
  }, [video])

  function showScreen(newScreen: Screen) {
    setScreen(newScreen)
    window.scrollTo(0, 0)

    // The button that was used is gone, so move keyboard and screen reader users to the heading.
    requestAnimationFrame(() => mainRef.current?.querySelector('h1')?.focus())
  }

  function acceptVideo(newVideo: UploadedVideo) {
    // The last upload may have been used in another tab.
    if (getUploadsLeft() === 0) {
      URL.revokeObjectURL(newVideo.url)
      setUploadsLeft(0)

      return
    }

    recordUpload()
    setUploadsLeft(getUploadsLeft())
    setVideo(newVideo)
    showScreen('processing')
  }

  function startOver() {
    setVideo(null)
    setUploadsLeft(getUploadsLeft())
    showScreen('upload')
  }

  return (
    <main ref={mainRef} className="container-page py-8 lg:py-12">
      {screen === 'upload' && (
        <UploadScreen
          text={text}
          language={language}
          uploadsLeft={uploadsLeft}
          siteFull={isSiteFull(searchParams)}
          onAccept={acceptVideo}
        />
      )}

      {screen === 'processing' && video && (
        <ProcessingScreen
          text={text}
          fileName={video.name}
          onDone={() => showScreen('edit')}
        />
      )}

      {screen === 'edit' && video && (
        <EditScreen
          text={text}
          language={language}
          uploadsLeft={uploadsLeft}
          video={video}
          initialCaptions={sampleCaptions}
          onStartOver={startOver}
        />
      )}
    </main>
  )
}

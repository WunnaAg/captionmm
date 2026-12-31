import { useEffect, useRef, useState } from 'react'

import type { EditorContent, Language } from '../../content'
import { uploadsLeftText } from './uploadsLeftText'

type Props = {
  text: EditorContent
  language: Language
  uploadsLeft: number
  onStartOver: () => void
}

const NOTE_TIME = 4000

export function EditToolbar({ text, language, uploadsLeft, onStartOver }: Props) {
  const timerRef = useRef<number>(undefined)
  const [showNote, setShowNote] = useState(false)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  // Downloads come later. For now, both buttons explain that.
  function showDownloadNote() {
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setShowNote(false), NOTE_TIME)

    setShowNote(true)
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <h1 tabIndex={-1} className="section-title mr-auto w-full outline-none sm:w-auto">
        {text.edith}
      </h1>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <p className="mr-4 text-muted">{uploadsLeftText(text, language, uploadsLeft)}</p>

        <button type="button" onClick={onStartOver} className="text-link mr-4 cursor-pointer font-semibold">
          {text.restart}
        </button>

        <button type="button" onClick={showDownloadNote} className="action-button">
          {text.dlsrt}
        </button>

        <button
          type="button"
          onClick={showDownloadNote}
          className="action-button action-button-filled"
        >
          {text.dlvideo}
        </button>
      </div>

      <div
        role="status"
        className="pointer-events-none fixed inset-x-5 bottom-6 z-10 flex justify-center"
      >
        {showNote && (
          <p className="rounded-2xl bg-yellow px-6 py-3 text-center font-semibold shadow-lg">
            {text.dlnote}
          </p>
        )}
      </div>
    </div>
  )
}

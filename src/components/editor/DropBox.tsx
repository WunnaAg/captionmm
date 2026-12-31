import { useEffect, useRef, useState, type DragEvent } from 'react'

import type { EditorContent, Language } from '../../content'
import { readVideo, VideoError, type UploadedVideo, type VideoProblem } from '../../lib/readVideo'
import { uploadErrors } from './uploadErrors'
import { uploadsLeftText } from './uploadsLeftText'

type Props = {
  text: EditorContent
  language: Language
  uploadsLeft: number
  onAccept: (video: UploadedVideo) => void
}

export function DropBox({ text, language, uploadsLeft, onAccept }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const mountedRef = useRef(false)

  const [problem, setProblem] = useState<VideoProblem | null>(null)
  const [checking, setChecking] = useState(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  async function checkFile(file: File | undefined) {
    if (!file || checking) return

    setProblem(null)
    setChecking(true)

    try {
      const video = await readVideo(file)

      // The visitor may have left the page while the file was being read.
      if (mountedRef.current) onAccept(video)
      else URL.revokeObjectURL(video.url)
    } catch (error) {
      setProblem(error instanceof VideoError ? error.problem : 'unreadable')
    } finally {
      setChecking(false)
    }
  }

  function openPicker() {
    if (!checking) inputRef.current?.click()
  }

  function handleDragOver(event: DragEvent) {
    event.preventDefault()
    setDragging(true)
  }

  function handleDragLeave(event: DragEvent) {
    // Moving over the button inside the box is not leaving it.
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    setDragging(false)
    checkFile(event.dataTransfer.files[0])
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        aria-label={text.choose}
        hidden
        onChange={(event) => {
          checkFile(event.target.files?.[0])

          // Lets the same file be chosen again.
          event.target.value = ''
        }}
      />

      {/* The whole box is a mouse shortcut. Keyboards use the button, whose click lands here too. */}
      <div
        onClick={openPicker}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-busy={checking}
        className={`flex min-h-75 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-green p-6 text-center ${
          dragging ? 'bg-yellow/40' : 'bg-cream'
        }`}
      >
        <button type="button" className="pill-button">
          {text.choose}
        </button>

        <p className="mt-4">{uploadsLeftText(text, language, uploadsLeft)}</p>

        <p role="alert" className="font-semibold text-[#a3261b] not-empty:mt-3">
          {problem && uploadErrors[language][problem]}
        </p>
      </div>
    </>
  )
}

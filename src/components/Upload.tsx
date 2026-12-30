import { useState, type DragEvent } from 'react'

import type { Content } from '../content'

type Props = {
  text: Content['upload']
}

export function Upload({ text }: Props) {
  const [fileName, setFileName] = useState('')
  const [notVideo, setNotVideo] = useState(false)
  const [dragging, setDragging] = useState(false)

  function chooseFile(file: File | undefined) {
    if (!file) return

    const isVideo = file.type.startsWith('video/')

    setNotVideo(!isVideo)
    setFileName(isVideo ? file.name : '')
  }

  function handleDragOver(event: DragEvent) {
    event.preventDefault()
    setDragging(true)
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    setDragging(false)
    chooseFile(event.dataTransfer.files[0])
  }

  return (
    <section id="upload" className="bg-yellow">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[47fr_53fr] lg:py-24">
        <div>
          <h2 className="section-title max-w-[9.5em] burmese:max-w-none">{text.title}</h2>

          <p className="mt-3 text-lg burmese:text-base">{text.text}</p>

          <a
            href="#demo"
            className="mt-4 inline-block rounded-sm text-lg underline underline-offset-4 hover:decoration-2 burmese:text-base burmese:underline-offset-8"
          >
            {text.sampleLink}
          </a>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`relative flex min-h-70 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-green p-6 text-center ${
            dragging ? 'bg-white/40' : ''
          }`}
        >
          <input
            id="video-file"
            type="file"
            accept="video/*"
            aria-describedby="video-limits"
            onChange={(event) => chooseFile(event.target.files?.[0])}
            className="peer sr-only"
          />

          <label
            htmlFor="video-file"
            className="pill-button peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-green"
          >
            {text.button}
          </label>

          <p id="video-limits" className="mt-4">
            {text.limits}
          </p>

          <div aria-live="polite" className="max-w-full">
            {fileName && (
              <p className="mt-2 font-semibold break-words">
                {text.chosenFile}: {fileName}
              </p>
            )}

            {notVideo && <p className="mt-2 font-semibold">{text.notVideo}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

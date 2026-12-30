import { useRef } from 'react'

import type { Content } from '../../content'

type Props = {
  text: Content['demo']
  failed: boolean
  onChoose: (file: File) => void
}

export function TestVideoPicker({ text, failed, onChoose }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex grow flex-wrap items-center gap-x-4 gap-y-2 p-4">
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0]

          if (file) onChoose(file)

          // Lets the same file be chosen again.
          event.target.value = ''
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-full border border-white/50 px-5 py-2 font-semibold hover:bg-white/10"
      >
        {text.chooseVideo}
      </button>

      <p role="status" className={`text-sm ${failed ? 'font-semibold text-yellow' : 'text-white/80'}`}>
        {failed ? text.videoError : text.videoNote}
      </p>
    </div>
  )
}

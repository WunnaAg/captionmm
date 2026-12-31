import { Link } from 'react-router-dom'

import type { EditorContent, Language } from '../../content'
import type { UploadedVideo } from '../../lib/readVideo'
import { DropBox } from './DropBox'
import { ActivityIcon, BackIcon, ClockIcon } from './icons'
import { LockedBox } from './LockedBox'

type Props = {
  text: EditorContent
  language: Language
  uploadsLeft: number
  siteFull: boolean
  onAccept: (video: UploadedVideo) => void
}

export function UploadScreen({ text, language, uploadsLeft, siteFull, onAccept }: Props) {
  return (
    <div className="mx-auto max-w-[47.5rem]">
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm pr-2 font-semibold hover:underline"
      >
        <BackIcon />
        {text.back}
      </Link>

      <h1 tabIndex={-1} className="section-title mt-2 outline-none">
        {text.uph}
      </h1>

      <p className="mt-4 mb-5 text-lg burmese:mt-3">{text.upp}</p>

      {siteFull ? (
        <LockedBox icon={<ActivityIcon />} title={text.siteh} message={text.sitep} />
      ) : uploadsLeft === 0 ? (
        <LockedBox icon={<ClockIcon />} title={text.limith} message={text.limitp} />
      ) : (
        <DropBox text={text} language={language} uploadsLeft={uploadsLeft} onAccept={onAccept} />
      )}
    </div>
  )
}

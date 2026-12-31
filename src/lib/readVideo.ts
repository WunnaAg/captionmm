// The site says 60 seconds. Trimmed videos often run slightly over, so allow one more.
export const MAX_SECONDS = 61

export const MAX_BYTES = 25 * 1024 * 1024

const READ_TIMEOUT = 15_000

export type UploadedVideo = {
  name: string
  url: string // object URL. Revoke it when the video is no longer needed.
  duration: number // seconds
  width: number
  height: number
}

export type VideoProblem = 'tooLarge' | 'tooLong' | 'unreadable'

export class VideoError extends Error {
  problem: VideoProblem

  constructor(problem: VideoProblem) {
    super(problem)
    this.problem = problem
  }
}

// Checks the file in the browser. Nothing is uploaded.
export async function readVideo(file: File): Promise<UploadedVideo> {
  if (file.size > MAX_BYTES) throw new VideoError('tooLarge')

  const url = URL.createObjectURL(file)

  try {
    const details = await readDetails(url)

    // Audio files and unsupported formats have no picture size.
    if (!details.width || !details.height) throw new VideoError('unreadable')

    if (details.duration > MAX_SECONDS) throw new VideoError('tooLong')

    return { name: file.name, url, ...details }
  } catch (error) {
    URL.revokeObjectURL(url)

    throw error
  }
}

function readDetails(url: string) {
  return new Promise<Pick<UploadedVideo, 'duration' | 'width' | 'height'>>((resolve, reject) => {
    const video = document.createElement('video')
    const timeout = setTimeout(fail, READ_TIMEOUT)

    function cleanUp() {
      clearTimeout(timeout)
      video.onloadedmetadata = video.ondurationchange = video.onerror = null
      video.removeAttribute('src')
      video.load()
    }

    function fail() {
      cleanUp()
      reject(new VideoError('unreadable'))
    }

    function finish() {
      const { duration, videoWidth: width, videoHeight: height } = video

      if (!Number.isFinite(duration)) return

      cleanUp()
      resolve({ duration, width, height })
    }

    video.onloadedmetadata = () => {
      // Some browser recordings only know their length after a jump to the end.
      if (video.duration === Infinity) {
        video.ondurationchange = finish
        video.currentTime = Number.MAX_SAFE_INTEGER
      } else {
        finish()
      }
    }

    video.onerror = fail
    video.muted = true
    video.preload = 'metadata'
    video.src = url
  })
}

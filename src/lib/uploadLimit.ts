// Counts today's uploads in this browser. Later, the server check replaces this file.

export const DAILY_LIMIT = 3

const STORAGE_KEY = 'captionmm-uploads'

function today() {
  const now = new Date()

  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
}

function getUploadsUsed() {
  // Storage can be blocked, or hold something unexpected.
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')

    return saved?.date === today() && Number.isInteger(saved.count) ? (saved.count as number) : 0
  } catch {
    return 0
  }
}

export function getUploadsLeft() {
  return Math.max(DAILY_LIMIT - getUploadsUsed(), 0)
}

export function recordUpload() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: today(), count: getUploadsUsed() + 1 }),
    )
  } catch {
    // Without storage, uploads can't be counted here.
  }
}

// True when everyone together has used up the day. For now, /editor?full=1 shows it.
export function isSiteFull(searchParams: URLSearchParams) {
  return searchParams.get('full') === '1'
}
